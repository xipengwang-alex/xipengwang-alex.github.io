source "https://rubygems.org"

gem "jekyll", "~> 4.3"
gem "webrick", "~> 1.8"
gem "rouge"

# Explicit stdlib gems for Ruby 3.2 / 3.3 / 3.4 compatibility
gem "csv"
gem "base64"
gem "bigdecimal"
gem "logger"

# Windows and JRuby do not include zoneinfo files, so bundle tzinfo-data.
platforms :windows, :jruby do
  gem "tzinfo", "~> 1.2"
  gem "tzinfo-data"
end

gem "html-proofer", "~> 5.0"
