// Theme: runs in <head> so every page opens in the theme the visitor picked.
// The choice is saved in localStorage, with sessionStorage and window.name as
// fallbacks for browsers or embeds where storage is blocked.
var siteTheme = (function () {
    var KEY = 'theme';

    function read() {
        try { var v = localStorage.getItem(KEY); if (v) return v; } catch (e) {}
        try { var s = sessionStorage.getItem(KEY); if (s) return s; } catch (e) {}
        var m = /(?:^|;)rh-theme=(light|dark)(?:;|$)/.exec(window.name || '');
        return m ? m[1] : null;
    }

    function save(value) {
        try { localStorage.setItem(KEY, value); } catch (e) {}
        try { sessionStorage.setItem(KEY, value); } catch (e) {}
        try {
            var rest = (window.name || '').replace(/(?:^|;)rh-theme=(light|dark)/, '').replace(/^;/, '');
            window.name = 'rh-theme=' + value + (rest ? ';' + rest : '');
        } catch (e) {}
    }

    function apply(value) {
        document.documentElement.setAttribute('data-site-theme', value === 'light' ? 'light' : 'dark');
    }

    apply(read() === 'light' ? 'light' : 'dark');
    document.documentElement.classList.add('js');

    return { apply: apply, save: save, read: read };
})();

// Re-apply when a page is restored from the back/forward cache
window.addEventListener('pageshow', function () {
    siteTheme.apply(siteTheme.read() === 'light' ? 'light' : 'dark');
});

document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;

    // Theme toggle
    var toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.addEventListener('click', function () {
            var next = root.getAttribute('data-site-theme') === 'light' ? 'dark' : 'light';
            siteTheme.apply(next);
            siteTheme.save(next);
        });
    }

    // Highlight the current section in the header
    var path = window.location.pathname;
    document.querySelectorAll('.site-nav a').forEach(function (link) {
        if (link.getAttribute('href') === '/projects/' && path.indexOf('/projects') === 0) {
            link.setAttribute('aria-current', 'page');
        }
    });

    // Reveal cards as they scroll into view (once)
    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        items.forEach(function (el) { io.observe(el); });
    } else {
        items.forEach(function (el) { el.classList.add('in-view'); });
    }

    // Footer year
    var year = document.getElementById('year');
    if (year) { year.textContent = new Date().getFullYear(); }
});
