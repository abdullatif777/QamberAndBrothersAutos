// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

(() => {
	const appShell = document.querySelector('.app-shell');
	const sidebarToggle = document.getElementById('sidebarToggle');
	const sidebarToggleIcon = document.getElementById('sidebarToggleIcon');

	if (!appShell || !sidebarToggle) {
		return;
	}

	const storageKey = 'autoInventory.sidebarCollapsed';
	const mobileQuery = window.matchMedia('(max-width: 768px)');

	const syncButtonState = () => {
		const isCollapsed = appShell.classList.contains('sidebar-collapsed');
		sidebarToggle.setAttribute('aria-expanded', (!isCollapsed).toString());
		sidebarToggle.setAttribute('aria-label', isCollapsed ? 'Expand navigation' : 'Collapse navigation');
		sidebarToggle.setAttribute('title', isCollapsed ? 'Expand navigation' : 'Collapse navigation');

		if (sidebarToggleIcon) {
			sidebarToggleIcon.className = isCollapsed
				? 'bi bi-layout-sidebar'
				: 'bi bi-layout-sidebar-inset';
		}
	};

	const applySavedState = () => {
		const shouldCollapse = localStorage.getItem(storageKey) === 'true';

		if (shouldCollapse && !mobileQuery.matches) {
			appShell.classList.add('sidebar-collapsed');
		} else {
			appShell.classList.remove('sidebar-collapsed');
		}

		syncButtonState();
	};

	sidebarToggle.addEventListener('click', () => {
		appShell.classList.toggle('sidebar-collapsed');
		const isCollapsed = appShell.classList.contains('sidebar-collapsed');
		localStorage.setItem(storageKey, isCollapsed.toString());
		syncButtonState();
	});

	mobileQuery.addEventListener('change', applySavedState);
	applySavedState();
})();

(() => {
	const catalogMenu = document.getElementById('catalogMenu');
	const catalogToggle = document.querySelector('.side-catalog-toggle');

	if (!catalogMenu || !catalogToggle) {
		return;
	}

	const storageKey = 'autoInventory.catalogExpanded';
	const defaultExpanded = catalogToggle.getAttribute('data-default-expanded') === 'true';
	const submenuLinks = catalogMenu.querySelectorAll('.side-sublink');

	const applyExpandedState = (isExpanded) => {
		catalogToggle.setAttribute('aria-expanded', isExpanded.toString());

		if (window.bootstrap?.Collapse) {
			const collapse = bootstrap.Collapse.getOrCreateInstance(catalogMenu, { toggle: false });
			if (isExpanded) {
				collapse.show();
			} else {
				collapse.hide();
			}
			return;
		}

		catalogMenu.classList.toggle('show', isExpanded);
	};

	const savedExpandedState = localStorage.getItem(storageKey);
	const isInitiallyExpanded = savedExpandedState === null ? defaultExpanded : savedExpandedState === 'true';
	applyExpandedState(isInitiallyExpanded);

	catalogMenu.addEventListener('shown.bs.collapse', () => {
		localStorage.setItem(storageKey, 'true');
		catalogToggle.setAttribute('aria-expanded', 'true');
	});

	catalogMenu.addEventListener('hidden.bs.collapse', () => {
		localStorage.setItem(storageKey, 'false');
		catalogToggle.setAttribute('aria-expanded', 'false');
	});

	for (const link of submenuLinks) {
		link.addEventListener('click', () => {
			localStorage.setItem(storageKey, 'false');
		});
	}
})();

(() => {
	const cnicInputs = document.querySelectorAll('[data-cnic-input="true"]');

	if (!cnicInputs.length) {
		return;
	}

	const formatCnic = (value) => {
		const digits = value.replace(/\D/g, '').slice(0, 13);

		if (digits.length <= 5) {
			return digits;
		}

		if (digits.length <= 12) {
			return `${digits.slice(0, 5)}-${digits.slice(5)}`;
		}

		return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`;
	};

	for (const input of cnicInputs) {
		input.addEventListener('input', () => {
			input.value = formatCnic(input.value);
		});

		input.addEventListener('blur', () => {
			input.value = formatCnic(input.value);
		});

		input.value = formatCnic(input.value);
	}
})();
