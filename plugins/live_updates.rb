# frozen_string_literal: true

require "cgi"
require "jekyll-paginate"
require "time"

# Live blog posts: a post that is updated as an event develops, such as a
# security incident.
#
# Set `live: true` in the post's front matter and wrap each update in a
# `live_update` block with its time in UTC and an optional title:
#
#   {% live_update 2026-12-11T14:30:00Z title="Fix released" %}
#   Any Markdown that works in a post works here.
#   {% endlive_update %}
#
# Updates can be written in any order. The site shows them as a timeline,
# newest first, below the rest of the post. The newest update sets the
# post's "Updated" date and moves it up the blog list. The post's own date
# never changes, so its URL and its place in the archives stay the same.
#
# Set `status: resolved` when the event is over.
module Jekyll
  module LiveUpdates
    BLOCK = /\{%-?\s*live_update\s+(\S+)(.*?)-?%\}(.*?)\{%-?\s*endlive_update\s*-?%\}/m

    def self.live?(doc)
      doc.data["live"] == true
    end

    # Every update block in the post, as [time, full block text, title].
    def self.blocks(content)
      content.to_enum(:scan, BLOCK).map do
        match = Regexp.last_match
        title = match[2][/title="([^"]*)"/, 1]
        [Time.iso8601(match[1]).utc, match[0], title]
      end
    end

    def self.anchor(time)
      "update-#{time.strftime('%Y%m%d-%H%M%S')}"
    end

    def self.format(time)
      time.strftime("%B %-d, %Y, %H:%M UTC")
    end

    # The note above the updates. On one unindented line, so the post's
    # Markdown keeps it as HTML.
    def self.notice(doc)
      if doc.data["status"] == "resolved"
        %(<div class="live-notice live-notice-resolved">{% icon "mdi:check-circle-outline" %}<p>This event is resolved. The last update was on #{doc.data["updated_formatted"]}. The updates below are kept for reference.</p></div>)
      else
        %(<div class="live-notice">{% icon "mdi:information-outline" %}<p>This post will be updated as this event is ongoing. The newest update is at the top.</p></div>)
      end
    end

    class Block < Liquid::Block
      SYNTAX = /\A\s*(\S+)(?:\s+title="([^"]*)")?\s*\z/

      def initialize(tag_name, args, tokens)
        super
        match = SYNTAX.match(args)
        raise SyntaxError, <<~MSG unless match
          Syntax error in tag 'live_update' while parsing the following options:

          #{args}

          Valid syntax:
            {% live_update 2026-12-11T14:30:00Z [title="Short title"] %}
        MSG

        begin
          @time = Time.iso8601(match[1]).utc
        rescue ArgumentError
          raise SyntaxError, "Invalid time in tag 'live_update': #{match[1]}. Use UTC, for example 2026-12-11T14:30:00Z."
        end
        @title = match[2]
      end

      def render(context)
        body = super(context).strip
        anchor = LiveUpdates.anchor(@time)
        title = @title.to_s.empty? ? "" : "<h3 class=\"live-update-title\">#{CGI.escapeHTML(@title)}</h3>"

        # The blank lines around the body let the post's Markdown convert it,
        # while the unindented HTML lines around it are kept as they are.
        <<~MARKUP

          <div class="live-update" id="#{anchor}">
          <div class="live-update-when"><time datetime="#{@time.iso8601}">#{LiveUpdates.format(@time)}</time><a class="live-update-link" href="##{anchor}" aria-label="Link to this update">Link</a></div>
          <div class="live-update-card">#{title}

          #{body}

          </div>
          </div>

        MARKUP
      end
    end
  end
end

Liquid::Template.register_tag("live_update", Jekyll::LiveUpdates::Block)

# Read the newest update of each live post and set its "Updated" date.
Jekyll::Hooks.register :site, :post_read do |site|
  site.posts.docs.each do |doc|
    next unless Jekyll::LiveUpdates.live?(doc)

    blocks = Jekyll::LiveUpdates.blocks(doc.content)
    next if blocks.empty?

    duplicate = blocks.map(&:first).tally.find { |_, count| count > 1 }
    if duplicate
      raise ArgumentError,
            "#{doc.relative_path}: two live updates have the same time, #{duplicate.first.iso8601}. Give each update its own time."
    end

    latest, _, title = blocks.max_by(&:first)
    doc.data["updated"] = latest
    doc.data["updated_formatted"] = Jekyll::LiveUpdates.format(latest)
    doc.data["live_latest_anchor"] = Jekyll::LiveUpdates.anchor(latest)
    doc.data["live_latest_title"] = title
  end
end

# In the blog list only, place a live post by its newest update rather than
# its own date. Everywhere else, such as the archives and the feed, posts
# keep their order by date. Same as jekyll-paginate's own paginate method,
# with the posts sorted first.
module Jekyll
  module LiveUpdates
    module BlogListOrder
      def paginate(site, page)
        all_posts = site.site_payload["site"]["posts"].reject { |post| post["hidden"] }
        all_posts = all_posts.each_with_index.sort_by do |post, index|
          time = post.data["updated"] if LiveUpdates.live?(post)
          time = post.date if time.nil? || time < post.date
          [-time.to_f, index]
        end.map(&:first)

        pages = Paginate::Pager.calculate_pages(all_posts, site.config["paginate"].to_i)
        (1..pages).each do |num_page|
          pager = Paginate::Pager.new(site, num_page, all_posts, pages)
          if num_page > 1
            newpage = Page.new(site, site.source, page.dir, page.name)
            newpage.pager = pager
            newpage.dir = Paginate::Pager.paginate_path(site, num_page)
            site.pages << newpage
          else
            page.pager = pager
          end
        end
      end
    end
  end
end

Jekyll::Paginate::Pagination.prepend(Jekyll::LiveUpdates::BlogListOrder)

# Move the update blocks out of the text, newest first, into a timeline at
# the end of the post.
Jekyll::Hooks.register :posts, :pre_render do |doc|
  next unless Jekyll::LiveUpdates.live?(doc)

  blocks = Jekyll::LiveUpdates.blocks(doc.content)
  next if blocks.empty?

  summary = doc.content.gsub(Jekyll::LiveUpdates::BLOCK, "").rstrip
  timeline = blocks.sort_by { |time, _, _| -time.to_i }.map { |_, text, _| text }.join("\n")

  doc.content = <<~CONTENT
    #{summary}

    <h2 class="live-timeline-title" id="updates">Updates</h2>

    #{Jekyll::LiveUpdates.notice(doc)}

    <div class="live-timeline">
    #{timeline}
    </div>
  CONTENT
end
