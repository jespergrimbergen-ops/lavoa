(function () {
  "use strict";
  /* Aukioloajat minuutteina: window.AUKI = {1:[480,960], ...} (0 = sunnuntai) */
  var HOURS = window.AUKI || {};
  var DAYS = ["sunnuntaina", "maanantaina", "tiistaina", "keskiviikkona", "torstaina", "perjantaina", "lauantaina"];
  function fmt(m) { var h = Math.floor(m / 60), mm = m % 60; return h + (mm ? "." + (mm < 10 ? "0" : "") + mm : ""); }
  function hel() {
    var p = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Helsinki", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
    var d = new Date(Date.UTC(p.year, p.month - 1, p.day));
    return { d: d, w: d.getUTCDay(), m: p.hour * 60 + p.minute };
  }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31), da = (h + l - 7 * m + 114) % 31 + 1;
    return Date.UTC(y, mo - 1, da);
  }
  function holiday(d) {
    var md = (d.getUTCMonth() + 1) + "-" + d.getUTCDate(), t = d.getTime(), E = easter(d.getUTCFullYear()), D = 864e5;
    if (["1-1", "1-6", "5-1", "12-6", "12-24", "12-25", "12-26"].indexOf(md) > -1) return true;
    if (t === E - 2 * D || t === E + D || t === E + 39 * D) return true;
    return d.getUTCMonth() === 5 && d.getUTCDay() === 5 && d.getUTCDate() >= 19 && d.getUTCDate() <= 25;
  }
  /* Loma: <body data-loma-from="2026-12-05" data-loma-to="2027-01-03"> */
  var lf = document.body.getAttribute("data-loma-from"), lt = document.body.getAttribute("data-loma-to");
  function onHoliday(d) { if (!lf) return false; var s = d.toISOString().slice(0, 10); return s >= lf && s <= lt; }
  function range(d) { return holiday(d) || onHoliday(d) ? null : HOURS[d.getUTCDay()] || null; }
  function paint() {
    var n = hel(), r = range(n.d), txt = "", open = false;
    if (r && n.m >= r[0] && n.m < r[1]) { open = true; txt = "Auki nyt · suljemme klo " + fmt(r[1]); }
    else if (r && n.m < r[0]) { txt = "Suljettu · avaamme tänään klo " + fmt(r[0]); }
    else {
      for (var i = 1; i < 40; i++) {
        var d = new Date(n.d.getTime() + i * 864e5), q = range(d);
        if (q) {
          var when = i === 1 ? "huomenna" : i < 7 ? DAYS[d.getUTCDay()] : d.getUTCDate() + "." + (d.getUTCMonth() + 1) + ".";
          txt = (onHoliday(n.d) ? "Lomalla" : holiday(n.d) ? "Suljettu tänään (pyhä)" : "Suljettu") + " · avaamme " + when + " klo " + fmt(q[0]);
          break;
        }
      }
    }
    document.querySelectorAll("[data-status]").forEach(function (el) {
      el.classList.toggle("open", open);
      var t = el.querySelector("[data-status-text]"); if (t && txt) t.textContent = txt;
    });
    document.querySelectorAll("[data-hours] tr[data-d]").forEach(function (tr) {
      tr.classList.toggle("today", tr.getAttribute("data-d").split(" ").indexOf(String(n.w)) > -1);
    });
    document.querySelectorAll("[data-loma]").forEach(function (el) {
      var s = n.d.toISOString().slice(0, 10); el.hidden = !(lf && s <= lt);
    });
  }
  paint(); setInterval(paint, 60000);

  /* Rekisterinumero muotoon ABC-123 */
  document.querySelectorAll("[data-plate]").forEach(function (el) {
    el.addEventListener("blur", function () {
      var v = el.value.toUpperCase().replace(/\s+/g, ""), m = v.match(/^([A-ZÅÄÖ]{1,3})-?(\d{1,3})$/);
      el.value = m ? m[1] + "-" + m[2] : v;
    });
  });

  /* Lomake: avaa sähköpostin (data-to) tai WhatsAppin (data-wa) valmiilla viestillä */
  document.querySelectorAll("form[data-send]").forEach(function (f) {
    var box = f.querySelector("[data-msg]");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.querySelector("[name=_gotcha]") && f.querySelector("[name=_gotcha]").value) return;
      var bad = null;
      f.querySelectorAll("[required]").forEach(function (el) {
        var er = document.getElementById(el.getAttribute("aria-describedby"));
        var ok = el.value.trim() && (el.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()));
        el.setAttribute("aria-invalid", ok ? "false" : "true");
        if (er) er.textContent = ok ? "" : el.getAttribute("data-err");
        if (!ok && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      var lines = [];
      f.querySelectorAll("[data-label]").forEach(function (el) { if (el.value.trim()) lines.push(el.getAttribute("data-label") + ": " + el.value.trim()); });
      var plate = f.querySelector("[data-plate]"), subj = "Tarjouspyyntö" + (plate && plate.value ? " " + plate.value : "");
      if (f.getAttribute("data-wa")) {
        window.open("https://wa.me/" + f.getAttribute("data-wa") + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
      } else {
        window.location.href = "mailto:" + f.getAttribute("data-to") + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(lines.join("\n"));
        if (box) { box.hidden = false; box.textContent = "Sähköpostiohjelmasi avautui valmiilla viestillä. Lähetä viesti sieltä. Jos mitään ei avautunut, soita meille."; }
      }
    });
  });
})();
