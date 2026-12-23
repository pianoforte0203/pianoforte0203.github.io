(() => {
  const panel = document.getElementById("post-search");
  if (!panel) return;

  const navbar = panel.closest(".navbar");
  const openButton = document.getElementById("post-search-open");
  const closeButton = panel.querySelector(".post-search__close");
  const advancedButton = panel.querySelector(".post-search__advanced");
  const filters = document.getElementById("post-search-filters");
  const form = panel.querySelector('[role="search"]');
  const queryInput = document.getElementById("post-search-query");
  const scope = document.getElementById("post-search-scope");
  const category = document.getElementById("post-search-category");
  const tag = document.getElementById("post-search-tag");
  const tagOptions = Array.from(panel.querySelector("[data-search-tags]").content.querySelectorAll("option"));
  const status = panel.querySelector(".post-search__status");
  const results = panel.querySelector(".post-search__results");
  const decoder = document.createElement("textarea");
  let indexPromise;
  let searchVersion = 0;
  const resultMatches = new WeakMap();
  const previewFormulas = new WeakMap();
  const visibleResults = typeof IntersectionObserver === "function" && new IntersectionObserver(items => {
    for (const { isIntersecting, target } of items) {
      if (!isIntersecting || !results.contains(target)) continue;
      decorateResult(target);
      visibleResults.unobserve(target);
    }
  }, { root: results, rootMargin: "100px 0px" });

  function normalize(text) {
    return text.normalize("NFC").replace(/\s+/g, " ").trim();
  }

  function isEscaped(text, index) {
    let backslashes = 0;
    while (text[index - backslashes - 1] === "\\") backslashes += 1;
    return backslashes % 2 === 1;
  }

  function mathRanges(text) {
    const formulas = [];
    let previousEnd = 0;
    for (const candidate of text.matchAll(/\\[[(]|\$\$?/g)) {
      const open = candidate[0];
      const start = candidate.index;
      const contentStart = start + open.length;
      if (start < previousEnd || isEscaped(text, start)) continue;
      if (open === "$" && text[contentStart] === "$") continue;

      const close = { "\\[": "\\]", "\\(": "\\)" }[open] || open;
      let braces = 0;
      for (let i = contentStart; i < text.length; i += 1) {
        const ch = text[i];
        if (braces <= 0 && text.startsWith(close, i)) {
          const value = text.slice(contentStart, i);
          if (open === "$" && (!value.trim() || /[\d$]/.test(text[i + 1] || "") ||
              /^\d[\d.,!?]*[ \t]+[a-z]{2,}/i.test(value))) break;
          previousEnd = i + close.length;
          formulas.push({
            start, end: previousEnd, tex: text.slice(contentStart, i),
            display: open === "\\[" || open === "$$"
          });
          break;
        }
        if (ch === "\\") {
          if (braces <= 0 && text.startsWith(open, i)) break;
          i += 1;
        } else if (ch === "{") {
          braces += 1;
        } else if (ch === "}") {
          braces -= 1;
        } else if (ch === "%") {
          const endOfLine = text.indexOf("\n", i);
          if (endOfLine < 0) break;
          i = endOfLine;
        } else if (ch === "\n" && open === "$" && /^[ \t]*\n/.test(text.slice(i + 1))) {
          break;
        }
      }
    }
    return formulas;
  }

  function unwrapMath(text, spans) {
    let unwrapped = "";
    let previousEnd = 0;
    for (const formula of mathRanges(text)) {
      unwrapped += text.slice(previousEnd, formula.start);
      spans?.push({ ...formula, index: unwrapped.length, length: formula.tex.length });
      unwrapped += formula.tex;
      previousEnd = formula.end;
    }
    return unwrapped + text.slice(previousEnd);
  }

  function searchText(text, spans) {
    return foldSearchText(unwrapMath(text, spans));
  }

  function appendSearchText(element, text) {
    let previousEnd = 0;
    for (const formula of mathRanges(text)) {
      const wrapper = document.createElement("span");
      wrapper.className = "post-search__formula";
      if (formula.display) wrapper.dataset.display = "";
      wrapper.textContent = text.slice(formula.start, formula.end);
      previewFormulas.set(wrapper, formula);
      element.append(text.slice(previousEnd, formula.start), wrapper);
      previousEnd = formula.end;
    }
    element.append(text.slice(previousEnd));
  }

  function literalSearchText(text) {
    return text.replace(/[\u00c0-\u024f\u1e00-\u1eff]/g, letter => letter.normalize("NFD").replace(/\p{M}/gu, ""))
      .toLowerCase().replace(/[‐‑‒–—−]/g, "-").replace(/[‘’′]/g, "'");
  }

  function foldSearchText(text) {
    return literalSearchText(text).replace(/[^\p{L}\p{M}\p{N}]+/gu, separators => " ".repeat(separators.length));
  }

  function sourceOffset(spans, index, endOfExcerpt) {
    let removed = 0;
    for (const span of spans) {
      if (index <= span.index) break;
      if (index < span.index + span.length) return endOfExcerpt ? span.end : span.start;
      removed = span.end - span.index - span.length;
    }
    return index + removed;
  }

  function plainText(text) {
    // The index contains plain text, with HTML entities left by the Markdown renderer.
    decoder.innerHTML = text.replace(/</g, "&lt;");
    const source = decoder.value.normalize("NFC");
    let result = "";
    let previousEnd = 0;
    for (const formula of mathRanges(source)) {
      result += source.slice(previousEnd, formula.start).replace(/\s+/g, " ") + source.slice(formula.start, formula.end);
      previousEnd = formula.end;
    }
    return (result + source.slice(previousEnd).replace(/\s+/g, " ")).trim();
  }

  const commonWords = new Set(["a", "an", "and", "at", "for", "from", "in", "of", "on", "the", "to", "with"]);
  // Exact and near title matches lead, followed by headings and matches in the body.
  const titleRanks = [0, 580, 775, 885, 945, 990, 1100];
  const aliasRanks = [0, 565, 760, 870, 930, 975, 1060];
  const sectionRanks = [0, 540, 735, 830, 890, 920, 970];
  const correctedContextRank = 675;

  function searchableLabel(text) {
    const phrase = normalize(searchText(text));
    return { phrase, words: phrase ? phrase.split(" ") : [] };
  }

  function phrasePattern(phrase, allowPrefix = false, flags = "") {
    return new RegExp("(?:^| )(" + phrase.replaceAll(" ", " +") + ")" + (allowPrefix ? "" : "(?= |$)"), flags);
  }

  const wordCharacter = /[\p{L}\p{M}\p{N}]/u;

  function* literalMatches(text, literal, allowPrefix = false) {
    if (!literal) return;
    let from = 0;
    let index;
    while ((index = text.indexOf(literal, from)) !== -1) {
      from = index + literal.length;
      if (wordCharacter.test(literal[0]) && wordCharacter.test(text[index - 1] || "")) continue;
      if (!allowPrefix && wordCharacter.test(literal.at(-1)) && wordCharacter.test(text[from] || "")) continue;
      yield { start: index, end: from };
    }
  }

  function texTokens(tex) {
    const parts = [...tex.matchAll(/\\[a-z]+|\\[^\s]|[^\s]/giu)];
    const tokens = [];
    for (let i = 0; i < parts.length; i += 1) {
      const part = parts[i];
      const text = part[0];
      const value = /^\\[dtc]frac$/.test(text) ? "\\frac" : text === "−" ? "-" : text;
      tokens.push({ value, start: part.index, end: part.index + text.length });

      // TeX treats a single subscript or superscript the same with or without braces.
      const script = parts[i + 2];
      if ((text === "_" || text === "^") && parts[i + 1]?.[0] === "{" &&
          script && /^(?:[\p{L}\p{N}]|\\[a-z]+)$/iu.test(script[0]) && parts[i + 3]?.[0] === "}") {
        tokens.push({ value: script[0], start: parts[i + 1].index, end: parts[i + 3].index + 1 });
        i += 3;
      }
    }
    return tokens;
  }

  function texKey(tokens) {
    return "\0" + tokens.map(token => token.value).join("\0") + "\0";
  }

  function formulaPatterns(tex, delimited) {
    if (!delimited && !/[\\_^=+/<>]/.test(tex) && !/^[a-z\d]\s*[-−]\s*[a-z\d]$/i.test(tex)) return [];
    const compact = tex.replace(/\s+/g, "");
    const slash = /^([a-z]|\d+)\/([a-z]|\d+)$/i.exec(compact);
    const fraction = /^\\[dtc]?frac\{([a-z]|\d+)\}\{([a-z]|\d+)\}$/i.exec(compact);
    const variants = [tex];
    if (slash) variants.push("\\frac{" + slash[1] + "}{" + slash[2] + "}");
    if (fraction) variants.push(fraction[1] + "/" + fraction[2]);
    return variants.map(variant => {
      const tokens = texTokens(variant);
      return { key: texKey(tokens), length: tokens.length };
    });
  }

  function buildQuery(text) {
    const source = normalize(text);
    const tex = unwrapMath(source).trim();
    const literal = literalSearchText(tex);
    const [delimited] = mathRanges(source);
    const formulas = formulaPatterns(tex, delimited?.start === 0 && delimited.end === source.length);
    const fragments = literal.split(" ").filter(part => /[^\p{L}\p{M}\p{N}]/u.test(part) && part);
    const { phrase, words } = searchableLabel(source);
    if (!words.length) return fragments.length ? {
      phrase: literal, literal, fragments, symbolOnly: true, terms: [], formulas, probes: new Map()
    } : null;
    const significant = words.filter(word => !commonWords.has(word));
    const terms = [...new Set(significant.length ? significant : words)];
    const last = words.at(-1);
    const allowPrefix = word => (/^\p{L}/u.test(word) && word === last && word.length >= 3) || /^[가-힣]{2,}$/u.test(word);
    const termPatterns = terms.map(word => new RegExp("(?:^| )(" + word +
      (allowPrefix(word) ? "[^ ]*" : "") + ")(?= |$)", "g"));
    // Checking near the longest term keeps unquoted body searches local to one passage.
    const anchorIndex = terms.reduce((longest, term, i) => term.length > terms[longest].length ? i : longest, 0);
    return {
      phrase, literal, fragments, terms, words, allowPrefix, termPatterns, anchorIndex, formulas, probes: new Map(),
      phrasePattern: phrasePattern(phrase),
      problem: /^(?:boj )?(\d+)$/.exec(phrase)?.[1],
      corrections: new Map()
    };
  }

  function oneEditApart(first, second) {
    if (first.length > second.length) [first, second] = [second, first];
    if (second.length - first.length > 1) return false;
    let index = 0;
    while (index < first.length && first[index] === second[index]) index += 1;
    if (first.length !== second.length) return first.slice(index) === second.slice(index + 1);
    return first.slice(index + 1) === second.slice(index + 1) ||
      (first[index] === second[index + 1] && first[index + 1] === second[index] &&
       first.slice(index + 2) === second.slice(index + 2));
  }

  function termStrength(words, term, query) {
    if (words.includes(term)) return 2;
    return query.allowPrefix(term) && words.some(word => word.startsWith(term)) ? 1 : 0;
  }

  function matchesTypo(words, term, query) {
    if (!/^[a-z]{5,}$/.test(term)) return false;
    if (!query.corrections.has(term)) query.corrections.set(term, new Map());
    const corrections = query.corrections.get(term);
    return words.some(word => {
      if (!corrections.has(word)) {
        corrections.set(word, /^[a-z]+$/.test(word) && oneEditApart(term, word));
      }
      return corrections.get(word);
    });
  }

  function labelStrength(label, query) {
    if (label.phrase === query.phrase) return 6;
    if (label.phrase.startsWith(query.phrase + " ")) return 5;
    if ((" " + label.phrase + " ").includes(" " + query.phrase + " ")) return 4;

    const matches = query.terms.map(term => termStrength(label.words, term, query));
    if (matches.every(match => match === 2)) return 3;
    if (matches.every(Boolean)) return 2;

    const missing = query.terms.filter((_, i) => matches[i] === 0);
    return missing.length === 1 && matchesTypo(label.words, missing[0], query) ? 1 : 0;
  }

  function contextRank(title, section, query) {
    let titleOnly = false;
    let sectionOnly = false;
    let partial = false;
    let corrected = false;
    for (const term of query.terms) {
      let inTitle = termStrength(title.words, term, query);
      let inSection = termStrength(section.words, term, query);
      if (!inTitle && !inSection) {
        if (corrected) return 0;
        inTitle = matchesTypo(title.words, term, query) ? 2 : 0;
        inSection = matchesTypo(section.words, term, query) ? 2 : 0;
        if (!inTitle && !inSection) return 0;
        corrected = true;
      }
      if (inTitle && !inSection) titleOnly = true;
      if (inSection && !inTitle) sectionOnly = true;
      if (Math.max(inTitle, inSection) === 1) partial = true;
    }
    if (!titleOnly || !sectionOnly) return 0;
    if (corrected) return correctedContextRank;
    return partial ? 795 : 935;
  }

  function literalContent(entry) {
    return entry.literalContent ??= literalSearchText(unwrapMath(entry.content));
  }

  function bodyMatch(entry, query) {
    if (query.words.length > 1 || query.fragments.length) {
      const exact = literalMatches(literalContent(entry), query.literal).next().value;
      if (exact) return { rank: 455, index: exact.start, phrase: true };
    }

    const content = entry.searchContent;
    const phrase = query.phrasePattern.exec(content);
    if (phrase) {
      return { rank: 420, index: phrase.index + phrase[0].length - phrase[1].length, phrase: true };
    }

    const { termPatterns, anchorIndex } = query;
    const anchor = termPatterns[anchorIndex];
    anchor.lastIndex = 0;
    for (const match of content.matchAll(anchor)) {
      const position = match.index + match[0].length - match[1].length;
      const start = Math.max(0, position - 90);
      const passage = content.slice(start, position + match[1].length + 90);
      let index = position;
      let allTerms = true;

      for (const pattern of termPatterns) {
        pattern.lastIndex = start ? 1 : 0;
        const nearby = pattern.exec(" " + passage);
        if (!nearby) {
          allTerms = false;
          break;
        }
        index = Math.min(index, start + nearby.index + nearby[0].length - nearby[1].length - 1);
      }
      if (allTerms) return { rank: query.terms.length > 1 ? 320 : 280, index };
    }
    return { rank: 0, index: -1 };
  }

  function rankFormula(entry, query) {
    let best;
    for (const span of entry.spans) {
      span.key ??= texKey(texTokens(span.tex));
      const variant = query.formulas.findIndex(pattern => span.key.includes(pattern.key));
      if (variant < 0) continue;
      const pattern = query.formulas[variant];
      const rank = pattern.length === 1 ? 820 : 1200 + (span.key === pattern.key ? 12 : 0) + (variant === 0 ? 4 : 0);
      if (!best || rank > best.rank) best = { index: span.index, rank };
    }
    return best;
  }

  function rankPost(entry, query, field) {
    const useTitle = field !== "content";
    const useContent = field !== "title";
    if (query.symbolOnly) {
      const title = useTitle && literalSearchText(entry.title).includes(query.literal);
      const section = useContent && entry.sections.find(item => literalSearchText(item.title).includes(query.literal));
      const contentMatch = useContent ? literalContent(entry).indexOf(query.literal) : -1;
      return { entry, section, contentMatch, rank: title ? 990 : section ? 920 : contentMatch >= 0 ? 420 : 0 };
    }
    let rank = 0;
    if (useTitle) {
      rank = titleRanks[labelStrength(entry.searchTitle, query)];
      for (const alias of entry.titleAliases) {
        rank = Math.max(rank, aliasRanks[labelStrength(alias, query)]);
      }
    }

    let section = null;
    let sectionRank = 0;
    if (useContent) {
      for (const candidate of entry.sections) {
        let points = sectionRanks[labelStrength(candidate.label, query)];
        for (const alias of candidate.aliases) {
          const strength = labelStrength(alias, query);
          points = Math.max(points, strength === 6 ? 1050 : sectionRanks[strength]);
        }
        if (useTitle && query.terms.length > 1) {
          points = Math.max(points, contextRank(entry.searchTitle, candidate.label, query));
        }
        if (query.problem && candidate.problem === query.problem) points = 1090;
        if (points > sectionRank) {
          sectionRank = points;
          section = candidate;
        }
      }
      if (query.problem && entry.problems.includes(query.problem)) rank = Math.max(rank, 1035);
    }

    const formula = useContent && query.formulas.length && rankFormula(entry, query);
    if (formula) {
      return { entry, section, rank: Math.max(rank, sectionRank, formula.rank), contentMatch: formula.index, formulaMatch: true };
    }
    const body = useContent ? bodyMatch(entry, query) : { rank: 0, index: -1 };
    const bodyRank = query.formulas[0]?.length > 1 && body.rank === 455 ? 1200 : body.rank;
    return { entry, section, rank: Math.max(rank, sectionRank, bodyRank), contentMatch: body.index, phraseMatch: body.phrase };
  }

  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch(panel.dataset.indexUrl).then(response => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json();
      }).then(entries => entries.map(entry => {
        const title = plainText(entry.title);
        const content = plainText(entry.content || "");
        const spans = [];
        const searchContent = searchText(content, spans);
        const definitions = spans.filter(({ tex }) => /\\(?:gdef|xdef|global\s*\\(?:def|let))\b/.test(tex));
        const sections = (entry.sections || []).map(section => {
          const title = plainText(section.title);
          const id = plainText(section.id);
          const label = searchableLabel(title);
          return {
            title, id, label,
            aliases: (entry.aliases?.sections?.[id] || []).map(searchableLabel),
            problem: /(?:^| )boj (\d+)(?: |$)/.exec(label.phrase)?.[1]
          };
        }).filter(section => section.label.phrase);
        return {
          ...entry,
          title,
          content,
          topics: plainText(entry.topics || ""),
          categories: entry.categories || [],
          tags: entry.tags || [],
          searchTitle: searchableLabel(title),
          titleAliases: (entry.aliases?.titles || []).map(searchableLabel),
          sections,
          problems: entry.problems || [],
          spans,
          definitions,
          searchContent
        };
      })).catch(error => {
        indexPromise = undefined;
        throw error;
      });
    }
    return indexPromise;
  }

  function correctedWords({ entry, section, rank }, query) {
    let words;
    if (rank === titleRanks[1]) words = entry.searchTitle.words;
    if (rank === sectionRanks[1]) words = section.label.words;
    if (rank === correctedContextRank) words = entry.searchTitle.words.concat(section.label.words);
    if (!words) return new Set();

    const corrected = query.terms.find(term => !termStrength(words, term, query));
    return new Set(corrected ? words.filter(word => matchesTypo([word], corrected, query)) : []);
  }

  function literalRanges(source, query) {
    const comparable = literalSearchText(source);
    const prefix = query.words && query.allowPrefix(query.words.at(-1));
    const fragments = new Set([query.literal, ...query.fragments]);
    return [...fragments].flatMap(fragment => [...literalMatches(comparable, fragment, prefix)]);
  }

  function mergeRanges(ranges) {
    const merged = [];
    for (const range of ranges.sort((first, second) => first.start - second.start)) {
      const previous = merged.at(-1);
      if (previous && range.start <= previous.end) previous.end = Math.max(previous.end, range.end);
      else merged.push({ ...range });
    }
    return merged;
  }

  function markText(node, ranges, start, end) {
    const hits = ranges.filter(hit => hit.start < end && hit.end > start);
    if (!hits.length) return;
    const replacement = document.createDocumentFragment();
    let offset = 0;
    for (const hit of hits) {
      const left = Math.max(hit.start - start, 0);
      const right = Math.min(hit.end, end) - start;
      if (left > offset) replacement.append(node.data.slice(offset, left));
      const mark = document.createElement("mark");
      mark.textContent = node.data.slice(left, right);
      replacement.append(mark);
      offset = right;
    }
    if (offset < node.length) replacement.append(node.data.slice(offset));
    node.replaceWith(replacement);
  }

  const mathGroups = [
    [".mfrac", 1], [".accent", 2], [".sqrt", 4], [".overline", 8], [".underline", 16]
  ];
  const graphicParts = ".frac-line, .overline-line, .underline-line, .accent-body, .hide-tail";
  const mathHighlights = new Map();
  let highlightFrame;

  function mathStructure(element) {
    let flags = 0;
    for (const [selector, bit] of mathGroups) {
      if (element.closest(selector)) flags |= bit;
    }
    const stack = element.closest(".msupsub")?.querySelector(":scope > .vlist-t");
    const lowest = stack?.firstElementChild?.firstElementChild?.firstElementChild;
    if (stack) flags |= stack.classList.contains("vlist-t2") && lowest?.contains(element) ? 32 : 64;
    if (element.closest(".accent-body")) flags |= 128;
    return flags;
  }

  function mathGlyphs(html) {
    const walker = document.createTreeWalker(html, NodeFilter.SHOW_TEXT);
    const glyphs = [];
    let text = "";
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const letters = [...node.data.matchAll(/[^\s\u200b\u200c\u200d]/gu)];
      if (!letters.length) continue;
      const element = node.parentElement;
      const flags = mathStructure(element);
      for (const letter of letters) {
        glyphs.push({ node, start: letter.index, end: letter.index + letter[0].length, offset: text.length, flags });
        text += letter[0];
      }
    }
    return { text, glyphs };
  }

  function glyphPattern(tex, display, query, macros) {
    const key = String(display) + tex;
    if (macros || !query.probes.has(key)) {
      const probe = document.createElement("span");
      const rendered = typeof renderBlogFormula === "function" && renderBlogFormula(probe, tex, display, macros && { ...macros });
      const html = rendered && probe.querySelector(".katex-html");
      const pattern = html ? mathGlyphs(html) : null;
      if (macros) return pattern;
      query.probes.set(key, pattern);
    }
    return query.probes.get(key);
  }

  function exactFormulaHits(tex, patterns) {
    const tokens = texTokens(tex);
    const key = texKey(tokens);
    const hits = [];
    const positions = new Map();
    let offset = 0;
    tokens.forEach((token, index) => {
      positions.set(offset, index);
      offset += token.value.length + 1;
    });
    for (const pattern of patterns) {
      let from = 0;
      let match;
      while ((match = key.indexOf(pattern.key, from)) !== -1) {
        const index = positions.get(match);
        hits.push({ start: tokens[index].start, end: tokens[index + pattern.length - 1].end });
        from = match + 1;
      }
    }
    return mergeRanges(hits);
  }

  function glyphMatches(rendered, pattern, exact) {
    if (!pattern?.text) return [];
    const matches = [];
    let from = 0;
    let index;
    while ((index = rendered.text.indexOf(pattern.text, from)) !== -1) {
      from = index + pattern.text.length;
      const start = rendered.glyphs.findIndex(glyph => glyph.offset === index);
      if (start < 0) continue;
      const glyphs = rendered.glyphs.slice(start, start + pattern.glyphs.length);
      if (exact && !pattern.glyphs.every((glyph, i) => (glyphs[i].flags & glyph.flags) === glyph.flags)) continue;
      matches.push(glyphs);
    }
    return matches;
  }

  function matchingGraphics(glyphs, rendered, pattern) {
    const graphics = new Set();
    const selected = new Set(glyphs);
    for (const [selector, bit] of mathGroups) {
      if (!pattern.glyphs.some(glyph => glyph.flags & bit)) continue;
      const groups = new Set(glyphs.map(glyph => glyph.node.parentElement.closest(selector)));
      for (const group of groups) {
        if (!group || rendered.glyphs.some(glyph => group.contains(glyph.node) && !selected.has(glyph))) continue;
        for (const part of group.querySelectorAll(graphicParts)) graphics.add(part);
      }
    }
    return graphics;
  }

  function highlightFormula(wrapper, formula, hits, query, macros, exactMath) {
    const html = wrapper.querySelector(".katex-html");
    if (!html) return;
    const { tex, display } = formula;
    const exact = query.formulas.length ? exactFormulaHits(tex, query.formulas) : [];
    if (!exact.length && (exactMath || query.formulas[0]?.length > 1 || !hits.length)) return;

    const rendered = mathGlyphs(html);
    const commands = [...tex.matchAll(/\\[a-z]+/gi)];
    const regions = [];
    const seen = new Set();
    for (const hit of exact.length ? exact : hits) {
      const fragment = tex.slice(hit.start, hit.end).trim();
      if (exact.length && fragment === tex.trim()) {
        regions.push({ glyphs: rendered.glyphs, graphics: html.querySelectorAll(graphicParts) });
        break;
      }
      const command = !exact.length && commands.find(item => item.index <= hit.start && hit.end <= item.index + item[0].length);
      const term = command ? command[0] : fragment;
      if (!term || seen.has(term)) continue;
      seen.add(term);
      const pattern = glyphPattern(term, display, query, macros);
      for (const glyphs of glyphMatches(rendered, pattern, exact.length > 0)) {
        const graphics = exact.length ? matchingGraphics(glyphs, rendered, pattern) : [];
        regions.push({ glyphs, graphics });
      }
    }
    if (!regions.length) return;

    const layer = document.createElement("span");
    layer.className = "post-search__math-highlights";
    html.append(layer);
    mathHighlights.set(wrapper, { layer, regions });
    layoutMathHighlights();
  }

  function highlightBounds({ glyphs, graphics }) {
    const runs = new Map();
    for (const { node, start, end } of glyphs) {
      const run = runs.get(node);
      if (run) run.end = end;
      else runs.set(node, { start, end });
    }
    const rects = Array.from(graphics, part => part.getBoundingClientRect());
    const range = document.createRange();
    for (const [node, { start, end }] of runs) {
      range.setStart(node, start);
      range.setEnd(node, end);
      rects.push(...range.getClientRects());
    }
    const visible = rects.filter(rect => rect.width || rect.height);
    if (!visible.length) return null;
    const left = Math.min(...visible.map(rect => rect.left));
    const right = Math.max(...visible.map(rect => rect.right));
    let top = Math.min(...visible.map(rect => rect.top));
    let bottom = Math.max(...visible.map(rect => rect.bottom));
    const fraction = glyphs[0]?.node.parentElement.closest(".mfrac");
    const bar = fraction?.querySelector(":scope > .vlist-t > .vlist-r > .vlist > span > .frac-line");
    if (bar && !Array.from(graphics).includes(bar) && glyphs.every(glyph => fraction.contains(glyph.node))) {
      // Font metrics include space below the numerator and above the denominator.
      const afterBar = glyph => bar.compareDocumentPosition(glyph.node) & Node.DOCUMENT_POSITION_FOLLOWING;
      const rule = bar.getBoundingClientRect();
      if (glyphs.every(afterBar)) bottom = Math.min(bottom, rule.top - 1.5);
      if (glyphs.every(glyph => !afterBar(glyph))) top = Math.max(top, rule.bottom + 1.5);
    }
    return top < bottom ? { left, right, top, bottom } : null;
  }

  function layoutMathHighlights() {
    if (highlightFrame || !mathHighlights.size) return;
    highlightFrame = requestAnimationFrame(() => {
      highlightFrame = undefined;
      const layouts = [];
      for (const [wrapper, { layer, regions }] of mathHighlights) {
        if (!wrapper.isConnected) {
          mathHighlights.delete(wrapper);
          continue;
        }
        layouts.push({ layer, origin: layer.getBoundingClientRect(), bounds: regions.map(highlightBounds).filter(Boolean) });
      }
      for (const { layer, origin, bounds } of layouts) {
        layer.replaceChildren(...bounds.map(box => {
          const background = document.createElement("span");
          background.className = "post-search__math-hit";
          background.style.left = (box.left - origin.left - 1.5) + "px";
          background.style.top = (box.top - origin.top - 1) + "px";
          background.style.width = (box.right - box.left + 3) + "px";
          background.style.height = (box.bottom - box.top + 2) + "px";
          return background;
        }));
      }
    });
  }

  function highlightResultText(field, query, corrections, macros, exactMath) {
    const segments = [];
    let source = "";

    function collect(node) {
      const formula = previewFormulas.get(node);
      if (formula || node.nodeType === Node.TEXT_NODE) {
        const start = source.length;
        source += formula ? formula.tex : node.data;
        segments.push({ node, formula, start, end: source.length });
        return;
      }
      for (const child of node.childNodes) collect(child);
    }
    collect(field);

    const ranges = literalRanges(source, query);
    const words = foldSearchText(source);
    if (query.words?.length > 1 && !query.formulas.length) {
      const phrase = phrasePattern(query.phrase, query.allowPrefix(query.words.at(-1)), "g");
      for (const match of words.matchAll(phrase)) {
        const end = match.index + match[0].length;
        ranges.push({ start: end - match[1].length, end });
      }
    }
    for (const token of query.formulas[0]?.length > 1 ? [] : words.matchAll(/[^ ]+/g)) {
      const word = token[0];
      const length = query.terms.includes(word) || corrections.has(word) ? word.length
        : query.terms.reduce((longest, term) =>
            query.allowPrefix(term) && word.startsWith(term) ? Math.max(longest, term.length) : longest, 0);
      if (length) ranges.push({ start: token.index, end: token.index + length });
    }
    const merged = mergeRanges(ranges);

    for (const { node, formula, start, end } of segments) {
      if (formula) {
        const mathHits = merged.filter(hit => hit.start < end && hit.end > start)
          .map(hit => ({ start: Math.max(0, hit.start - start), end: Math.min(end, hit.end) - start }));
        highlightFormula(node, formula, mathHits, query, macros, exactMath);
      } else {
        markText(node, merged, start, end);
      }
    }
  }

  function decorateResult(item) {
    const match = resultMatches.get(item);
    if (!match) return;
    const { entry } = match.result;
    let macros;
    if (typeof renderBlogFormula === "function") {
      if (entry.definitions.length) {
        // An excerpt may follow global TeX definitions omitted from the preview.
        if (!entry.previewMacros) {
          const probe = document.createElement("span");
          entry.previewMacros = blogMathOptions(false).macros;
          for (const { tex, display } of entry.definitions) {
            renderBlogFormula(probe, tex, display, entry.previewMacros);
          }
        }
        macros = { ...entry.previewMacros };
      }
      for (const wrapper of item.querySelectorAll(".post-search__formula")) {
        const { tex, display } = previewFormulas.get(wrapper);
        renderBlogFormula(wrapper, tex, display, macros);
      }
    }
    if (match.query) {
      const corrections = correctedWords(match.result, match.query);
      for (const field of item.querySelectorAll(":scope > a, :scope > p")) {
        highlightResultText(field, match.query, corrections, macros, match.result.formulaMatch);
      }
    }
    resultMatches.delete(item);
  }

  function makeResult({ entry, section, contentMatch, formulaMatch, phraseMatch }, queryLength) {
    const item = document.createElement("li");
    const title = document.createElement("a");
    title.className = "heading";
    title.href = entry.url;
    appendSearchText(title, entry.title);
    item.append(title);

    if (entry.topics || entry.date) {
      const metadata = document.createElement("div");
      metadata.className = "post-search__metadata";
      if (entry.topics) {
        const topics = document.createElement("span");
        topics.textContent = entry.topics;
        metadata.append(topics);
      }
      if (entry.date) {
        const date = document.createElement("time");
        date.dateTime = entry.datetime;
        date.textContent = entry.date;
        metadata.append(date);
      }
      item.append(metadata);
    }

    let startIndex = Math.max(0, contentMatch - 55);
    let startsAfterHeading = false;
    if (section) {
      const sectionLink = document.createElement("a");
      sectionLink.className = "post-search__section";
      sectionLink.href = entry.url + "#" + encodeURIComponent(section.id);
      appendSearchText(sectionLink, section.title);
      item.append(sectionLink);

      const heading = phrasePattern(section.label.phrase).exec(entry.searchContent);
      if (heading && !formulaMatch) {
        const headingEnd = heading.index + heading[0].length;
        if (!phraseMatch || (contentMatch >= heading.index && contentMatch < headingEnd)) {
          startIndex = headingEnd;
          startsAfterHeading = true;
        }
      }
    }

    if (entry.content) {
      const excerpt = document.createElement("p");
      const endIndex = startIndex + Math.max(145, queryLength + 70);
      const words = entry.searchContent;
      while (wordCharacter.test(words[startIndex - 1] || "") && wordCharacter.test(words[startIndex] || "")) startIndex -= 1;
      let excerptEnd = endIndex;
      while (wordCharacter.test(words[excerptEnd - 1] || "") && wordCharacter.test(words[excerptEnd] || "")) excerptEnd += 1;
      const start = sourceOffset(entry.spans, startIndex, false);
      const end = sourceOffset(entry.spans, excerptEnd, true);
      const prefix = start > 0 && !startsAfterHeading ? "…" : "";
      const suffix = end < entry.content.length ? "…" : "";
      const snippet = entry.content.slice(start, end).trim();
      if (snippet) {
        excerpt.append(prefix);
        appendSearchText(excerpt, snippet);
        excerpt.append(suffix);
        item.append(excerpt);
      }
    }
    return item;
  }

  async function search() {
    const version = ++searchVersion;
    const query = buildQuery(queryInput.value);
    const field = scope.value;
    const selectedCategory = category.value;
    const selectedTag = tag.value;
    visibleResults && visibleResults.disconnect();
    results.replaceChildren();
    mathHighlights.clear();
    status.textContent = "";
    if (!query && !selectedCategory && !selectedTag) return;

    status.textContent = "Searching…";
    try {
      const entries = await loadIndex();
      if (version !== searchVersion || panel.hidden) return;

      const ordered = [];
      for (const entry of entries) {
        if (selectedCategory && !entry.categories.includes(selectedCategory)) continue;
        if (selectedTag && !entry.tags.includes(selectedTag)) continue;
        const match = query ? rankPost(entry, query, field) : { entry, rank: 1, contentMatch: -1 };
        if (match.rank) ordered.push(match);
      }
      ordered.sort((first, second) => second.rank - first.rank);

      const matches = document.createDocumentFragment();
      for (const match of ordered) {
        const item = makeResult(match, query?.phrase.length || 0);
        resultMatches.set(item, { result: match, query });
        if (!visibleResults) decorateResult(item);
        matches.append(item);
      }
      results.append(matches);
      results.scrollTop = 0;
      if (visibleResults) {
        for (const item of results.children) visibleResults.observe(item);
      }
      const count = ordered.length;
      status.textContent = count === 0 ? "No matching posts." : `${count} ${count === 1 ? "post" : "posts"} found.`;
    } catch {
      if (version === searchVersion && !panel.hidden) {
        status.textContent = "Search couldn’t load. Try again.";
      }
    }
  }

  function updateTags() {
    const options = tagOptions.filter(option => option.dataset.category === category.value);
    tag.replaceChildren(new Option("All tags", ""), ...options.map(option => option.cloneNode(true)));
    tag.disabled = options.length === 0;
  }

  function setAdvanced(expanded) {
    filters.inert = !expanded;
    filters.toggleAttribute("data-open", expanded);
    advancedButton.setAttribute("aria-expanded", String(expanded));
  }

  function updateFilterIndicator() {
    const filtered = Boolean(category.value || tag.value);
    advancedButton.toggleAttribute("data-filtered", filtered);
    advancedButton.setAttribute("aria-label", filtered ? "Advanced search, filters applied" : "Advanced search");
  }

  function fitPanel() {
    if (panel.hidden) return;
    const height = window.visualViewport?.height ?? window.innerHeight;
    panel.style.setProperty("--post-search-viewport", `${height}px`);
    panel.style.setProperty("--post-search-toolbar-height", `${panel.parentElement.clientHeight}px`);
  }

  function closeSearch(restoreFocus) {
    if (panel.hidden) return;
    searchVersion += 1;
    panel.hidden = true;
    setAdvanced(false);
    openButton.setAttribute("aria-expanded", "false");
    navbar.classList.remove("post-search-open");
    if (restoreFocus) openButton.focus({ preventScroll: true });
  }

  function openSearch() {
    const wasClosed = panel.hidden;
    if (wasClosed) {
      navbar.classList.add("post-search-open");
      openButton.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      fitPanel();
    }
    queryInput.focus({ preventScroll: true });
    if (wasClosed) search();
  }

  openButton.addEventListener("click", openSearch);
  closeButton.addEventListener("click", () => closeSearch(true));
  advancedButton.addEventListener("click", () => setAdvanced(filters.inert));
  document.addEventListener("keydown", event => {
    if (event.isComposing || event.defaultPrevented) return;
    const viewerOpen = !!document.querySelector("#lightbox[open]");
    if (event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (!viewerOpen && !event.repeat) openSearch();
      return;
    }
    if (event.key !== "Escape" || panel.hidden || viewerOpen) return;
    if (CSS.supports("selector(select:open)") && form.querySelector("select:open")) return;
    event.preventDefault();
    closeSearch(true);
  });
  document.addEventListener("pointerdown", event => {
    if (!panel.contains(event.target) && !openButton.contains(event.target)) closeSearch(false);
  });
  navbar.closest("hy-push-state").addEventListener("hy-push-state-start", () => closeSearch(false));
  window.addEventListener("resize", fitPanel);
  window.visualViewport?.addEventListener("resize", fitPanel);
  form.addEventListener("submit", event => {
    event.preventDefault();
    search();
  });
  form.addEventListener("mousedown", event => {
    // Keep the mobile drawer from canceling a tap before the form control can focus.
    if (event.target.matches("input, select")) event.stopPropagation();
  });
  queryInput.addEventListener("input", event => {
    if (!event.isComposing) search();
  });
  queryInput.addEventListener("compositionend", search);
  scope.addEventListener("change", search);
  category.addEventListener("change", () => {
    updateTags();
    updateFilterIndicator();
    search();
  });
  tag.addEventListener("change", () => {
    updateFilterIndicator();
    search();
  });
  if (typeof ResizeObserver === "function") new ResizeObserver(layoutMathHighlights).observe(results);
  window.addEventListener("resize", layoutMathHighlights);
  document.fonts?.addEventListener("loadingdone", layoutMathHighlights);
  updateTags();
})();
