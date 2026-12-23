# frozen_string_literal: true

require "kramdown"
require "kramdown-parser-gfm"

module Kramdown
  module Parser
    class NotebookGFM < GFM
      ENVIRONMENT = /\\begin\{(equation|align|alignat|gather|multline)\*?\}/
      BLOCK_TEX = /^#{OPT_SPACE}(\\\[|\$\$|#{ENVIRONMENT})/
      SPAN_TEX = /\\[\[(]|\$\$?/
      FORMULA_START = Regexp.union(SPAN_TEX, ENVIRONMENT)
      TABLE_MATH_START = Regexp.union(/`+/, SPAN_TEX)
      TABLE_MATH_PIPE = "\u001f"
      SPECIAL = /[\\{}$%\n]/
      CLOSERS = { "$" => "$", "$$" => "$$", "\\[" => "\\]", "\\(" => "\\)" }.freeze

      def self.with_protected_formulas(source)
        formulas = []
        prefix = "JIHOTEXFORMULA"
        prefix += "X" while source.include?(prefix)
        scanner = StringScanner.new(source)
        output = +""
        last_end = 0
        while scanner.skip_until(FORMULA_START)
          opener = scanner.matched
          start = scanner.pos - opener.bytesize
          next if escaped_delimiter?(source, start)

          finish = tex_end(opener, scanner.pos, source)
          next unless finish

          scanner.pos = finish + closer_for(opener).bytesize
          output << source.byteslice(last_end...start) << "#{prefix}#{formulas.length}END"
          formulas << source.byteslice(start...scanner.pos)
          last_end = scanner.pos
        end
        return yield source if formulas.empty?

        output << source.byteslice(last_end..-1)
        yield(output).gsub(/#{prefix}(\d+)END/) { formulas.fetch(Regexp.last_match(1).to_i) }
      end

      def self.escaped_delimiter?(source, start)
        cursor = start - 1
        cursor -= 1 while cursor >= 0 && source.getbyte(cursor) == 92
        (start - 1 - cursor).odd?
      end

      def initialize(source, options)
        super
        @block_parsers.insert(@block_parsers.index(:block_math), :notebook_block_tex)
        @span_parsers.insert(@span_parsers.index(:inline_math), :notebook_span_tex)
      end

      def parse_notebook_block_tex
        prefix = @src.matched_size
        opener = @src[1]
        start = @src.pos + prefix
        finish = self.class.tex_end(opener, start, @src.string)
        return false unless finish

        tail = StringScanner.new(@src.string)
        tail.pos = finish + self.class.closer_for(opener).bytesize
        return false unless tail.scan(/[ \t]*(?:\n|\z)/)

        value = math_value(start, finish)
        value = opener + value + self.class.closer_for(opener) if opener.match?(ENVIRONMENT)
        @tree.children << new_block_el(:math, value, nil, category: :block,
                                      location: @src.current_line_number)
        @src.pos = tail.pos
        true
      end

      def parse_notebook_span_tex
        opener = @src.matched
        start = @src.pos + opener.bytesize
        finish = self.class.tex_end(opener, start, @src.string)
        unless finish
          return parse_escaped_chars if @src.check(ESCAPED_CHARS_GFM)

          return add_text(@src.getch)
        end

        display = opener == "$$" || opener.end_with?("[")
        @tree.children << Element.new(:math, math_value(start, finish), nil,
                                     category: display ? :block : :span, location: @src.current_line_number)
        @src.pos = finish + CLOSERS.fetch(opener).bytesize
        true
      end

      def paragraph_end
        @notebook_paragraph_end ||= Regexp.union(super, BLOCK_TEX)
      end

      def parse_table
        return super unless after_block_boundary?

        source = @src
        protected = nil
        rows = StringScanner.new(source.string)
        rows.pos = source.pos
        while rows.match?(TABLE_LINE)
          row_start = rows.pos
          row = rows.scan(TABLE_ROW_LINE)
          break unless row

          table_math_pipes(row).each do |offset|
            protected ||= source.string.dup
            protected.setbyte(row_start + offset, TABLE_MATH_PIPE.ord)
          end
        end
        return super unless protected

        @src = ::Kramdown::Utils::StringScanner.new(protected, source.start_line_number)
        @src.pos = source.pos
        result = super
        source.pos = @src.pos if result
        result
      ensure
        @src = source if protected
      end

      private

      # Kramdown splits table cells before running its span parsers. Hide only pipes in math.
      def table_math_pipes(row)
        offsets = []
        scanner = StringScanner.new(row)
        while scanner.skip_until(TABLE_MATH_START)
          opener = scanner.matched
          if opener.start_with?("`")
            scanner.skip_until(/(?<!`)#{opener}(?!`)/)
            next
          end
          start = scanner.pos
          next if self.class.escaped_delimiter?(row, start - opener.bytesize)

          finish = self.class.tex_end(opener, start, row)
          next unless finish

          (start...finish).each { |offset| offsets << offset if row.getbyte(offset) == 124 }
          scanner.pos = finish + self.class.closer_for(opener).bytesize
        end
        offsets
      end

      def self.closer_for(opener)
        CLOSERS.fetch(opener) { opener.sub('\begin', '\end') }
      end

      def self.tex_end(opener, start, source)
        closing = closer_for(opener)
        scanner = StringScanner.new(source)
        scanner.pos = start
        return if opener == "$" && scanner.match?(/\$/)

        depth = 0
        while (consumed = scanner.scan_until(SPECIAL))
          special = consumed[-1]
          position = scanner.pos - 1
          if depth <= 0 && scanner.string.byteslice(position, closing.bytesize) == closing
            if opener == "$"
              value = source.byteslice(start...position)
              return if scanner.match?(/[\d$]/) || value.strip.empty? || value.match?(/\A\d[\d.,!?]*[ \t]+[A-Za-z]{2,}/)
            end
            return position
          end

          case special
          when "\\"
            return if depth <= 0 && scanner.string.byteslice(position, opener.bytesize) == opener

            scanner.getch
          when "{"
            depth += 1
          when "}"
            depth -= 1
          when "%"
            scanner.skip(/[^\n]*/)
          when "\n"
            return if opener == "$" && scanner.match?(/[ \t]*\n/)
          end
        end
        nil
      end

      def math_value(start, finish)
        @src.string.byteslice(start...finish).tr(TABLE_MATH_PIPE, "|").strip
      end

      define_parser(:notebook_block_tex, BLOCK_TEX)
      define_parser(:notebook_span_tex, SPAN_TEX, '\\\\|\$')
    end
  end
end

if defined?(Jekyll::Hooks)
  module NotebookTeXInSpaceshipTables
    def on_handle_markdown(content)
      Kramdown::Parser::NotebookGFM.with_protected_formulas(content) { |text| super(text) }
    end

    def handle_format(data)
      cell = data.cell
      original = cell.inner_html
      updated = Kramdown::Parser::NotebookGFM.with_protected_formulas(original) do |text|
        cell.inner_html = text unless text == original
        super(data)
        cell.inner_html
      end
      cell.inner_html = updated unless cell.inner_html == updated
    end
  end

  module NotebookMarkdownExcerpts
    def dispatch(page, container, event)
      return super unless container == :documents && event == :post_render

      excerpt = page.data["excerpt"]
      return super unless excerpt.is_a?(Jekyll::Excerpt)

      result = super
      # Spaceship rebuilds the excerpt from converted HTML here, which Jekyll would convert again.
      page.data["excerpt"] = excerpt
      result
    end
  end

  Jekyll::Hooks.register :site, :post_read do |site|
    next unless site.config.dig("kramdown", "input") == "NotebookGFM"

    if defined?(Jekyll::Spaceship::TableProcessor)
      Jekyll::Spaceship::TableProcessor.prepend(NotebookTeXInSpaceshipTables)
    end
    if defined?(Jekyll::Spaceship::Manager)
      Jekyll::Spaceship::Manager.singleton_class.prepend(NotebookMarkdownExcerpts)
    end
  end
end
