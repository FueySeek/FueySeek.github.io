!(function () {
  var API_BASE = (window.MAIN_CONFIG && window.MAIN_CONFIG.apiBase) || "https://api.github.com";
  var RAW_BASE =
    (window.MAIN_CONFIG && window.MAIN_CONFIG.rawBase) ||
    (window.MAIN_CONFIG && window.MAIN_CONFIG.apiBase
      ? window.MAIN_CONFIG.apiBase.replace(/\/+$/, "") + "/raw"
      : "https://raw.githubusercontent.com");
  function t(t, e) {
    var r = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    return (t && (r.Authorization = "Bearer " + t), e && (r["Content-Type"] = "application/json"), r);
  }
  function e(t) {
    return String(t).split("/").map(encodeURIComponent).join("/");
  }
  async function r(t) {
    var e = await t.text(),
      r = e;
    try {
      var a = JSON.parse(e);
      a && a.message && (r = a.message);
    } catch (t) {}
    return String(r || e || t.statusText).slice(0, 180);
  }
  window.StudioGitHub = {
    readFile: async function (a, o, n, s) {
      var i = API_BASE + "/repos/" + a + "/contents/" + e(n) + "?t=" + Date.now();
      s && (i += "&ref=" + encodeURIComponent(s));
      var c = await fetch(i, { headers: t(o), cache: "no-store" });
      if (404 === c.status) return null;
      if (!c.ok) throw new Error("读取组织仓库失败：" + c.status + " " + (await r(c)));
      var h = await c.json();
      if (!h || !h.content) throw new Error("组织仓库中的数据为空");
      for (var w = atob(String(h.content).replace(/\s/g, "")), u = new Uint8Array(w.length), f = 0; f < w.length; f++)
        u[f] = w.charCodeAt(f);
      return { text: new TextDecoder().decode(u), sha: h.sha };
    },
    rawFile: async function (t, r, a, o) {
      var n =
          RAW_BASE +
          "/" +
          t +
          "/" +
          encodeURIComponent(a || "main") +
          "/" +
          e(o) +
          "?t=" +
          Date.now(),
        s = {};
      r && (s.Authorization = "Bearer " + r);
      var i = await fetch(n, { headers: s, cache: "no-store" });
      if (!i.ok) throw new Error("读取组织仓库失败：" + i.status);
      return i.text();
    },
    writeFile: async function (a, o, n, s, i) {
      if (!o) throw new Error("缺少 GitHub Token");
      for (
        var c = API_BASE + "/repos/" + a + "/contents/" + e(n),
          h = new TextEncoder().encode(s),
          w = "",
          u = 0;
        u < h.length;
        u++
      )
        w += String.fromCharCode(h[u]);
      for (var f = btoa(w), p = t(o, !0), d = 0; d < 3; d++) {
        var g = await fetch(c + "?t=" + Date.now(), { headers: t(o), cache: "no-store" }),
          v = null;
        if (g.ok) {
          var l = await g.json();
          l && l.sha && (v = l.sha);
        } else if (404 !== g.status) throw new Error("读取组织仓库失败：" + g.status + " " + (await r(g)));
        var m = { message: i, content: f };
        v && (m.sha = v);
        var E = await fetch(c, { method: "PUT", headers: p, body: JSON.stringify(m) });
        if (E.ok) return !0;
        var b = await r(E);
        if (!((409 === E.status || (422 === E.status && /sha|conflict/i.test(b))) && d < 2))
          throw new Error("写入组织仓库失败：" + E.status + " " + b);
        await new Promise(function (t) {
          setTimeout(t, 150 * (d + 1));
        });
      }
      throw new Error("写入失败：仓库内容发生冲突，请重试");
    },
    deleteFile: async function (a, o, n, s) {
      if (!o) throw new Error("缺少 GitHub Token");
      var i = API_BASE + "/repos/" + a + "/contents/" + e(n),
        c = await fetch(i, { headers: t(o), cache: "no-store" });
      if (404 === c.status) return !1;
      if (!c.ok) throw new Error("读取组织仓库失败：" + c.status + " " + (await r(c)));
      var h = await c.json(),
        w = await fetch(i, {
          method: "DELETE",
          headers: t(o, !0),
          body: JSON.stringify({ message: s, sha: h.sha }),
        });
      if (!w.ok) throw new Error("清理旧数据失败：" + w.status + " " + (await r(w)));
      return !0;
    },
    repoInfo: async function (e, a) {
      var o = await fetch(API_BASE + "/repos/" + e, { headers: t(a), cache: "no-store" });
      if (404 === o.status) throw new Error("仓库不存在或当前令牌无权访问");
      if (401 === o.status || 403 === o.status) throw new Error("GitHub Token 无效或没有仓库权限");
      if (!o.ok) throw new Error("检查仓库失败：" + o.status + " " + (await r(o)));
      return o.json();
    },
    encodePath: e,
  };
})();
