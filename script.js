(function () {
	function closest(el, sel) {
		while (el && el !== document) {
			if (el.matches && el.matches(sel)) return el;
			el = el.parentNode;
		}
		return null;
	}

	function setText(el, text) {
		if (!el) return;
		el.textContent = text;
	}

	function setPill(el, text, variant) {
		if (!el) return;
		el.textContent = text;
		el.className = "pill " + variant;
	}

	function normalize(s) {
		return (s || "").toString().toLowerCase().trim();
	}

	function setupDropdowns() {
		document.addEventListener("click", function (e) {
			var btn = closest(e.target, "[data-dropdown-btn]");
			var anyDropdown = closest(e.target, "[data-dropdown]");

			document
				.querySelectorAll("[data-dropdown].is-open")
				.forEach(function (dd) {
					if (dd !== anyDropdown) dd.classList.remove("is-open");
				});

			if (btn) {
				var dd = closest(btn, "[data-dropdown]");
				if (!dd) return;
				dd.classList.toggle("is-open");
				e.preventDefault();
				return;
			}

			if (!anyDropdown) {
				document
					.querySelectorAll("[data-dropdown].is-open")
					.forEach(function (dd) {
						dd.classList.remove("is-open");
					});
			}
		});

		document.querySelectorAll("[data-dropdown]").forEach(function (dd) {
			var menu = dd.querySelector("[data-dropdown-menu]");
			var btn = dd.querySelector("[data-dropdown-btn]");
			if (!menu || !btn) return;

			menu.querySelectorAll("button").forEach(function (item) {
				item.addEventListener("click", function () {
					var label = item.textContent.trim();
					var span = btn.querySelector("span");
					if (span) span.textContent = label;
					dd.classList.remove("is-open");
				});
			});
		});
	}

	function setupCallLogs() {
		var list = document.querySelector("[data-call-list]");
		var detail = document.querySelector("[data-call-detail]");
		if (!list || !detail) return;

		var elPhone = detail.querySelector("[data-call-phone]");
		var elDate = detail.querySelector("[data-call-date]");
		var elDuration = detail.querySelector("[data-call-duration]");
		var elIssue = detail.querySelector("[data-call-issue]");
		var elOutcome = detail.querySelector("[data-call-outcome]");
		var elType = detail.querySelector("[data-call-type]");

		function pillVariant(typeText) {
			var t = normalize(typeText);
			if (t.indexOf("ai") >= 0) return "pill-green";
			if (t.indexOf("warm") >= 0) return "pill-amber";
			if (t.indexOf("drop") >= 0) return "pill-red";
			if (t.indexOf("appoint") >= 0) return "pill-slate";
			return "pill-muted";
		}

		function selectItem(btn) {
			if (!btn) return;
			list.querySelectorAll("[data-call-item]").forEach(function (it) {
				it.classList.remove("is-selected");
			});
			btn.classList.add("is-selected");

			var phone = btn.getAttribute("data-phone") || "";
			var date = btn.getAttribute("data-date") || "";
			var duration = btn.getAttribute("data-duration") || "";
			var issue = btn.getAttribute("data-issue") || "";
			var type = btn.getAttribute("data-type") || "";
			var outcome = btn.getAttribute("data-outcome") || "";

			setText(elPhone, phone);
			setText(elDate, date);
			setText(elDuration, duration);
			setText(elIssue, issue);
			setText(elOutcome, outcome);
			setPill(elType, type, pillVariant(type));
		}

		list.addEventListener("click", function (e) {
			var item = closest(e.target, "[data-call-item]");
			if (!item) return;
			selectItem(item);
		});

		var search = document.querySelector("[data-call-search]");
		var activeType = "all";
		var activeIssue = "all";

		function applyFilters() {
			var q = normalize(search ? search.value : "");
			list.querySelectorAll("[data-call-item]").forEach(function (it) {
				var phone = normalize(it.getAttribute("data-phone"));
				var issue = normalize(it.getAttribute("data-issue"));
				var type = normalize(it.getAttribute("data-type"));

				var matchesQuery =
					!q ||
					phone.indexOf(q) >= 0 ||
					issue.indexOf(q) >= 0 ||
					type.indexOf(q) >= 0;
				var matchesType =
					activeType === "all" || type.indexOf(activeType) >= 0;
				var matchesIssue =
					activeIssue === "all" || issue.indexOf(activeIssue) >= 0;

				it.style.display =
					matchesQuery && matchesType && matchesIssue ? "" : "none";
			});
		}

		if (search) {
			search.addEventListener("input", applyFilters);
		}

		document.querySelectorAll("[data-filter-type]").forEach(function (btn) {
			btn.addEventListener("click", function () {
				activeType = normalize(btn.getAttribute("data-filter-type"));
				applyFilters();
			});
		});

		document
			.querySelectorAll("[data-filter-issue]")
			.forEach(function (btn) {
				btn.addEventListener("click", function () {
					activeIssue = normalize(
						btn.getAttribute("data-filter-issue"),
					);
					applyFilters();
				});
			});

		var preselected =
			list.querySelector("[data-call-item].is-selected") ||
			list.querySelector("[data-call-item]");
		selectItem(preselected);
	}

	function setupAppointments() {
		var copyBtn = document.querySelector("[data-copy-btn]");
		var linkInput = document.querySelector("[data-booking-link]");
		if (copyBtn && linkInput) {
			copyBtn.addEventListener("click", function () {
				var text = linkInput.value || "";

				function fallback() {
					linkInput.focus();
					linkInput.select();
					try {
						document.execCommand("copy");
					} catch (e) {}
				}

				if (navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(text).catch(fallback);
				} else {
					fallback();
				}
			});
		}

		var pager = document.querySelector("[data-pager]");
		if (!pager) return;

		pager.addEventListener("click", function (e) {
			var btn = closest(e.target, "[data-page]");
			if (!btn) return;

			var page = btn.getAttribute("data-page");
			if (!page) return;
			if (page === "prev" || page === "next") return;

			pager.querySelectorAll(".pager-num").forEach(function (b) {
				b.classList.remove("is-active");
			});
			btn.classList.add("is-active");
		});
	}

	function setupSettings() {
		var settings = document.querySelector(".settings");
		if (!settings) return;

		var tabs = settings.querySelectorAll("[data-tab]");
		var panels = settings.querySelectorAll("[data-panel]");

		function activateTab(name) {
			tabs.forEach(function (t) {
				var isOn = t.getAttribute("data-tab") === name;
				t.classList.toggle("is-active", isOn);
				t.setAttribute("aria-selected", isOn ? "true" : "false");
			});
			panels.forEach(function (p) {
				p.classList.toggle(
					"is-active",
					p.getAttribute("data-panel") === name,
				);
			});
		}

		tabs.forEach(function (t) {
			t.addEventListener("click", function () {
				activateTab(t.getAttribute("data-tab"));
			});
		});

		var view = settings.querySelector("[data-profile-view]");
		var edit = settings.querySelector("[data-profile-edit]");
		var editBtn = settings.querySelector("[data-edit-profile]");
		var saveBtn = settings.querySelector("[data-save-profile]");

		function showEdit(on) {
			if (!view || !edit) return;
			view.classList.toggle("is-hidden", on);
			edit.classList.toggle("is-active", on);
		}

		if (editBtn) {
			editBtn.addEventListener("click", function () {
				showEdit(true);
			});
		}

		if (saveBtn) {
			saveBtn.addEventListener("click", function () {
				showEdit(false);
			});
		}
	}

	function setupActiveNav() {
		var path = (location.pathname || "").split("/").pop();
		if (!path) return;

		document.querySelectorAll(".nav-item").forEach(function (a) {
			a.classList.remove("is-active");
			var href = (a.getAttribute("href") || "").split("/").pop();
			if (href === path) a.classList.add("is-active");
		});
	}

	document.addEventListener("DOMContentLoaded", function () {
		setupDropdowns();
		setupActiveNav();
		setupCallLogs();
		setupAppointments();
		setupSettings();
	});
})();
