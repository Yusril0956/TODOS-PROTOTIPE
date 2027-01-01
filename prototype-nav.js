/* Shared navigation for the TODOS multi-screen prototype. */
(() => {
  "use strict";
  if (window.__TODOS_ROUTER_READY__) return;
  window.__TODOS_ROUTER_READY__ = true;

  const script = document.currentScript;
  const root = new URL("./", script ? script.src : window.location.href);
  const routes = {
    home:"todos_home_monochrome.html",
    today:"todos_today.html",
    inbox:"todos_inbox.html",
    upcoming:"todos_upcoming.html",
    projects:"todos_projects.html",
    projectDetail:"todos_project_detail.html",
    calendar:"todos_calendar.html",
    more:"todos_more.html",
    quickAdd:"todos_quick_add_task.html",
    createTask:"todos_create_task_full_editor.html",
    taskDetail:"todos_task_detail.html",
    editTask:"todos_edit_task.html",
    focus:"todos_focus.html",
    focusComplete:"todos_focus_complete.html",
    focusHistory:"todos_focus_history.html",
    focusSettings:"todos_focus_settings.html",
    insights:"todos_insights.html",
    labels:"todos_labels_categories.html",
    labelDetail:"todos_category_label_detail.html",
    labelEdit:"todos_create_edit_label_category.html",
    search:"todos_search_initial.html",
    searchResults:"todos_search_live_results.html",
    searchFilters:"todos_search_filters.html",
    searchEmpty:"todos_search_no_results.html",
    notifications:"todos_notifications_center.html",
    notificationSettings:"todos_notifications.html",
    notificationsClear:"todos_notifications_clear_confirmation.html",
    notificationsEmpty:"todos_notifications_empty.html",
    settings:"todos_settings.html",
    profile:"todos_profile.html",
    appearance:"todos_appearance.html",
    productivitySettings:"todos_productivity_settings.html",
    dataPrivacy:"todos_data_privacy.html",
    about:"todos_about.html",
    welcome:"todos_onboarding_welcome.html",
    onboarding1:"todos_onboarding_slide_1_capture_organize.html",
    onboarding2:"todos_onboarding_slide_2_plan_focus.html",
    onboarding3:"todos_onboarding_slide_3_insights.html",
    onboardingPreferences:"todos_onboarding_preferences.html",
    onboardingNotifications:"todos_onboarding_notifications.html",
    onboardingComplete:"todos_onboarding_complete.html",
    emptyHomeToday:"todos_empty_states_home_today.html",
    emptyInboxUpcomingCalendar:"todos_empty_states_inbox_upcoming_calendar.html",
    emptyProjectsLabels:"todos_empty_states_projects_labels.html",
    emptyFocusInsights:"todos_empty_states_focus_insights.html",
    emptySearchNotifications:"todos_empty_states_search_notifications.html",
    errorRecovery:"todos_error_states_recovery.html",
    offlineRecovery:"todos_offline_destructive_recovery_states.html",
    loadingStates:"todos_loading_states_skeletons_progress.html",
    buttonFeedback:"todos_button_loading_success_feedback.html",
    dialogs:"todos_dialogs_confirmations_warnings.html",
    sheetDateTime:"todos_sheets_date_time_reminders.html",
    sheetInteraction:"todos_sheets_interaction_responsive_states.html",
    sheetPriorityLabels:"todos_sheets_priority_project_labels.html",
    sheetQuickActions:"todos_sheets_quick_actions_filter_sort.html"
  };

  const folder = decodeURIComponent(location.pathname).split("/").filter(Boolean).pop()?.replace(/\.html?$/i, "") || "";
  const url = key => routes[key] ? new URL(routes[key], root).href : null;
  const go = key => { const next = url(key); if (next) location.assign(next); };
  const textOf = el => (el && el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
  const iconOf = el => textOf(el && el.querySelector(".material-symbols-outlined"));
  const attach = (el, key) => {
    const next = url(key);
    if (!el || !next) return;
    el.dataset.prototypeRoute = key;
    if (el.tagName === "A") el.href = next;
    else el.addEventListener("click", e => { e.preventDefault(); go(key); });
  };


  const installSharedShell = () => {
    const style = document.createElement("style");
    style.id = "todos-shared-shell-styles";
    style.textContent = "\nhtml { scroll-padding-bottom: 112px; }\nheader.todos-shared-appbar {\n  position: sticky !important; top: 0 !important; z-index: 60 !important;\n  box-sizing: border-box !important; min-height: 64px !important; height: 64px !important;\n  padding: 0 20px !important; display: flex !important; align-items: center !important;\n  justify-content: space-between !important; gap: 12px !important;\n  background: rgba(9, 9, 9, .96) !important;\n  -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);\n}\nheader.todos-main-appbar .todos-appbar-leading {\n  display: flex; align-items: baseline; gap: 8px; min-width: 0; white-space: nowrap;\n}\n.todos-appbar-brand { color: #f5f5f5; font: 700 16px/1.4 Manrope, Inter, system-ui, sans-serif; letter-spacing: -.035em; }\n.todos-appbar-separator { color: #555; font: 400 14px/1.4 Manrope, Inter, system-ui, sans-serif; }\n.todos-appbar-section { overflow: hidden; color: #a0a0a0; text-overflow: ellipsis; font: 600 14px/1.4 Manrope, Inter, system-ui, sans-serif; }\nheader.todos-shared-appbar .todos-appbar-actions {\n  display: flex !important; flex: 0 0 auto !important; align-items: center !important;\n  justify-content: flex-end !important; gap: 4px !important;\n}\nheader.todos-shared-appbar .todos-appbar-actions button,\nheader.todos-shared-appbar .todos-appbar-actions a {\n  width: 40px; height: 40px; display: inline-flex; align-items: center;\n  justify-content: center; border-radius: 12px;\n}\nnav[data-todos-primary-navigation=\"true\"] {\n  position: fixed !important; left: 50% !important; right: auto !important;\n  bottom: max(16px, env(safe-area-inset-bottom)) !important;\n  transform: translateX(-50%) !important; box-sizing: border-box !important;\n  width: min(calc(100% - 32px), 358px) !important; height: 60px !important;\n  min-height: 60px !important; display: grid !important;\n  grid-template-columns: repeat(6, minmax(0, 1fr)) !important;\n  align-items: center !important; gap: 2px !important; padding: 6px !important;\n  border: 1px solid #262626 !important; border-radius: 22px !important;\n  background: rgba(17, 17, 17, .96) !important;\n  -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px);\n  box-shadow: 0 10px 36px rgba(0, 0, 0, .34); z-index: 9999 !important;\n}\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-link {\n  grid-column: span 1; width: 100%; min-width: 0; height: 44px;\n  display: inline-flex; align-items: center; justify-content: center; gap: 7px;\n  padding: 0 5px; border-radius: 999px; color: #a0a0a0; background: transparent;\n  text-decoration: none; font: 600 11px/1 Manrope, Inter, system-ui, sans-serif;\n  white-space: nowrap; -webkit-tap-highlight-color: transparent;\n  transition: color 150ms ease-out, background 150ms ease-out, transform 150ms ease-out;\n}\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-link[aria-current=\"page\"] {\n  grid-column: span 2; padding: 0 12px; color: #f5f5f5; background: #222222;\n}\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-link:not([aria-current=\"page\"]):hover {\n  color: #f5f5f5; background: rgba(255, 255, 255, .045);\n}\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-link:active { transform: scale(.96); }\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-link:focus-visible {\n  outline: 2px solid #f5f5f5; outline-offset: 2px;\n}\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-link svg {\n  width: 20px; height: 20px; flex: 0 0 20px; fill: none; stroke: currentColor;\n  stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;\n}\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-label {\n  display: none; overflow: hidden; text-overflow: ellipsis;\n}\nnav[data-todos-primary-navigation=\"true\"] .todos-nav-link[aria-current=\"page\"] .todos-nav-label { display: inline; }\n@media (max-width: 340px) {\n  nav[data-todos-primary-navigation=\"true\"] { width: min(calc(100% - 20px), 358px) !important; }\n  nav[data-todos-primary-navigation=\"true\"] .todos-nav-link { gap: 5px; padding-inline: 3px; }\n  nav[data-todos-primary-navigation=\"true\"] .todos-nav-link[aria-current=\"page\"] { padding-inline: 7px; }\n  nav[data-todos-primary-navigation=\"true\"] .todos-nav-link svg {\n    width: 18px; height: 18px; flex-basis: 18px;\n  }\n  nav[data-todos-primary-navigation=\"true\"] .todos-nav-label { font-size: 10px; }\n}\n";
    document.head.appendChild(style);

    const mainTabs = {
      todos_home_monochrome: "home", todos_today: "today",
      todos_projects: "projects", todos_calendar: "calendar", todos_more: "more"
    };
    const inferredTabs = {
      inbox:"today", upcoming:"calendar", quick_add_task:"today",
      create_task_full_editor:"today", task_detail:"today", edit_task:"today",
      project_detail:"projects", labels_categories:"projects",
      category_label_detail:"projects", create_edit_label_category:"projects",
      empty_states_home_today:"today", empty_states_projects_labels:"projects",
      empty_states_inbox_upcoming_calendar:"calendar",
      focus:"more", focus_complete:"more", focus_history:"more",
      focus_settings:"more", insights:"more", labels:"more",
      notifications:"more", notifications_center:"more",
      notifications_clear_confirmation:"more", notifications_empty:"more",
      settings:"more", profile:"more", appearance:"more",
      productivity_settings:"more", data_privacy:"more", about:"more",
      search_initial:"more", search_live_results:"more",
      search_filters:"more", search_no_results:"more"
    };

    let savedTab = "";
    try { savedTab = sessionStorage.getItem("todos-active-tab") || ""; } catch (_) {}
    const directTab = mainTabs[folder] || "";
    const inferredTab = inferredTabs[folder.replace(/^todos_/, "")] || "more";
    const activeTab = directTab || savedTab || inferredTab;
    if (directTab) {
      try { sessionStorage.setItem("todos-active-tab", directTab); } catch (_) {}
    }

    const mainHeader = document.querySelector("header");
    if (mainHeader && directTab) {
      const actionGroup = Array.from(mainHeader.children).reverse()
        .find(child => child.querySelector && child.querySelector("button, a"));
      const leading = document.createElement("div");
      leading.className = "todos-appbar-leading";
      const brand = document.createElement("span");
      brand.className = "todos-appbar-brand";
      brand.textContent = "TODOS";
      const separator = document.createElement("span");
      separator.className = "todos-appbar-separator";
      separator.textContent = "/";
      const section = document.createElement("span");
      section.className = "todos-appbar-section";
      section.textContent = ({home:"Home",today:"Today",projects:"Projects",calendar:"Calendar",more:"More"})[directTab];
      leading.append(brand, separator, section);
      if (actionGroup) actionGroup.classList.add("todos-appbar-actions");
      mainHeader.replaceChildren(leading);
      if (actionGroup) mainHeader.appendChild(actionGroup);
      mainHeader.classList.add("todos-main-appbar", "todos-shared-appbar");
    } else if (mainHeader && mainHeader.classList.contains("sticky")) {
      mainHeader.classList.add("todos-shared-appbar");
    }

    const existingPrimary = Array.from(document.querySelectorAll("nav[aria-label]"))
      .filter(nav => /(primary|main)\s+navigation/i.test(nav.getAttribute("aria-label") || ""));
    if (!existingPrimary.length) return;
    existingPrimary.forEach(nav => nav.remove());

    const icons = {
      home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>',
      today: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="m9 15 2 2 4-4"/></svg>',
      projects: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/></svg>',
      calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>',
      more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>'
    };
    const items = [
      ["home", "Home"], ["today", "Today"], ["projects", "Projects"],
      ["calendar", "Calendar"], ["more", "More"]
    ];
    const activeIndex = items.findIndex(([key]) => key === activeTab);
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Primary navigation");
    nav.dataset.todosPrimaryNavigation = "true";
    items.forEach(([key, label], index) => {
      const link = document.createElement("a");
      link.style.gridColumn = index < activeIndex ? (index + 1) + " / span 1" : index === activeIndex ? (index + 1) + " / span 2" : (index + 2) + " / span 1";
      link.className = "todos-nav-link";
      link.href = url(key);
      link.setAttribute("aria-label", label);
      link.title = label;
      link.dataset.prototypeRoute = key;
      if (key === activeTab) link.setAttribute("aria-current", "page");
      link.innerHTML = icons[key] + (key === activeTab
        ? '<span class="todos-nav-label">' + label + '</span>' : "");
      link.addEventListener("click", () => {
        try { sessionStorage.setItem("todos-active-tab", key); } catch (_) {}
      });
      nav.appendChild(link);
    });
    document.body.appendChild(nav);
  };
  installSharedShell();

  const primary = [
    [/\bhome\b/, "home"], [/\btoday\b/, "today"], [/\bprojects?\b/, "projects"],
    [/\bcalendar\b/, "calendar"], [/\bmore\b/, "more"]
  ];
  document.querySelectorAll("nav a, nav button").forEach(el => {
    const label = ((el.getAttribute("aria-label") || "") + " " + textOf(el) + " " + iconOf(el)).toLowerCase();
    const match = primary.find(([pattern]) => pattern.test(label));
    if (match) attach(el, match[1]);
  });

  document.querySelectorAll("header button, header a").forEach(el => {
    const label = ((el.getAttribute("aria-label") || "") + " " + (el.getAttribute("title") || "")).toLowerCase();
    const icon = iconOf(el);
    if (label.includes("search") || icon === "search") attach(el, "search");
    else if (label.includes("account") || label.includes("profile") || icon === "account_circle") attach(el, "profile");
    else if (label.includes("notification") || icon === "notifications") attach(el, "notifications");
    else if (label.includes("setting") || icon === "settings") attach(el, folder === "todos_focus" ? "focusSettings" : "settings");
    else if (label.includes("back") || label.includes("close") || icon === "arrow_back" || icon === "close") {
      el.addEventListener("click", e => { e.preventDefault(); history.length > 1 ? history.back() : go("home"); });
    }
  });

  const storageKey = "todos-prototype-search-query";
  const store = (value) => { try { localStorage.setItem(storageKey, value); } catch (_) {} };
  const read = () => { try { return localStorage.getItem(storageKey) || ""; } catch (_) { return ""; } };
  const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search" i], input[aria-label*="Search" i]');
  if (folder === "todos_search_initial" && searchInput) {
    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter" && searchInput.value.trim()) { store(searchInput.value.trim()); e.preventDefault(); go("searchResults"); }
    });
    document.querySelectorAll(".recent-query-btn, .suggested-chip").forEach(el => el.addEventListener("click", () => {
      const value = textOf(el).replace(/^schedule\s+/, "");
      if (value) store(value);
      go("searchResults");
    }));
  }
  if (["todos_search_live_results", "todos_search_no_results"].includes(folder) && searchInput) {
    searchInput.value = read() || searchInput.value;
  }

  document.addEventListener("submit", e => {
    if (folder !== "todos_search_initial") return;
    const input = e.target.querySelector('input[type="search"], input[placeholder*="Search" i], input[aria-label*="Search" i]');
    if (input && input.value.trim()) { store(input.value.trim()); e.preventDefault(); go("searchResults"); }
  }, true);

  document.addEventListener("click", e => {
    const el = e.target.closest("a,button,[role='button']");
    if (!el || el.closest("nav") || el.closest("header")) return;
    if (el.closest("[data-prototype-skip]") || el.matches("input,textarea,select") ||
        el.matches(".task-checkbox") || el.closest(".task-checkbox") ||
        el.getAttribute("role") === "switch") return;

    const label = (el.getAttribute("aria-label") || "").toLowerCase();
    const text = textOf(el);
    const icon = iconOf(el);
    const route = key => { e.preventDefault(); e.stopImmediatePropagation(); go(key); };

    if (folder === "todos_more") {
      if (text.includes("focus") || text.includes("pomodoro") || icon === "timer") return route("focus");
      if (text.includes("insight") || text.includes("analytic")) return route("insights");
      if (text.includes("label") || text.includes("categor")) return route("labels");
      if (text.includes("appearance")) return route("appearance");
      if (text.includes("notification")) return route("notifications");
      if (text.includes("data") || text.includes("backup")) return route("dataPrivacy");
      if (text.includes("inbox")) return route("inbox");
      if (text.includes("upcoming")) return route("upcoming");
      if (text.includes("setting")) return route("settings");
      if (text.includes("profile") || text.includes("workspace") || text.includes("alex")) return route("profile");
    }
    if (folder === "todos_settings") {
      if (text.includes("appearance")) return route("appearance");
      if (text.includes("notification")) return route("notificationSettings");
      if (text.includes("productivity") || text.includes("default") || text.includes("calendar & focus")) return route("productivitySettings");
      if (text.includes("data") || text.includes("backup") || text.includes("export") || text.includes("app lock")) return route("dataPrivacy");
      if (text.includes("about") || text.includes("version") || text.includes("license") || text.includes("support")) return route("about");
      if (text.includes("profile") || text.includes("alex morgan")) return route("profile");
    }

    if (text.includes("open task")) return route("taskDetail");
    if (folder === "todos_home_monochrome" && text.includes("view all")) return route("projects");
    if (folder === "todos_projects" && (el.closest("a") || el.closest(".project-card") || text.includes("core platform"))) return route("projectDetail");
    if (folder === "todos_project_detail" && text.includes("add task")) return route("quickAdd");
    if (folder === "todos_project_detail" && el.closest(".task-row")) return route("taskDetail");
    if (["todos_today", "todos_upcoming", "todos_inbox"].includes(folder) && el.closest(".task-row")) return route("taskDetail");
    if (folder === "todos_task_detail" && (text.includes("edit task") || label.includes("edit task") || icon === "edit")) return route("editTask");
    if (folder === "todos_task_detail" && (text.includes("start focus") || text.includes("focus session") || icon === "timer")) return route("focus");

    if (folder === "todos_quick_add_task" && (text === "add" || text.includes("save task") || text.includes("create task"))) return route("today");
    if (text.includes("full editor")) return route("createTask");
    if (text === "+ add" || text.includes("add task") || label.includes("add task") || label.includes("quick add") || icon === "add") {
      if (!["todos_create_task_full_editor", "todos_edit_task"].includes(folder)) return route("quickAdd");
    }
    if (folder === "todos_create_task_full_editor" && (text.includes("save task") || text.includes("create task"))) return route("today");
    if (folder === "todos_edit_task" && (text.includes("save changes") || text.includes("save task"))) return route("taskDetail");
    if (folder === "todos_create_task_full_editor" && (text.includes("due date") || text.includes("reminder"))) return route("sheetDateTime");
    if (folder === "todos_create_task_full_editor" && (text.includes("priority") || text.includes("project") || text.includes("label"))) return route("sheetPriorityLabels");

    if (folder === "todos_focus") {
      if (text.includes("focus history") || icon === "history") return route("focusHistory");
      if (text.includes("setting") || icon === "settings") return route("focusSettings");
      if (text.includes("finish") || text.includes("complete session")) return route("focusComplete");
    }
    if (folder === "todos_focus_complete") {
      if (text.includes("start another focus") || text.includes("start 5m break")) return route("focus");
      if (text.includes("finish") || text.includes("return") || text.includes("home")) return route("home");
    }

    if (folder.startsWith("todos_search") && (label.includes("filter") || icon === "tune")) return route("searchFilters");
    if (folder === "todos_search_filters" && (text.includes("apply") || text.includes("show results") || text.includes("view results"))) return route("searchResults");
    if (folder === "todos_search_live_results") {
      if (el.closest(".task-row")) return route("taskDetail");
      if (text.includes("core platform") || text.includes("engineering")) return route("projectDetail");
      if (text.includes("#api") || text.includes("label")) return route("labelDetail");
    }
    if (folder === "todos_search_no_results" && (text.includes("clear") || text.includes("search again"))) return route("search");
    if (folder === "todos_notifications_center" && text.includes("clear all")) return route("notificationsClear");
    if (folder === "todos_notifications_clear_confirmation" && (text.includes("clear") || text.includes("confirm"))) return route("notificationsEmpty");
    if (folder === "todos_notifications_empty" && (text.includes("notification settings") || text.includes("settings"))) return route("notificationSettings");

    if (folder === "todos_labels_categories" && (text.includes("create") || text.includes("new label") || text.includes("add label"))) return route("labelEdit");
    if (folder === "todos_category_label_detail" && (text.includes("edit") || icon === "edit")) return route("labelEdit");

    const next = {
      todos_onboarding_welcome:["onboarding1",["get started","continue","next"]],
      todos_onboarding_slide_1_capture_organize:["onboarding2",["continue","next"]],
      todos_onboarding_slide_2_plan_focus:["onboarding3",["continue","next"]],
      todos_onboarding_slide_3_insights:["onboardingPreferences",["continue","next"]],
      todos_onboarding_preferences:["onboardingNotifications",["continue","next"]],
      todos_onboarding_notifications:["onboardingComplete",["enable","continue","skip","not now"]],
      todos_onboarding_complete:["home",["start","open","home","finish"]]
    };
    if (next[folder] && next[folder][1].some(word => text.includes(word))) return route(next[folder][0]);
    if (text.includes("capture an idea") || text.includes("schedule a task") || text.includes("add your first task") || text.includes("create your first task")) return route("quickAdd");
    if (text.includes("start focus")) return route("focus");
    if (text.includes("open search") || label.includes("search")) return route("search");
    if (text.includes("create project") || text.includes("view project")) return route("projects");
  });
})();