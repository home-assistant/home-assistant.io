---
type: view
title: Panel view
sidebar_label: Panel
description: "The panel view shows a single card in the full width of the screen."
related:
  - docs: /dashboards/masonry/
    title: Masonry view
  - docs: /dashboards/sidebar/
    title: Sidebar view
---

The panel view must have exactly one card. This card is rendered full-width.

{% include dashboard/demo.html demo="view_panel" caption="A panel view with a horizontal stack card." %}

This view doesn't have support for badges.

This view is good when using cards like [map](/dashboards/map/), [horizontal stack](/dashboards/horizontal-stack/), [vertical stack](/dashboards/vertical-stack/), [picture elements](/dashboards/picture-elements/), or [picture glance](/dashboards/picture-glance/).

{% configuration %}
type:
  required: true
  description: "`panel`"
  type: string
{% endconfiguration %}
