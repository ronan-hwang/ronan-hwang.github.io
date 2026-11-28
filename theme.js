// Theme: runs in <head> so the page never flashes the wrong colors.
(function () {
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    root.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
    root.classList.add('js');
})();

document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;

    // Theme toggle
    var toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        });
    }

    // Highlight the current section in the header
    var path = window.location.pathname;
    document.querySelectorAll('.site-nav a').forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === '/projects/' && path.indexOf('/projects') === 0) {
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
