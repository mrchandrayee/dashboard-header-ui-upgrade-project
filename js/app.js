const $ = selector => document.querySelector(selector);
const panels = ["#menu-panel", "#search-panel", "#notification-panel", "#profile-panel"];
const hint = $("#interaction-hint");

function closePanels(except = "") {
  panels.forEach(selector => {
    if (selector !== except) $(selector).hidden = true;
  });
  if (except !== "#menu-panel") $("#menu-btn").classList.remove("is-active");
  $("#menu-btn").setAttribute("aria-expanded", String(except === "#menu-panel" && !$("#menu-panel").hidden));
}

function togglePanel(selector) {
  const shouldOpen = $(selector).hidden;
  closePanels(selector);
  $(selector).hidden = !shouldOpen;
  if (selector === "#menu-panel") {
    $("#menu-btn").classList.toggle("is-active", shouldOpen);
    $("#menu-btn").setAttribute("aria-expanded", String(shouldOpen));
  }
}

$("#menu-btn").addEventListener("click", () => {
  togglePanel("#menu-panel");
  hint.textContent = $("#menu-panel").hidden ? "Menu closed." : "Navigation menu opened.";
});

$("#search-btn").addEventListener("click", () => {
  togglePanel("#search-panel");
  if (!$("#search-panel").hidden) $("#search-input").focus();
  hint.textContent = $("#search-panel").hidden ? "Search closed." : "Search is ready.";
});

$("#notification-btn").addEventListener("click", () => {
  togglePanel("#notification-panel");
  hint.textContent = $("#notification-panel").hidden ? "Notifications closed." : "You have 3 unread notifications.";
});

$("#profile-btn").addEventListener("click", () => {
  togglePanel("#profile-panel");
  hint.textContent = $("#profile-panel").hidden ? "Profile menu closed." : "Profile menu opened.";
});

$("#theme-btn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  $("#theme-btn").innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  $("#theme-btn").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  hint.textContent = dark ? "Dark theme enabled." : "Light theme enabled.";
});

$("#mark-read").addEventListener("click", () => {
  $("#notification-badge").textContent = "0";
  $("#notification-badge").classList.add("read");
  hint.textContent = "All notifications marked as read.";
  $("#notification-panel").hidden = true;
});

$("#search-input").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    hint.textContent = event.target.value.trim()
      ? `Searching dashboard for “${event.target.value.trim()}” (demo).`
      : "Type something to search.";
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".premium-wrap")) closePanels();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePanels();
});
