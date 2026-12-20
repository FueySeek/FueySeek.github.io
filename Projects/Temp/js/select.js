!(function () {
  var e = null;
  function t(t) {
    if (t._customDropdown) return t._customDropdown.wrap;
    var n = document.createElement("div");
    ((n.className = "dropdown"),
      t.parentNode && t.parentNode.insertBefore(n, t),
      t.classList.add("native-select-hidden"),
      (t.tabIndex = -1),
      t.setAttribute("aria-hidden", "true"),
      n.appendChild(t));
    var o = document.createElement("button");
    ((o.type = "button"),
      (o.className = "dropdown-trigger"),
      o.setAttribute("aria-haspopup", "listbox"),
      o.setAttribute("aria-expanded", "false"));
    var a = document.createElement("span");
    a.className = "dropdown-value";
    var r = document.createElement("span");
    ((r.className = "dropdown-caret"), o.appendChild(a), o.appendChild(r));
    var d = document.createElement("div");
    function l() {
      ((d.hidden = !0), o.setAttribute("aria-expanded", "false"), n.classList.remove("open"), e === c && (e = null));
    }
    function i() {
      o.disabled ||
        (e && e !== c && e.close(),
        (d.hidden = !1),
        o.setAttribute("aria-expanded", "true"),
        n.classList.add("open"),
        (e = c));
    }
    function s() {
      ((o.disabled = t.disabled),
        (d.textContent = ""),
        Array.prototype.forEach.call(t.options, function (e) {
          var n = document.createElement("button");
          ((n.type = "button"),
            (n.className = "dropdown-option"),
            n.setAttribute("role", "option"),
            n.setAttribute("data-value", e.value),
            (n.textContent = e.textContent));
          var a = e.value === t.value;
          (n.setAttribute("aria-selected", a ? "true" : "false"),
            a && n.classList.add("active"),
            e.disabled && (n.disabled = !0),
            n.addEventListener("click", function (n) {
              (n.stopPropagation(),
                (t.value = e.value),
                t.dispatchEvent(new Event("change", { bubbles: !0 })),
                s(),
                l(),
                o.focus());
            }),
            d.appendChild(n));
        }));
      var e = t.options[t.selectedIndex];
      a.textContent = e ? e.textContent : "";
    }
    ((d.className = "dropdown-menu"),
      d.setAttribute("role", "listbox"),
      (d.hidden = !0),
      n.appendChild(o),
      n.appendChild(d));
    var c = { wrap: n, trigger: o, menu: d, sync: s, close: l };
    return (
      o.addEventListener("click", function (e) {
        (e.stopPropagation(), d.hidden ? i() : l());
      }),
      o.addEventListener("keydown", function (e) {
        if ("ArrowDown" === e.key || "ArrowUp" === e.key) {
          (e.preventDefault(), d.hidden && i());
          var t = Array.prototype.slice.call(d.querySelectorAll(".dropdown-option:not(:disabled)"));
          if (!t.length) return;
          var n = d.querySelector(".dropdown-option.active"),
            o = n ? t.indexOf(n) : -1;
          ("ArrowDown" === e.key && (o = (o + 1) % t.length),
            "ArrowUp" === e.key && (o = (o - 1 + t.length) % t.length),
            t[o].focus());
        }
        "Escape" === e.key && (e.stopPropagation(), l());
      }),
      d.addEventListener("keydown", function (e) {
        var t = Array.prototype.slice.call(d.querySelectorAll(".dropdown-option:not(:disabled)"));
        if (t.length) {
          var n = t.indexOf(document.activeElement);
          ("ArrowDown" === e.key && (e.preventDefault(), t[(n + 1) % t.length].focus()),
            "ArrowUp" === e.key && (e.preventDefault(), t[(n - 1 + t.length) % t.length].focus()),
            "Home" === e.key && (e.preventDefault(), t[0].focus()),
            "End" === e.key && (e.preventDefault(), t[t.length - 1].focus()),
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), l(), o.focus()));
        }
      }),
      document.addEventListener("click", function (e) {
        n.contains(e.target) || l();
      }),
      (n._dropdown = c),
      (t._customDropdown = c),
      new MutationObserver(s).observe(t, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["selected", "disabled", "label"],
      }),
      s(),
      n
    );
  }
  ((window.enhanceSelect = t),
    (window.enhanceAllSelects = function (e) {
      Array.prototype.forEach.call((e || document).querySelectorAll("select"), t);
    }));
})();
