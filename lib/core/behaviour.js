/* =====================================================================
   NYMO specialist sites: shared behaviour
   Header + mega menu, mobile drawer, accordions, steppers, scroll reveals,
   cookie consent, tracking, demo form.
   No dependencies. Everything degrades to plain links and visible content.
   This site has no animated backgrounds, pointer-driven movement or effects that blink, because some
   visitors have photosensitive epilepsy (brief; WCAG 2.3.1). The canvas globe, network, ticker and
   tilt from the other NYMO sites are left out on purpose: do not copy them back in.
   ===================================================================== */
// Ported to Next.js: runs once per page view from <NymoBehaviour/>. Every listener,
// observer and animation loop is tied to `signal`, so the previous page's work stops
// when the route changes and nothing is bound twice.
import { initCaptcha, postForm } from "./captcha";
import { CONTACT_ERRORS, checkEmail, hasLink, parsePhone, suggestEmail } from "./contact";

export function initCore(signal) {
  "use strict";
  var d = document, w = window, root = d.documentElement;
  var reduce = w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* ---------------- tracking (only after consent) ---------------- */
  var CONSENT_KEY = "nymo-consent";
  function consent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function saveTags() { try { if (w.nymoTags) sessionStorage.setItem("nymo-utm", JSON.stringify(w.nymoTags)); } catch (e) {} }
  w.dataLayer = w.dataLayer || [];
  function track(event, data) {
    if (consent() !== "all") return;
    var o = { event: event, page: location.pathname };
    for (var k in data) o[k] = data[k];
    w.dataLayer.push(o);
  }
  w.nymoTrack = track;

  /* campaign tags: recorded with the form. Saved on the device only once analytics is accepted */
  try {
    var qs = new URLSearchParams(location.search), tags = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"].forEach(function (k) { if (qs.get(k)) tags[k] = qs.get(k); });
    if (Object.keys(tags).length) w.nymoTags = tags; // this page view only, until consent
    if (consent() === "all") saveTags(); else sessionStorage.removeItem("nymo-utm");
  } catch (e) {}

  /* ---------------- header: hide top bar on scroll ---------------- */
  var top = $(".site-top");
  function onScroll() { if (top) top.classList.toggle("scrolled", w.scrollY > 24); }
  w.addEventListener("scroll", onScroll, { passive: true, signal: signal }); onScroll();

  /* ---------------- mega menus: click + keyboard (hover is a bonus) ---------------- */
  var groups = $$(".nav > div[data-menu]");
  function closeAll(except) {
    groups.forEach(function (g) {
      if (g === except) return;
      g.classList.remove("open");
      var b = $(".navbtn", g); if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  groups.forEach(function (g) {
    var btn = $(".navbtn", g), hoverT, openedByHover = 0;
    function open(v) {
      if (v) closeAll(g);
      g.classList.toggle("open", v); btn.setAttribute("aria-expanded", v ? "true" : "false");
    }
    btn.addEventListener("click", function () {
      if (Date.now() - openedByHover < 400) return; // hover just opened it
      open(!g.classList.contains("open"));
    }, { signal: signal });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); open(true); var f = $(".mi", g); if (f) f.focus(); }
    }, { signal: signal });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && g.classList.contains("open")) { open(false); btn.focus(); }
      if ((e.key === "ArrowDown" || e.key === "ArrowUp") && e.target.classList.contains("mi")) {
        e.preventDefault();
        var items = $$(".mi", g), i = items.indexOf(e.target);
        items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
      }
    }, { signal: signal });
    g.addEventListener("focusout", function (e) { if (!g.contains(e.relatedTarget)) open(false); }, { signal: signal });
    if (w.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      g.addEventListener("mouseenter", function () { clearTimeout(hoverT); if (!g.classList.contains("open")) { openedByHover = Date.now(); open(true); } }, { signal: signal });
      g.addEventListener("mouseleave", function () { hoverT = setTimeout(function () { open(false); }, 180); }, { signal: signal });
    }
  });
  d.addEventListener("click", function (e) { if (!e.target.closest(".nav")) closeAll(); }, { signal: signal });

  /* ---------------- mobile drawer ---------------- */
  var drawer = $("#drawer"), burger = $(".burger");
  function setDrawer(v) {
    if (!drawer) return;
    drawer.classList.toggle("open", v);
    burger.setAttribute("aria-expanded", v ? "true" : "false");
    d.body.style.overflow = v ? "hidden" : "";
    if (v) { var c = $(".drawer-close", drawer); setTimeout(function () { c && c.focus(); }, 50); }
    else burger.focus();
  }
  closeAll();
  d.body.style.overflow = ""; // a drawer left open by the previous page no longer locks scrolling
  if (drawer && drawer.classList.contains("open")) { drawer.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  if (burger) burger.addEventListener("click", function () { setDrawer(true); }, { signal: signal });
  if (drawer) {
    $(".drawer-close", drawer).addEventListener("click", function () { setDrawer(false); }, { signal: signal });
    drawer.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setDrawer(false);
      if (e.key === "Tab") { // simple focus trap
        var f = $$("a,button", drawer).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    }, { signal: signal });
  }

  /* ---------------- generic disclosure: [data-disclosure] buttons ---------------- */
  $$("[data-disclosure]").forEach(function (b) {
    var p = d.getElementById(b.getAttribute("aria-controls"));
    b.addEventListener("click", function () {
      var v = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", v ? "true" : "false");
      if (p) p.hidden = !v;
      var host = b.closest(".ftr-col"); if (host) host.classList.toggle("open", v);
    }, { signal: signal });
  });

  /* ---------------- FAQ accordions ---------------- */
  $$(".faq-item").forEach(function (it) {
    var b = $("button", it), a = $(".ans", it);
    b.addEventListener("click", function () {
      var v = !it.classList.contains("open");
      it.classList.toggle("open", v); b.setAttribute("aria-expanded", v ? "true" : "false");
      a.setAttribute("aria-hidden", v ? "false" : "true");
      $$("a", a).forEach(function (l) { l.tabIndex = v ? 0 : -1; });
    }, { signal: signal });
  });

  /* ---------------- scroll reveal with stagger + failsafe ---------------- */
  root.classList.add("js");
  var rev = $$(".reveal");
  if (reduce || !("IntersectionObserver" in w)) rev.forEach(function (e) { e.classList.add("in"); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    rev.forEach(function (e) { io.observe(e); });
    signal.addEventListener("abort", function () { io.disconnect(); });
    setTimeout(function () { rev.forEach(function (e) { e.classList.add("in"); }); }, 3500);
  }

  /* ---------------- CTA attribution: which page + button led to the form ---------------- */
  d.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("tel:") === 0) { track("phone_click", { location: a.dataset.loc || "" }); return; }
    if (href.indexOf("/book-a-demo/") === 0 && !a.hasAttribute("data-no-attr")) {
      var intent = a.dataset.intent || "demo";
      track(intent === "quote" ? "quote_cta_click" : "demo_cta_click", { button: a.textContent.trim() });
      var u = new URL(a.href, location.href);
      u.searchParams.set("intent", intent);
      u.searchParams.set("from", location.pathname);
      u.searchParams.set("btn", a.textContent.trim().slice(0, 60));
      a.href = u.pathname + u.search + u.hash;
    }
  }, { signal: signal });

  /* ---------------- cookie consent ---------------- */
  var ck = $("#cookie");
  function loadAnalytics() {
    // Analytics ID to be confirmed. Load the tag here once supplied.
    w.dataLayer.push({ event: "consent_granted" });
  }
  function setConsent(v) {
    try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {}
    if (ck) ck.classList.remove("show");
    if (v === "all") { saveTags(); loadAnalytics(); }
    else try { sessionStorage.removeItem("nymo-utm"); } catch (e) {}
  }
  if (ck) {
    if (!consent()) ck.classList.add("show"); else if (consent() === "all") loadAnalytics();
    $("[data-consent=all]", ck).addEventListener("click", function () { setConsent("all"); }, { signal: signal });
    $("[data-consent=essential]", ck).addEventListener("click", function () { setConsent("essential"); }, { signal: signal });
    $$("[data-cookie-settings]").forEach(function (b) { b.addEventListener("click", function () { ck.classList.add("show"); $("[data-consent=essential]", ck).focus(); }, { signal: signal }); });
  }

  /* ---------------- demo / quote form ---------------- */
  $$("form[data-demo-form]").forEach(function (f) {
    var qs = new URLSearchParams(location.search);
    // URL values are untrusted: keep intent to the known three, paths to site paths, and cap lengths
    var intent = ({ demo: 1, quote: 1, speak: 1 })[qs.get("intent")] ? qs.get("intent") : "demo";
    var clean = function (v, max) { return String(v || "").replace(/[<>"`]/g, "").slice(0, max || 120); };
    var path = function (v) { return /^\/[\w\-\/]*$/.test(v || "") ? v : ""; };
    var set = function (n, v) { var el = f.elements[n]; if (el) el.value = v || ""; };
    set("website", location.hostname || "neurology.nymoclinic.co.uk");
    set("source_page", path(qs.get("from")) || path(d.referrer.replace(location.origin, "").split("?")[0]) || location.pathname);
    set("source_button", clean(qs.get("btn"), 60) || "Direct");
    set("intent", intent);
    try { var t = w.nymoTags || JSON.parse(sessionStorage.getItem("nymo-utm") || "{}"); set("campaign", clean(Object.keys(t).map(function (k) { return k + "=" + t[k]; }).join("&"), 300)); } catch (e) {}
    var pkg = clean(qs.get("package"), 300); if (pkg) set("package", pkg);
    $$("[data-intent-text]").forEach(function (el) { var m = JSON.parse(el.dataset.intentText); if (m[intent]) el.textContent = m[intent]; });

    var rules = {
      name: function (v) { return v.trim().length < 2 ? "Enter your full name" : hasLink(v) ? CONTACT_ERRORS.link : true; },
      business: function (v) { return v.trim().length < 2 ? "Enter your business name" : hasLink(v) ? CONTACT_ERRORS.link : true; },
      phone: function (v) { var p = parsePhone(v); return p.error ? CONTACT_ERRORS[p.error] : true; },
      email: function (v) { var bad = checkEmail(v); return bad ? CONTACT_ERRORS[bad] : true; }
    };
    var CHECKED = { phone: 1, email: 1 }; // these two show a green tick once they are right
    var refused = {}; // values the server turned down (for example a domain that takes no email)
    function check(name) {
      var el = f.elements[name], r = rules[name](el.value), err = $("#" + el.id + "-err");
      if (r === true && refused[name] && refused[name].value === el.value) r = refused[name].msg;
      var bad = r !== true;
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      el.closest(".field").classList.toggle("ok", !bad && !!CHECKED[name]);
      if (err) { err.querySelector("span").textContent = bad ? r : ""; err.classList.toggle("show", bad); }
      return bad ? { id: el.id, msg: r } : null;
    }
    // Skip the blur check when focus is moving to the submit button: the message would push the
    // button down between mousedown and mouseup, the click would be lost, and submit validates anyway.
    var submitBtn = $("button[type=submit]", f);
    Object.keys(rules).forEach(function (n) { var el = f.elements[n]; el.addEventListener("blur", function (e) { if (el.value && e.relatedTarget !== submitBtn && !check(n) && n === "email") askServer(); }, { signal: signal }); el.addEventListener("input", function () { if (el.getAttribute("aria-invalid") === "true") check(n); else el.closest(".field").classList.remove("ok"); }, { signal: signal }); });
    // Only the server can tell whether the domain takes email, so ask while they carry on. No answer: say nothing
    function askServer() {
      var el = f.elements.email, v = el.value;
      postForm(f.dataset.checks + "check/", { email: v }).then(function (r) {
        var why = r.body.errors && r.body.errors.email;
        if (signal.aborted || !why || el.value !== v) return;
        refused.email = { value: v, msg: CONTACT_ERRORS[why] || "Check this and try again" };
        check("email");
      });
    }
    var human = $("#human", f), robot = initCaptcha({
      root: $("[data-captcha]", f), url: f.dataset.checks + "captcha/", signal: signal,
      onDone: function () { humanErr(""); },
      onFail: function () { humanErr("The check did not finish. Tick the box again, or call us"); }
    });
    function humanErr(msg) {
      var err = $("#human-err");
      human.setAttribute("aria-invalid", msg ? "true" : "false");
      err.querySelector("span").textContent = msg; err.classList.toggle("show", !!msg);
    }
    // "Did you mean alex@gmail.com?": an offer, never a block
    var email = f.elements.email, hint = $("[data-email-hint]", f);
    if (hint) {
      var showHint = function () { var s = suggestEmail(email.value); hint.hidden = !s; hint.querySelector("button").textContent = s; };
      email.addEventListener("change", showHint, { signal: signal });
      email.addEventListener("input", function () { hint.hidden = true; }, { signal: signal });
      hint.querySelector("button").addEventListener("click", function () { email.value = this.textContent; hint.hidden = true; if (!check("email")) askServer(); email.focus(); }, { signal: signal });
    }
    var sum = $(".err-summary", f);
    function showErrors(errs) {
        sum.querySelector("ul").innerHTML = errs.map(function (x) { return '<li><a href="#' + x.id + '">' + x.msg + "</a></li>"; }).join("");
        sum.classList.add("show"); sum.focus();
        track("form_error", { fields: errs.map(function (x) { return x.id; }).join(",") });
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var errs = Object.keys(rules).map(check).filter(Boolean);
      if (!robot.ticked()) { humanErr(CONTACT_ERRORS.captcha); errs.push({ id: "human", msg: CONTACT_ERRORS.captcha }); }
      if (errs.length) return showErrors(errs);
      sum.classList.remove("show");
      var btn = submitBtn, label = btn.querySelector("span"), idle = btn.dataset.label || (btn.dataset.label = label.textContent);
      var busy = function (text) { btn.disabled = true; label.textContent = text; };
      var ready = function (text) { btn.disabled = false; label.textContent = text || idle; };
      var problem = function (msg) { sum.querySelector("ul").innerHTML = "<li></li>"; sum.querySelector("li").textContent = msg; sum.classList.add("show"); sum.focus(); };
      var data = {}; new FormData(f).forEach(function (v, k) { data[k] = v; });
      // The server found something the format check cannot see: mark the field, back on the form
      var refuse = function (errors) {
        ready();
        showErrors(Object.keys(errors).filter(function (n) { return rules[n]; }).map(function (n) {
          refused[n] = { value: f.elements[n].value, msg: CONTACT_ERRORS[errors[n]] || "Check this and try again" };
          return check(n);
        }).filter(Boolean));
      };
      var fail = function (r) {
        if (r.body.errors) return refuse(r.body.errors);
        ready("Try again");
        problem(r.status === 429 ? "Too many tries from this connection. Please wait a while, or call us." : "Your details were not sent. Check your connection and try again, or call us.");
      };
      // Only a 2xx reply counts as sent. An answer that ran out or was already used gets one new try
      var send = function (answer, again) {
        if (signal.aborted) return;
        if (!answer) return ready(); // the box says what went wrong
        return postForm(f.dataset.endpoint, Object.assign({}, data, { captcha: answer })).then(function (r) {
          if (signal.aborted) return;
          if (r.ok) {
            track(intent === "quote" ? "quote_request" : "demo_request", { button: f.elements.source_button.value });
            location.href = "/thank-you/";
          } else if (r.body.error === "captcha" && !again) return robot.fresh().then(function (a) { return send(a, true); });
          else fail(r);
        });
      };
      busy("Sending…");
      robot.token().then(send);
    }, { signal: signal });
    submitBtn.disabled = false; // off in the page itself until this code can send it: see app/book-a-demo/page.tsx
  });
}
