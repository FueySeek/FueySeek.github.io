!(function () {
  function e() {
    document.dispatchEvent(new CustomEvent("studio-security-blocked"));
  }
  (document.addEventListener("contextmenu", function (t) {
    (t.preventDefault(), e());
  }),
    document.addEventListener(
      "keydown",
      function (t) {
        var n = String(t.key || "").toLowerCase(),
          o = t.ctrlKey || t.metaKey;
        ("f12" === n ||
          (o && t.shiftKey && -1 !== ["i", "j", "c", "k"].indexOf(n)) ||
          (o && "u" === n) ||
          (t.metaKey && t.altKey && -1 !== ["i", "j", "c"].indexOf(n))) &&
          (t.preventDefault(), t.stopPropagation(), e());
      },
      !0,
    ));
})();
