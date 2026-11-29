/* ============================================================
   JOMLAUNCH — Style switcher
   Applies the selected stylesheet and remembers it between pages.
   ============================================================ */

(function () {
    'use strict';

    var STORAGE_KEY = 'jomlaunch-style';
    var DEFAULT_STYLE = 'style.css';
    var VALID_STYLE = /^[\w.-]+\.css$/i;

    var stylesheet = document.querySelector('link[rel="stylesheet"]');

    function readSavedStyle() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (error) {
            return null;
        }
    }

    function saveStyle(file) {
        try {
            localStorage.setItem(STORAGE_KEY, file);
        } catch (error) {
            /* Storage unavailable: the choice still applies to this page. */
        }
    }

    function applyStyle(file) {
        if (stylesheet && file && stylesheet.getAttribute('href') !== file) {
            stylesheet.setAttribute('href', file);
        }
    }

    /* Apply the saved style as early as possible so the page does not
       flash the default theme before the script catches up. */
    var savedStyle = readSavedStyle();
    if (savedStyle && VALID_STYLE.test(savedStyle)) {
        applyStyle(savedStyle);
    }

    document.addEventListener('DOMContentLoaded', function () {
        var select = document.getElementById('theme-select');
        if (!select) return;

        var available = Array.prototype.map.call(select.options, function (option) {
            return option.value;
        });

        /* Ignore saved values that no longer match an available stylesheet. */
        var current = available.indexOf(savedStyle) !== -1 ? savedStyle : DEFAULT_STYLE;

        select.value = current;
        applyStyle(current);

        select.addEventListener('change', function () {
            applyStyle(select.value);
            saveStyle(select.value);
        });
    });
})();
