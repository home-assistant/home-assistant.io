# frozen_string_literal: true

require "date"

# Site-wide banner, turned on from a blog post.
#
# Add `sitewide_banner` to a post's front matter to show a banner at the top
# of every page, linking to that post:
#
#   sitewide_banner:
#     type: security
#     title: Critical security update
#     message: Update to Home Assistant 2026.12.2 or later.
#     until: 2027-01-15
#
# - `type`: the banner's style. Only `security` is supported for now.
# - `title`: the bold start of the banner text. Defaults to the post title.
# - `message`: optional. Shown after the title.
# - `until`: optional. The last day the banner is shown, in UTC. Without it,
#   the banner stays until the field is removed from the post.
#
# `sitewide_banner: security` on its own also works, with the post title as
# the banner text.
#
# If several posts have a banner, only the newest one is shown. The banner is
# set when the site is built, so a change goes live with the next deploy. A
# banner with `until` is left out of builds after that day, and visitors'
# browsers also hide it from midnight UTC after that day, so it disappears
# on time even if the site isn't deployed again.
module Jekyll
  module SitewideBanner
    TYPES = %w[security].freeze

    def self.find(site)
      today = Date.today
      candidates = site.posts.docs.filter_map do |post|
        banner = post.data["sitewide_banner"]
        next unless banner

        banner = { "type" => banner } if banner.is_a?(String)
        unless banner.is_a?(Hash) && TYPES.include?(banner["type"])
          raise ArgumentError,
                "#{post.relative_path}: sitewide_banner needs a type, one of: #{TYPES.join(', ')}"
        end

        last_day = banner["until"]
        next if last_day && Date.parse(last_day.to_s) < today

        [post, banner]
      end

      # The newest post by its own date, whatever its place in the blog list.
      post, banner = candidates.max_by { |candidate, _| candidate.date }
      return unless post

      {
        "type" => banner["type"],
        "url" => post.url,
        "title" => (banner["title"] || post.data["title"]).to_s,
        "message" => banner["message"].to_s,
        "until" => banner["until"] ? Date.parse(banner["until"].to_s).iso8601 : "",
      }
    end
  end

  Hooks.register :site, :post_read, priority: :low do |site|
    site.config["sitewide_banner"] = SitewideBanner.find(site)
  end
end
