---
title: "All entity and system integrations"
description: "Search the list of all entity integrations, system integrations, and additional integration pages that are not in the list of integrations, and find the documentation of each one."
feedback: false
related:
  - docs: /docs/configuration/entity-and-system-integrations/
    title: Entity and system integrations
  - docs: /integrations/
    title: Integrations
---

Entity integrations, system integrations, and additional integration pages are not part of the [list of integrations](/integrations/). To learn what they are, refer to [Entity and system integrations](/docs/configuration/entity-and-system-integrations/).

Search the following list to find the documentation of an entity integration, a system integration, or an additional integration page.

{%- assign entity_integrations = site.integrations | where: "ha_integration_type", "entity" | sort: "title" -%}
{%- assign additional_pages = site.integrations | where_exp: "item", "item.slug contains '.'" | sort: "title" -%}
{%- assign system_integrations = site.integrations | where: "ha_integration_type", "system" | sort: "title" -%}

<div class="component-search">
  <form onsubmit="event.preventDefault(); return false">
    <input type="text" name="search" id="search" class="search text-input"
      aria-label="Search entity integrations, system integrations, and additional integration pages"
      placeholder="Search entity integrations, system integrations, and additional pages..." />
  </form>
</div>

<div id="tf-container">
  <div class="tf-category">
    <h2 id="entity-integrations">Entity integrations</h2>
    <ul class="tf-list">
      {%- for integration in entity_integrations %}
      {%- assign page_text = integration.content | strip -%}
      {%- if page_text == "" %}{% continue %}{% endif %}
      <li class="tf-item" data-title="{{ integration.title | downcase }} {{ integration.ha_domain }}" data-desc="{{ integration.description | downcase }}">
        <a href="{{ integration.url }}"><span class="tf-title">{{ integration.title }}</span></a>
        <span class="tf-desc">{{ integration.description }}</span>
      </li>
      {%- endfor %}
    </ul>
  </div>
  <div class="tf-category">
    <h2 id="system-integrations">System integrations</h2>
    <ul class="tf-list">
      {%- for integration in system_integrations %}
      {%- assign page_text = integration.content | strip -%}
      {%- if page_text == "" %}{% continue %}{% endif %}
      <li class="tf-item" data-title="{{ integration.title | downcase }} {{ integration.ha_domain }}" data-desc="{{ integration.description | downcase }}">
        <a href="{{ integration.url }}"><span class="tf-title">{{ integration.title }}</span></a>
        <span class="tf-desc">{{ integration.description }}</span>
      </li>
      {%- endfor %}
    </ul>
  </div>
  <div class="tf-category">
    <h2 id="additional-integration-pages">Additional integration pages</h2>
    <ul class="tf-list">
      {%- for integration in additional_pages %}
      {%- assign page_text = integration.content | strip -%}
      {%- if page_text == "" %}{% continue %}{% endif %}
      <li class="tf-item" data-title="{{ integration.title | downcase }} {{ integration.ha_domain }}" data-desc="{{ integration.description | downcase }}">
        <a href="{{ integration.url }}"><span class="tf-title">{{ integration.title }}</span></a>
        <span class="tf-desc">{{ integration.description }}</span>
      </li>
      {%- endfor %}
    </ul>
  </div>
  <div class="tf-no-results" style="display:none">
    <div class="alert alert-note"><p class="alert-content">No integrations match your search.</p></div>
  </div>
</div>

<script>
(function () {
  var searchEl = document.getElementById('search');
  var categories = document.querySelectorAll('.tf-category');
  var noResults = document.querySelector('.tf-no-results');

  function applyFilter() {
    var search = searchEl.value.toLowerCase().trim();
    var visibleCount = 0;

    categories.forEach(function (cat) {
      var catVisible = false;

      cat.querySelectorAll('.tf-item').forEach(function (row) {
        var title = row.getAttribute('data-title');
        var desc = row.getAttribute('data-desc');

        if (!search || title.indexOf(search) !== -1 || desc.indexOf(search) !== -1) {
          row.classList.remove('hidden');
          catVisible = true;
          visibleCount++;
        } else {
          row.classList.add('hidden');
        }
      });

      cat.classList.toggle('hidden', !catVisible);
    });

    noResults.style.display = visibleCount === 0 ? '' : 'none';
  }

  var initialSearch = new URLSearchParams(location.search).get('search');
  if (initialSearch) {
    searchEl.value = initialSearch;
    applyFilter();
  }

  var debounceTimer;
  searchEl.addEventListener('input', function () {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilter, 200);
  });
})();
</script>
