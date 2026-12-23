# frozen_string_literal: true

require "bundler/setup"
require "fileutils"
require "tmpdir"
require "jekyll"
require "jekyll-spaceship"
require "jekyll-include-cache"
require "jiho-tex-markdown"
require "minitest/autorun"
require "nokogiri"

class FeedExcerptTest < Minitest::Test
  COMPONENTS = File.expand_path("../../_includes/components", __dir__)
  FORMULA = '\[0 < x,\qquad x > 0.\]'

  def test_table_after_excerpt_does_not_double_escape_math
    Dir.mktmpdir("jiho-feed-test") do |source|
      write_fixture(source)

      Dir.chdir(source) do
        site = Jekyll::Site.new(Jekyll.configuration(
          "source" => source,
          "destination" => File.join(source, "_site"),
          "excerpt_separator" => "<!--more-->",
          "jekyll-spaceship" => { "processors" => ["table-processor"] },
          "kramdown" => { "input" => "NotebookGFM", "math_engine" => "mathjax" }
        ))
        site.process

        preview = Nokogiri::HTML(File.read(File.join(site.dest, "index.html")))
                          .at_css("article.post-preview .post-preview__excerpt")
        refute_nil preview
        assert_includes preview.text, FORMULA
        refute_match(/&amp;(?:lt|gt);/, preview.inner_html)
        assert_nil preview.at_css("table")

        post = Nokogiri::HTML(File.read(File.join(site.dest, "feed-excerpt-fixture.html")))
        assert_equal "after the excerpt", post.at_css("tbody td").text
      end
    end
  end

  private

  def write_fixture(source)
    components = File.join(source, "_includes", "components")
    posts = File.join(source, "_posts")
    FileUtils.mkdir_p([components, posts])
    %w[post classification-label read-time message].each do |component|
      FileUtils.cp(File.join(COMPONENTS, "#{component}.html"), components)
    end

    File.write(File.join(source, "index.html"), <<~HTML)
      ---
      ---
      {% for post in site.posts %}
        {% include components/post.html post=post %}
      {% endfor %}
    HTML
    File.write(File.join(posts, "2020-01-01-feed-excerpt-fixture.md"), <<~'MARKDOWN')
      ---
      title: "Feed excerpt fixture"
      permalink: /feed-excerpt-fixture.html
      ---

      The inequality holds for positive values.

      \[
      0 < x,\qquad x > 0.
      \]

      <!--more-->

      | Fixture |
      | ------- |
      | after the excerpt |
    MARKDOWN
  end
end
