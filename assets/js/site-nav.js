/*
	Shared navigation: the top bar on every page, and the previous/next links
	at the bottom of each project page. To add, remove or reorder a project,
	edit this list (the cards on index.html are separate).
*/
(function() {

	var PROJECTS = [
		{ title: 'Mandarin Tools', page: 'mandarin-tools.html' },
		{ title: 'Mosaic Maker', page: 'mosaic-maker.html' },
		{ title: 'Blank of the Day', page: 'botd.html' },
		{ title: 'Obvius Acquisuite', page: 'obvius.html' },
		{ title: 'Three Muses Glass', page: 'threemusesglass.html' }
	];
	var GITHUB_URL = 'https://github.com/wantsomechocolate';

	// The site's root, worked out from this script's own address.
	var root = new URL('../../', document.currentScript.src).href;

	// GitHub Pages serves both /botd and /botd.html, so compare without the extension.
	function pageName(path) {
		return path.split('/').pop().replace(/\.html$/, '') || 'index';
	}
	var current = pageName(location.pathname);

	function link(page, text) {
		var here = pageName(page) === current ? ' aria-current="page"' : '';
		return '<a href="' + root + page + '"' + here + '>' + text + '</a>';
	}

	// Top bar.
	var header = document.createElement('header');
	header.className = 'site-nav';
	header.innerHTML =
		'<a class="site-nav-brand" href="' + root + 'index.html">James McGlynn</a>' +
		'<button type="button" class="site-nav-toggle" aria-expanded="false" aria-controls="site-nav-links" aria-label="Menu">' +
			'<i class="fas fa-bars" aria-hidden="true"></i></button>' +
		'<nav id="site-nav-links" aria-label="Main">' +
			'<div class="site-nav-projects">' +
				'<button type="button" class="site-nav-projects-toggle" aria-expanded="false" aria-controls="site-nav-projects">' +
					'Projects <i class="fas fa-chevron-down" aria-hidden="true"></i></button>' +
				'<ul id="site-nav-projects">' +
					PROJECTS.map(function(p) { return '<li>' + link(p.page, p.title) + '</li>'; }).join('') +
				'</ul>' +
			'</div>' +
			link('about-me.html', 'About') +
			'<a href="' + GITHUB_URL + '" target="_blank" rel="noopener">GitHub</a>' +
		'</nav>';
	document.body.insertBefore(header, document.body.firstChild);

	var menuToggle = header.querySelector('.site-nav-toggle');
	var projectsToggle = header.querySelector('.site-nav-projects-toggle');

	function setOpen(button, open) {
		button.setAttribute('aria-expanded', String(open));
	}
	function isOpen(button) {
		return button.getAttribute('aria-expanded') === 'true';
	}
	[menuToggle, projectsToggle].forEach(function(button) {
		button.addEventListener('click', function() { setOpen(button, !isOpen(button)); });
	});

	document.addEventListener('click', function(e) {
		if (!header.contains(e.target)) {
			setOpen(menuToggle, false);
			setOpen(projectsToggle, false);
		}
	});
	document.addEventListener('keydown', function(e) {
		if (e.key !== 'Escape') return;
		var button = isOpen(projectsToggle) ? projectsToggle : isOpen(menuToggle) ? menuToggle : null;
		if (!button) return;
		setOpen(projectsToggle, false);
		setOpen(menuToggle, false);
		// On a phone the Projects button is hidden, so focus the menu button instead.
		(button.offsetParent ? button : menuToggle).focus();
	});

	// Previous/next links, above the footer of each project page.
	document.addEventListener('DOMContentLoaded', function() {
		var i = PROJECTS.findIndex(function(p) { return pageName(p.page) === current; });
		var footer = document.getElementById('footer');
		if (i < 0 || !footer) return;

		var prev = PROJECTS[i - 1], next = PROJECTS[i + 1];
		var pager = document.createElement('nav');
		pager.className = 'project-pager';
		pager.setAttribute('aria-label', 'More projects');
		pager.innerHTML =
			(prev ? '<a href="' + root + prev.page + '"><small>&larr; Previous</small>' + prev.title + '</a>' : '') +
			(next ? '<a class="next" href="' + root + next.page + '"><small>Next &rarr;</small>' + next.title + '</a>' : '');
		footer.parentNode.insertBefore(pager, footer);
	});

})();
