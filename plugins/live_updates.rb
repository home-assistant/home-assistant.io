# frozen_string_literal: true

require "cgi"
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
# post's "Updated" date and its place in the blog list. The post keeps its
# original date, so its URL never changes.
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
      "update-#{time.strftime('%Y%m%d-%H%M')}"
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

# Read the newest update of each live post, set its "Updated" date, and
# move it to its place in the blog list.
Jekyll::Hooks.register :site, :post_read do |site|
  site.posts.docs.each do |doc|
    next unless Jekyll::LiveUpdates.live?(doc)

    blocks = Jekyll::LiveUpdates.blocks(doc.content)
    next if blocks.empty?

    latest, _, title = blocks.max_by(&:first)

    # Jekyll lists posts by their date, so a live post takes the date of its
    # newest update. Its URL is worked out first, from the original date, so
    # it never changes, and the original date is kept for display.
    doc.url
    doc.data["live_published"] = doc.date
    doc.data["date"] = latest if latest > doc.date

    doc.data["updated"] = latest
    doc.data["updated_formatted"] = Jekyll::LiveUpdates.format(latest)
    doc.data["live_latest_anchor"] = Jekyll::LiveUpdates.anchor(latest)
    doc.data["live_latest_title"] = title
  end

  site.posts.docs.sort!
end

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
