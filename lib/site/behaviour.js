/* NYMO Neurology: product screens (made-up patients only).
   Called by <NymoBehaviour/> after initCore, once per page view. Every listener is tied to `signal`.
   Nothing here runs by itself: each change follows the visitor's own click or key press, and nothing
   blinks, flickers or repeats (brief: this site must be safe for people with photosensitive epilepsy). */
// The three epilepsy pages (see lib/site/content.ts, not imported here so its copy stays out of the script)
const EPILEPSY_PAGES = ["/epilepsy-clinic-software/", "/seizure-diaries/", "/epilepsy-care-plans-safety-reviews/"];

export function initSite(signal) {
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  var track = function (e, x) { if (window.nymoTrack) window.nymoTrack(e, x || {}); };
  var press = function (group, btn) { group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); }); };
  var pressed = function (b) { return b.getAttribute("aria-pressed") === "true"; };
  var toggle = function (b) { b.setAttribute("aria-pressed", pressed(b) ? "false" : "true"); };
  var clock = function () { var t = new Date(); return ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); };

  /* epilepsy page visits are counted separately (brief); track() only sends with consent */
  if (EPILEPSY_PAGES.indexOf(location.pathname) > -1) track("epilepsy_page_view");

  /* tabs: arrows, Home and End move between them */
  $$("[data-tabs]").forEach(function (box) {
    var tabs = $$("[role=tab]", box), panels = $$("[role=tabpanel]", box);
    function select(i) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    }
    tabs.forEach(function (t, i) {
      on(t, "click", function () { select(i); });
      on(t, "keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + tabs.length) % tabs.length; select(n); tabs[n].focus();
      });
    });
  });

  /* filter buttons above a list */
  $$("[data-filter]").forEach(function (box) {
    var btns = $$("[data-f]", box), rows = $$("[data-tags]", box);
    btns.forEach(function (b) {
      on(b, "click", function () {
        press(btns, b);
        rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.tags.split(" ").indexOf(b.dataset.f) < 0; });
      });
    });
  });

  /* one action: before -> after. Focus moves to the result, so it is read out and not lost */
  $$("[data-act]").forEach(function (a) {
    on($("[data-do]", a), "click", function () {
      var after = $("[data-after]", a), before = $("[data-before]", a);
      this.hidden = true; if (before) before.hidden = true;
      after.hidden = false; after.focus({ preventScroll: true });
    });
  });

  /* checklists with a running count */
  $$("[data-checklist]").forEach(function (box) {
    var items = $$("button", box), out = $("[data-check-out]", box);
    items.forEach(function (b) { on(b, "click", function () { toggle(b); out.textContent = items.filter(pressed).length + " of " + items.length + " " + box.dataset.unit; }); });
  });

  /* next review date */
  $$("[data-due]").forEach(function (box) {
    var btns = $$("button", box);
    btns.forEach(function (b) { on(b, "click", function () { press(btns, b); $("[data-due-out]", box).textContent = b.dataset.value; }); });
  });

  /* seizure-diary timeline: choose a month */
  $$("[data-timeline]").forEach(function (t) {
    var btns = $$("[data-month]", t);
    btns.forEach(function (b) {
      on(b, "click", function () {
        press(btns, b);
        $("[data-month-out]", t).textContent = b.dataset.text;
        $$("[data-mk]", t).forEach(function (m) { m.classList.toggle("on", m.dataset.mk === b.dataset.month); });
        $$("[data-month-row]", t).forEach(function (r) { r.hidden = r.dataset.monthRow !== b.dataset.month; });
        track("demo_timeline_month");
      });
    });
  });

  /* patient diary on a phone */
  $$("[data-diary]").forEach(function (p) {
    var pick = {}, video = $("[data-video]", p), list = $("[data-log-list]", p);
    $$("[data-choice]", p).forEach(function (g) {
      var btns = $$("button", g), name = g.dataset.choice;
      pick[name] = btns.filter(pressed)[0].textContent;
      btns.forEach(function (b) { on(b, "click", function () { press(btns, b); pick[name] = b.textContent; }); });
    });
    on(video, "click", function () { toggle(video); });
    on($("[data-log]", p), "click", function () {
      var li = d.createElement("li"), b = d.createElement("b"), s = d.createElement("span");
      b.textContent = "Today, " + clock();
      s.textContent = pick.type + " · " + pick.len + (pressed(video) ? " · video" : "");
      li.append(b, s); list.prepend(li);
      while (list.children.length > 2) list.lastElementChild.remove();
      video.setAttribute("aria-pressed", "false");
      track("demo_diary_saved");
    });
  });

  /* headache diary: select a day, the month's total follows */
  $$("[data-headache]").forEach(function (h) {
    var days = $$(".hd-days button", h);
    days.forEach(function (b) {
      on(b, "click", function () {
        toggle(b); if (!pressed(b)) b.classList.remove("took");
        var n = days.filter(pressed).length;
        $("[data-hd-n]", h).textContent = n; $("[data-hd-bar]", h).style.width = Math.min(100, n / 16 * 100) + "%";
      });
    });
  });

  /* AI letter: edit a phrase, then approve */
  $$("[data-ai]").forEach(function (a) {
    $$("mark[data-edit]", a).forEach(function (m) {
      var edit = function () { var s = d.createElement("span"); s.className = "accepted"; s.textContent = m.dataset.edit; m.replaceWith(s); $("[data-approve]", a).focus({ preventScroll: true }); };
      on(m, "click", edit);
      on(m, "keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); edit(); } });
    });
    on($("[data-approve]", a), "click", function () {
      $$("mark", a).forEach(function (m) { m.replaceWith(d.createTextNode(m.textContent)); });
      $(".ai-tip", a).hidden = true; this.hidden = true;
      $("[data-draft]", a).hidden = true; $("[data-done]", a).hidden = false;
      $("[data-approved-time]", a).textContent = "today, " + clock();
      var st = $("[data-approved]", a); st.hidden = false; st.focus({ preventScroll: true });
      a.classList.add("is-approved"); track("demo_ai_approved");
    });
  });

  /* pricing: build a quote */
  $$("[data-quote]").forEach(function (q) {
    var out = $("[data-q-summary]", q), link = $("[data-q-link]", q), size = $("[data-q-size]", q), sizeOut = $("[data-q-size-out]", q);
    on(q, "submit", function (e) { e.preventDefault(); }); // builder only, nothing to send
    function upd() {
      var svc = ($('input[name="svc"]:checked', q) || {}).value || "";
      $$("[data-svc-card]", q).forEach(function (c) { c.classList.toggle("on", $("input", c).checked); });
      var n = +size.value, team = n + (n === 1 ? " clinician" : " clinicians");
      sizeOut.textContent = team;
      var mods = $$('input[name="mod"]:checked', q).map(function (m) { return m.value; });
      out.innerHTML = '<div class="q-line"><span>Service</span><b>' + svc + '</b></div><div class="q-line"><span>Team size</span><b>' + team + '</b></div><div class="q-line"><span>Main needs</span><b>' + (mods.length ? mods.join(", ") : "None chosen yet") + "</b></div>";
      link.href = "/book-a-demo/?intent=quote&package=" + encodeURIComponent(svc + ", " + team + (mods.length ? ", " + mods.join(", ") : ""));
    }
    on(q, "input", upd); on(q, "change", upd); upd();
  });
}
