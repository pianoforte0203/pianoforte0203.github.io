Gem::Specification.new do |spec|
  spec.name = "jiho-tex-markdown"
  spec.version = "0.1.0"
  spec.summary = "TeX delimiters for the blog's Kramdown parser"
  spec.authors = ["Jiho's Blog"]
  spec.files = Dir["lib/**/*.rb"]
  spec.require_paths = ["lib"]
  spec.add_dependency "kramdown-parser-gfm", "~> 1.1"
end
