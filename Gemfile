source 'https://rubygems.org'

group :development do
  gem 'rake', '13.4.2'
  gem 'jekyll', '4.4.1'
  gem 'stringex', '2.8.6'
  gem 'sass-embedded', '1.109.0'
  gem 'rubocop', '1.93.0'
  gem 'ruby-lsp', '0.26.11'
  gem 'rackup', '2.3.1'
end

group :jekyll_plugins do
  gem 'jekyll-paginate', '1.1.0'
  gem 'jekyll-sitemap', '1.4.0'
  gem 'jekyll-commonmark', '1.4.0'
  gem 'jekyll-toc', '0.19.0'
end

gem 'sinatra', '4.2.2'
gem 'nokogiri', '1.19.7'
gem 'ostruct', '0.6.3'
gem 'bigdecimal', '4.1.3'

# Windows and JRuby does not include zoneinfo files, so bundle the tzinfo-data gem
# and associated library
install_if -> { RUBY_PLATFORM =~ %r!mingw|mswin|java! } do
  gem 'tzinfo', '~> 2.0'
  gem 'tzinfo-data'
end

# Performance-booster for watching directories on Windows
gem "wdm", "~> 0.2.0" if Gem.win_platform?
