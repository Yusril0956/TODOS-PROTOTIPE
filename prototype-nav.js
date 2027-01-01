/* Shared navigation for the TODOS multi-screen prototype. */
(() => {
  "use strict";
  if (window.__TODOS_ROUTER_READY__) return;
  window.__TODOS_ROUTER_READY__ = true;

  const script = document.currentScript;
  const root = new URL("./", script ? script.src : window.location.href);
  const routes = {
    home:"todos_home_monochrome/code.html", today:"todos_today/code.html",
    inbox:"todos_inbox/code.html", upcoming:"todos_upcoming/code.html",
    projects:"todos_projects/code.html", projectDetail:"todos_project_detail/code.html",
    calendar:"todos_calendar/code.html", more:"todos_more/code.html",
    quickAdd:"todos_quick_add_task/code.html", createTask:"todos_create_task_full_editor/code.html",
    taskDetail:"todos_task_detail/code.html", editTask:"todos_edit_task/code.html",
    focus:"todos_focus/code.html", focusComplete:"todos_focus_complete/code.html",
    focusHistory:"todos_focus_history/code.html", focusSettings:"todos_focus_settings/code.html",
    insights:"todos_insights/code.html", labels:"todos_labels_categories/code.html",
    labelDetail:"todos_category_label_detail/code.html", labelEdit:"todos_create_edit_label_category/code.html",
    search:"todos_search_initial/code.html", searchResults:"todos_search_live_results/code.html",
    searchFilters:"todos_search_filters/code.html", searchEmpty:"todos_search_no_results/code.html",
    notifications:"todos_notifications_center/code.html", notificationSettings:"todos_notifications/code.html",
    notificationsClear:"todos_notifications_clear_confirmation/code.html", notificationsEmpty:"todos_notifications_empty/code.html",
    settings:"todos_settings/code.html", profile:"todos_profile/code.html",
    appearance:"todos_appearance/code.html", productivitySettings:"todos_productivity_settings/code.html",
    dataPrivacy:"todos_data_privacy/code.html", about:"todos_about/code.html",
    welcome:"todos_onboarding_welcome/code.html", onboarding1:"todos_onboarding_slide_1_capture_organize/code.html",
    onboarding2:"todos_onboarding_slide_2_plan_focus/code.html", onboarding3:"todos_onboarding_slide_3_insights/code.html",
    onboardingPreferences:"todos_onboarding_preferences/code.html", onboardingNotifications:"todos_onboarding_notifications/code.html",
    onboardingComplete:"todos_onboarding_complete/code.html",
    emptyHomeToday:"todos_empty_states_home_today/code.html",
    emptyInboxUpcomingCalendar:"todos_empty_states_inbox_upcoming_calendar/code.html",
    emptyProjectsLabels:"todos_empty_states_projects_labels/code.html",
    emptyFocusInsights:"todos_empty_states_focus_insights/code.html",
    emptySearchNotifications:"todos_empty_states_search_notifications/code.html",
    errorRecovery:"todos_error_states_recovery/code.html",
    offlineRecovery:"todos_offline_destructive_recovery_states/code.html",
    loadingStates:"todos_loading_states_skeletons_progress/code.html",
    buttonFeedback:"todos_button_loading_success_feedback/code.html",
    dialogs:"todos_dialogs_confirmations_warnings/code.html",
    sheetDateTime:"todos_sheets_date_time_reminders/code.html",
    sheetInteraction:"todos_sheets_interaction_responsive_states/code.html",
    sheetPriorityLabels:"todos_sheets_priority_project_labels/code.html",
    sheetQuickActions:"todos_sheets_quick_actions_filter_sort/code.html"
  };

  const folder = decodeURIComponent(location.pathname).split("/").filter(Boolean).slice(-2, -1)[0] || "";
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