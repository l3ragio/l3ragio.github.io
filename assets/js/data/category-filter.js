/**
 * Home category filter.
 *
 * Capsules in #category-filter toggle which categories are active.
 * A card in #post-list is hidden iff none of its data-categories
 * intersect the active set. State persists in localStorage so the
 * user's filter survives page navigation and reload.
 *
 * Default: every category is active.
 *
 * The visible feed reports its result count and empty state.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'dragetti_filter_inactive';

  function readInactive() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      var arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function writeInactive(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (e) { /* swallow */ }
  }

  function applyFilter(inactive, announce) {
    var visibleCount = 0;
    document.querySelectorAll('#post-list, #post-list-curated').forEach(function (list) {
      list.querySelectorAll('.card-wrapper').forEach(function (card) {
        var raw = (card.getAttribute('data-categories') || '').trim();
        var categories = raw ? raw.split(/\s+/) : [];
        var match = !categories.length || categories.some(function (category) {
          return !inactive.has(category);
        });
        card.classList.toggle('is-filtered-out', !match);
        if (match && !list.hidden) visibleCount++;
      });
    });

    document.getElementById('filter-empty').hidden = visibleCount > 0;
    if (announce) {
      document.getElementById('filter-status').textContent =
        visibleCount === 1 ? '1 post shown' : visibleCount + ' posts shown';
    }
  }

  function syncCapsulesUI(inactive) {
    var capsules = document.querySelectorAll('#category-filter .filter-capsule');
    capsules.forEach(function (cap) {
      var slug = cap.getAttribute('data-category');
      var active = !inactive.has(slug);
      cap.classList.toggle('is-active', active);
      cap.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function bindCapsules(inactive) {
    var capsules = document.querySelectorAll('#category-filter .filter-capsule');
    capsules.forEach(function (cap) {
      cap.addEventListener('click', function () {
        var slug = cap.getAttribute('data-category');
        if (inactive.has(slug)) {
          inactive.delete(slug);
        } else {
          inactive.add(slug);
        }
        writeInactive(inactive);
        syncCapsulesUI(inactive);
        applyFilter(inactive, true);
      });
    });

    var reset = document.getElementById('filter-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        inactive.clear();
        writeInactive(inactive);
        syncCapsulesUI(inactive);
        applyFilter(inactive, true);
      });
    }
  }

  function run() {
    var control = document.getElementById('category-filter');
    if (!control) return;
    var inactive = readInactive();
    syncCapsulesUI(inactive);
    applyFilter(inactive);
    bindCapsules(inactive);
    var sort = document.getElementById('sort-toggle');
    if (sort) {
      sort.addEventListener('post-sort-change', function () { applyFilter(inactive, true); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
