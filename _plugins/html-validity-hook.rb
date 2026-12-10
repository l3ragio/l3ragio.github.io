# frozen_string_literal: true
#
# Repairs HTML syntax defects that come from the theme's templates, on the
# rendered output, so those templates do not have to be copied and kept in
# step. Each rule is a no-op when its pattern is absent (e.g. after a theme
# update that fixes it upstream).

module HtmlValidity
  # <html lang="en"data-bs-theme="dark">: whitespace control ate the space.
  HTML_ATTRS = /(<html\b[^>]*?")(data-)/.freeze
  # <time data-ts="...">Nov 29, 2026</time>: needs a machine-readable datetime.
  TIME_TAG = /<time(?![^>]*\sdatetime=)([^>]*?\sdata-ts="(\d+)")/.freeze
  # Unused non-standard attribute on list thumbnails (the theme's script reads data-lqip).
  LQIP = /(<img\b[^>]*?\s)lqip="/.freeze
  # Post header image: <figcaption> must sit inside a <figure>.
  HEADER_FIGURE = %r{<div class="mt-3 mb-3">((?:(?!</?div\b).)*?<figcaption class="text-center pt-2 pb-2">(?:(?!</figcaption>).)*</figcaption>)\s*</div>}m.freeze

  VIEWPORT = /(<meta\b[^>]*\bname="viewport"[^>]*\bcontent=")[^"]*"/.freeze
  ANCHOR = /<a href="#([^"]+)" class="anchor text-muted">/.freeze
  TOC_BUTTON = /<button type="button" class="toc-trigger btn me-1">/.freeze
  PRIORITY_IMAGE = /<img\b[^>]*\bfetchpriority="high"[^>]*>/.freeze

  def self.repair(html)
    html = html.sub(HTML_ATTRS, '\1 \2')
    html = html.gsub(TIME_TAG) do
      attrs = Regexp.last_match(1)
      stamp = Time.at(Regexp.last_match(2).to_i).utc.strftime('%Y-%m-%dT%H:%M:%SZ')
      %(<time datetime="#{stamp}"#{attrs})
    end
    html = html.gsub(LQIP, '\1data-lqip-src="')
    html = html.sub(VIEWPORT, '\1width=device-width, initial-scale=1, viewport-fit=cover"')
    html = html.gsub(ANCHOR) do |tag|
      section = Regexp.last_match(1).tr('-', ' ')
      tag.sub(/>\z/, %( aria-label="Permalink to #{section}">))
    end
    html = html.gsub(TOC_BUTTON, '<button type="button" class="toc-trigger btn me-1" aria-label="Table of contents" aria-controls="toc-popup">')
    # Chirpy adds lazy loading to content images, including a post's primary image.
    html = html.sub(%r{<article[^>]*data-toc="[^"]*"[^>]*>\s*<header>.*?</header>}m) do |header|
      header.sub(/<img\b[^>]*\bloading="lazy"[^>]*>/) do |img|
        img.sub(' loading="lazy"', ' fetchpriority="high"')
      end
    end
    html = html.gsub(PRIORITY_IMAGE) { |img| img.sub(' loading="lazy"', '') }
    html.gsub(HEADER_FIGURE, '<figure class="mt-3 mb-3 post-header-figure">\1</figure>')
  end
end

Jekyll::Hooks.register %i[pages documents], :post_render, priority: :low do |item|
  next unless item.output_ext == '.html' && item.output

  item.output = HtmlValidity.repair(item.output)
end
