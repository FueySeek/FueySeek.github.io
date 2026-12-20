!(function () {
  var e = window.MAIN_CONFIG.owner,
    t = window.MAIN_CONFIG.repo,
    n = window.MAIN_CONFIG.token,
    r = e + "/" + t,
    i = n || (window.MAIN_CONFIG.apiBase ? "proxy" : ""),
    a = "main",
    o = "studio-theme",
    d = "js/data/organizational_list.js",
    s = "js/data/website_administrator.js",
    u = "js/data/default_organization.js",
    l = "js/data/organization/",
    m = window.StudioGitHub,
    c = Ce({}),
    p = {},
    g = { agreement: [], rules: [], bannedWords: [] },
    f = [],
    h = {},
    v = !1,
    y = 0,
    w = null,
    E = null,
    b = null,
    I = { tab: "programs", status: "" },
    A = "program",
    editTarget = null,
    confirmResolver = null,
    N = Promise.resolve(),
    B = null,
    C = !1,
    O = !1,
    S = null,
    x = document.getElementById("cards"),
    L = document.getElementById("empty"),
    T = document.getElementById("search"),
    k = document.getElementById("status"),
    R = document.getElementById("summary"),
    D = document.getElementById("addModal"),
    M = document.getElementById("addModalTitle"),
    P = document.getElementById("performerList"),
    z = document.getElementById("musicList"),
    j = document.getElementById("warningPanel"),
    _ = document.getElementById("warningList"),
    F = document.getElementById("warningCount"),
    q = document.getElementById("warningEmpty"),
    J = document.getElementById("uploadBtn"),
    V = document.getElementById("downloadBtn"),
    G = document.getElementById("toast"),
    Z = document.getElementById("authGate"),
    H = document.getElementById("appMain"),
    Q = document.getElementById("authActions"),
    U = document.getElementById("sessionActions"),
    W = document.getElementById("sessionBadge"),
    $ = document.getElementById("repoSettingsBtn"),
    K = document.getElementById("accountManageBtn"),
    Y = document.getElementById("orgSettingsBtn"),
    X = document.getElementById("primaryOrgBtn"),
    ee = document.getElementById("siteSettingsBtn"),
    te = document.getElementById("orgViewSwitcher"),
    ne = document.getElementById("orgViewSelect"),
    re = document.getElementById("loginOrganization"),
    ie = document.getElementById("loginModal"),
    ae = document.getElementById("registerModal"),
    oe = document.getElementById("rulesModal"),
    de = document.getElementById("orgDirectoryModal"),
    se = document.getElementById("repoModal"),
    ue = document.getElementById("accountModal"),
    le = document.getElementById("accountList"),
    me = document.getElementById("accountEmpty"),
    ce = document.getElementById("orgSettingsModal"),
    pe = document.getElementById("primaryOrgModal"),
    ge = document.getElementById("siteSettingsModal"),
    fe = document.getElementById("siteSettingsList"),
    he = document.getElementById("siteSettingsEmpty"),
    ve = document.getElementById("orgReviewPanel"),
    ye = document.getElementById("memberReviewPanel");
  function we(e, t, n) {
    var r = document.createElement(e);
    return (t && (r.className = t), null != n && "" !== n && (r.textContent = n), r);
  }
  function Ee(e) {
    if (!e) return "—";
    var t = new Date(e);
    if (isNaN(t.getTime())) return String(e);
    function n(e) {
      return e < 10 ? "0" + e : "" + e;
    }
    return (
      t.getFullYear() +
      "-" +
      n(t.getMonth() + 1) +
      "-" +
      n(t.getDate()) +
      " " +
      n(t.getHours()) +
      ":" +
      n(t.getMinutes())
    );
  }
  function be(e, t, n) {
    var r = t || "success";
    ((G.textContent = e),
      (G.className = "toast show " + r),
      clearTimeout(S),
      (S = setTimeout(function () {
        G.className = "toast " + r;
      }, n || 2800)));
  }
  function Ie(e) {
    return "过审" === e || "通过" === e || "接收" === e
      ? "过审"
      : "待审" === e || "待补充" === e
        ? "待审"
        : "未过审" === e || "驳回" === e || "拒收" === e
          ? "未过审"
          : "待审";
  }
  function Ae(e) {
    var t = Ie(e);
    return "过审" === t ? "ok" : "待审" === t ? "warn" : "bad";
  }
  function Ne(e, t) {
    return e.filter(function (e) {
      return Ie(e.status) === t;
    }).length;
  }
  function Be(e, t) {
    var n = we("div");
    return (
      n.appendChild(we("dt", "", e)),
      n.appendChild(
        we(
          "dd",
          "",
          (function (e) {
            return Array.isArray(e) ? (e.length ? e.join("、") : "—") : null == e || "" === e ? "—" : String(e);
          })(t),
        ),
      ),
      n
    );
  }
  function Ce(e) {
    var t = e && "object" == typeof e ? e : {};
    return (
      Array.isArray(t.organizations) || (t.organizations = []),
      Array.isArray(t.pendingOrganizations) || (t.pendingOrganizations = []),
      Array.isArray(t.history) || (t.history = []),
      t.organizations.forEach(function (e) {
        (e.file || (e.file = l + e.name + ".js"),
          Array.isArray(e.history) || (e.history = []),
          e.repoVerified &&
            (delete e.adminPassword, delete e.adminName, delete e.purpose, delete e.reviewNote, delete e.reviewText));
      }),
      t
    );
  }
  function Oe(e) {
    (Array.isArray(e.members) || (e.members = []),
      Array.isArray(e.pendingMembers) || (e.pendingMembers = []),
      Array.isArray(e.memberHistory) || (e.memberHistory = []),
      Array.isArray(e.programs) || (e.programs = []),
      Array.isArray(e.submissions) || (e.submissions = []),
      Array.isArray(e.warnings) || (e.warnings = []),
      Array.isArray(e.announcements) || (e.announcements = []),
      e.previewAccount && "object" == typeof e.previewAccount
        ? ((e.previewAccount.name = e.name),
          e.previewAccount.password || (e.previewAccount.password = "password"),
          (e.previewAccount.role = "preview"))
        : (e.previewAccount = { name: e.name, password: "password", role: "preview" }));
    var t = e.passwordRule && "object" == typeof e.passwordRule ? e.passwordRule : null,
      n = t && "string" == typeof t.suffix && "" !== t.suffix;
    return (
      t
        ? ((e.passwordRule.prefix = String(t.prefix || "")),
          (e.passwordRule.maxNumber = Number(t.maxNumber) || 40),
          n
            ? "000" === t.suffix
              ? ((e.passwordRule.suffix = "00"),
                (e.members || []).forEach(function (e) {
                  "string" == typeof e.password && /000$/.test(e.password) && (e.password = e.password.slice(0, -1));
                }))
              : (e.passwordRule.suffix = String(t.suffix))
            : ((e.passwordRule.suffix = "00"),
              (e.members || []).forEach(function (t) {
                "string" == typeof t.password &&
                  t.password &&
                  (/000$/.test(t.password)
                    ? (t.password = t.password.slice(0, -1))
                    : e.passwordRule.prefix && 0 === t.password.indexOf(e.passwordRule.prefix) && (t.password += "00"));
              })))
        : (e.passwordRule = { prefix: "", suffix: "00", maxNumber: 40 }),
      Array.isArray(e.registrationQuestions) || (e.registrationQuestions = []),
      e
    );
  }
  function Se(e) {
    return l + e + ".js";
  }
  function xe(e) {
    var t = String(e || "").trim();
    return (
      c.organizations.find(function (e) {
        return e.name === t && "已通过" === e.status;
      }) || null
    );
  }
  function Le(e, t) {
    return (
      Oe(e),
      (e.status = "已通过"),
      (e.file = Se(e.name)),
      (e.adminName = t.adminName || e.adminName),
      (e.adminPassword = t.adminPassword || e.adminPassword),
      (e.repoVerified = Boolean(t.repoVerified) || !0 === t.builtin),
      (e.builtin = !0 === t.builtin || !0 === e.builtin),
      (e.primary = !0 === t.primary || !0 === e.primary),
      (e.githubOwner = t.githubOwner || ""),
      (e.repoName = t.repoName || ""),
      (e.githubToken = t.githubToken || ""),
      (e.purpose = t.purpose || e.purpose),
      e
    );
  }
  function Te(e) {
    return !0 === e.builtin
      ? { repo: r, token: i, branch: a, main: !0 }
      : e.repoVerified && e.githubOwner && e.repoName && e.githubToken
        ? { repo: e.githubOwner + "/" + e.repoName, token: e.githubToken, branch: a }
        : null;
  }
  function ke(e, t) {
    var n = new Function("window", String(e) + "\nreturn window.ORGANIZATION_DATA;")({ ORGANIZATION_DATA: {} }) || {};
    if (!n[t.name]) throw new Error("组织仓库中的数据格式不正确");
    return Le(n[t.name], t);
  }
  async function Re(e, t) {
    var n = xe(e);
    if (!n) throw new Error("组织列表中不存在该组织");
    var o = h[e];
    if (n.builtin) {
      if (o) return Le(o, n);
      throw new Error("云端默认组织内容缺失，请稍后重试");
    }
    if (n.repoVerified)
      try {
        var d = await (async function (e) {
          var t = Te(e);
          if (!t) throw new Error("该组织尚未配置自己的数据仓库");
          var n = null;
          try {
            n = await m.rawFile(t.repo, t.token, t.branch, Se(e.name));
          } catch (e) {}
          var r = null;
          if (!n)
            try {
              var i = await m.readFile(t.repo, t.token, Se(e.name));
              i && (n = i.text);
            } catch (e) {
              r = e;
            }
          if (!n && r) throw new Error(r.message + "，请检查组织仓库 Token 与权限");
          if (!n) throw new Error("未找到该组织仓库中的组织数据");
          return ke(n, e);
        })(n);
        return ((h[e] = d), d);
      } catch (e) {
        if (o) return Le(o, n);
        throw e;
      }
    try {
      var s = await (async function (e) {
        var t = null;
        try {
          t = await m.rawFile(r, i, a, Se(e.name));
        } catch (e) {}
        if (!t)
          try {
            var n = await m.readFile(r, i, Se(e.name));
            n && (t = n.text);
          } catch (e) {}
        if (!t) throw new Error("没有可读取的组织数据");
        return ke(t, e);
      })(n);
      return ((h[e] = s), s);
    } catch (e) {
      if (o) return Le(o, n);
      throw new Error("该组织尚未配置自己的数据仓库");
    }
  }
  function De(e) {
    return Oe({
      name: e.name,
      purpose: e.purpose || "",
      adminName: e.adminName || "",
      adminPassword: e.adminPassword || "",
      status: "已通过",
      file: Se(e.name),
      createdAt: e.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reviewNote: e.reviewNote || "",
      repoVerified: !1,
      githubOwner: "",
      repoName: "",
      githubToken: "",
      reviewText: "",
      members: [],
      pendingMembers: [],
      memberHistory: [],
      programs: [],
      submissions: [],
      warnings: [],
      announcements: [],
      builtin: !0 === e.builtin,
      primary: !0 === e.primary,
      previewAccount: { name: e.name, password: "password", role: "preview" },
      passwordRule: { prefix: "", suffix: "00", maxNumber: 40 },
      registrationQuestions: [],
    });
  }
  function Me(e) {
    return (
      "window.ORGANIZATION_DATA = window.ORGANIZATION_DATA || {};\nwindow.ORGANIZATION_DATA[" +
      JSON.stringify(e.name) +
      "] = " +
      JSON.stringify(e, null, 2) +
      ";\n"
    );
  }
  function Pe() {
    var e = f
      .map(function (e) {
        return h[e];
      })
      .filter(Boolean);
    return "window.DEFAULT_ORGANIZATIONS = " + JSON.stringify(e, null, 2) + ";\n";
  }
  async function ze(e) {
    Oe(e);
    var t = Te(e);
    if (!t) throw new Error("请先为该组织配置独立的数据仓库");
    if (!i) throw new Error("尚未配置主系统仓库 Token，请在 index.html 顶部填写 MAIN_TOKEN");
    ((e.updatedAt = new Date().toISOString()),
      (h[e.name] = e),
      (window.ORGANIZATION_DATA = h),
      !0 === t.main
        ? await m.writeFile(r, i, u, Pe(), "更新默认组织数据")
        : await m.writeFile(t.repo, t.token, Se(e.name), Me(e), "更新组织数据"));
  }
  async function je() {
    if (!i) throw new Error("尚未配置主系统仓库 Token，请在 index.html 顶部填写 MAIN_TOKEN");
    ((c.updatedAt = new Date().toISOString()), (c.formatVersion = 2), (window.ORGANIZATIONAL_LIST = c));
    try {
      await m.writeFile(r, i, d, "window.ORGANIZATIONAL_LIST = " + JSON.stringify(c, null, 2) + ";\n", "更新组织列表");
    } catch (e) {
      if (/401|403|Bad credentials|无权限/.test(e && e.message ? e.message : ""))
        throw new Error("主系统仓库 Token 无效或无权限，请检查 index.html 顶部的 MAIN_TOKEN");
      throw e;
    }
  }
  function _e(e) {
    y++;
    var t = N.catch(function () {}).then(e),
      n = t.finally(function () {
        y = Math.max(0, y - 1);
      });
    return ((N = n.catch(function () {})), t);
  }
  function Fe() {
    return _e(qe);
  }
  async function qe() {
    if (!b) throw new Error("当前没有可保存的组织");
    await (async function () {
      if (!b) throw new Error("当前没有可保存的组织");
      await ze(b);
    })();
  }
  function Je(e) {
    return Object.prototype.hasOwnProperty.call(e, "reviewComment")
      ? String(e.reviewComment || "")
      : String(e.reason || "");
  }
  function Ve(e) {
    return Array.isArray(e.musicList) && e.musicList.length ? e.musicList.join("、") : e.music ? String(e.music) : "";
  }
  function Ge(e) {
    var t = [e.reviewNote || ""];
    return (
      (c.history || []).forEach(function (n) {
        n.organization === e.name && n.note && t.push(n.note);
      }),
      (e.members || []).forEach(function (e) {
        e.reviewNote && t.push(e.reviewNote);
      }),
      (e.pendingMembers || []).forEach(function (e) {
        e.reviewNote && t.push(e.reviewNote);
      }),
      (e.memberHistory || []).forEach(function (e) {
        e.note && t.push(e.note);
      }),
      (e.programs || []).forEach(function (e) {
        var n = Je(e);
        n && t.push(n);
      }),
      (e.submissions || []).forEach(function (e) {
        var n = Je(e);
        n && t.push(n);
      }),
      t
        .filter(function (e) {
          return "" !== String(e || "").trim();
        })
        .join("\n")
    );
  }
  function Ze() {
    return !(!E || !b) && ("websiteAdmin" === E.role || ("orgAdmin" === E.role && b.adminName === E.name));
  }
  function He() {
    return Ze() && Boolean(b && b.repoVerified);
  }
  function Qe() {
    return b ? ("programs" === I.tab ? b.programs || [] : b.submissions || []) : [];
  }
  function Ue() {
    var e = (b && b.programs) || [],
      t = (b && b.submissions) || [],
      n = [
        ["报名总数", e.length],
        ["报名过审", Ne(e, "过审")],
        ["报名待审", Ne(e, "待审")],
        ["报名未过审", Ne(e, "未过审")],
        ["投稿总数", t.length],
        ["投稿过审", Ne(t, "过审")],
        ["投稿未过审", Ne(t, "未过审")],
      ];
    ((R.textContent = ""),
      n.forEach(function (e) {
        var t = we("div", "stat");
        (t.appendChild(we("div", "num", e[1])), t.appendChild(we("div", "label", e[0])), R.appendChild(t));
      }));
  }
  function We() {
    var e = Qe(),
      t = [];
    (e.forEach(function (e) {
      var n = Ie(e.status);
      -1 === t.indexOf(n) && t.push(n);
    }),
      (k.textContent = ""));
    var n = we("option", "", "全部状态");
    ((n.value = ""),
      k.appendChild(n),
      t.forEach(function (e) {
        var t = we("option", "", e);
        ((t.value = e), k.appendChild(t));
      }),
      -1 === t.indexOf(I.status) && (I.status = ""),
      (k.value = I.status));
  }
  function $e(e) {
    var t = we("select", "review-select");
    return (
      ["未过审", "过审", "待审"].forEach(function (n) {
        var r = we("option", "", n);
        ((r.value = n), Ie(e.status) === n && (r.selected = !0), t.appendChild(r));
      }),
      t.addEventListener("change", function () {
        ((e.status = t.value),
          b && ((b.updatedAt = new Date().toISOString()), (window.ORGANIZATION_DATA = h)),
          Ue(),
          We(),
          Ye(),
          Fe()
            .then(function () {
              be("状态已改为：" + t.value + "，已上传至仓库");
            })
            .catch(function (e) {
              be("状态已改为：" + t.value + "，但上传失败：" + (e && e.message ? e.message : e), "error");
            }));
      }),
      enhanceSelect(t)
    );
  }
  function Ke(e) {
    var t = we("div", "review-opinion"),
      n = "reviewOpinion-" + String(e.no || "item") + "-" + Math.random().toString(36).slice(2, 7),
      r = we("label", "", "审核意见");
    r.htmlFor = n;
    var i = document.createElement("textarea");
    ((i.id = n),
      (i.maxLength = 500),
      (i.rows = 2),
      (i.placeholder = "填写审核意见，保存后所有人可见"),
      (i.value = Je(e)));
    var a = we("div", "review-opinion-actions"),
      o = we("button", "btn primary", "保存审核意见");
    return (
      (o.type = "button"),
      o.addEventListener("click", function () {
        if (He()) {
          var t = i.value.trim();
          t.length > 500
            ? be("审核意见不能超过 500 字", "error")
            : Object.prototype.hasOwnProperty.call(e, "reviewComment") && String(e.reviewComment || "") === t
              ? be("审核意见没有变化", "warn")
              : ((e.reviewComment = t),
                b && (b.updatedAt = new Date().toISOString()),
                Ye(),
                Fe()
                  .then(function () {
                    be("审核意见已保存并上传至仓库");
                  })
                  .catch(function (e) {
                    be("审核意见已保存，但上传失败：" + (e && e.message ? e.message : e), "error");
                  }));
        } else be("只有管理员可以填写审核意见", "error");
      }),
      a.appendChild(o),
      t.appendChild(r),
      t.appendChild(i),
      t.appendChild(a),
      t
    );
  }
  function askConfirm(e, t) {
    var n = document.getElementById("confirmModal"),
      r = document.getElementById("confirmMessage"),
      i = document.getElementById("confirmTitle"),
      a = document.getElementById("confirmOkBtn"),
      o = document.getElementById("confirmCancelBtn");
    return new Promise(function (s) {
      (confirmResolver = s),
        (i.textContent = (t && t.title) || "确认操作"),
        (r.textContent = e || "确认操作？"),
        (a.textContent = (t && t.okText) || "确定"),
        (a.className = "btn " + (t && t.danger ? "review-reject" : "primary")),
        (o.textContent = (t && t.cancelText) || "取消"),
        (n.hidden = !1),
        setTimeout(function () {
          o.focus();
        }, 0);
    });
  }
  function closeConfirm(e) {
    var t = document.getElementById("confirmModal");
    t.hidden = !0;
    var n = confirmResolver;
    (confirmResolver = null), n && n(e);
  }
  function editEntry(e, t) {
    if (!He()) return be("只有管理员可以编辑名单", "error");
    A = "program" === t ? "program" : "submission";
    editTarget = e;
    M.textContent = "program" === A ? "编辑报名" : "编辑投稿";
    Array.prototype.forEach.call(document.querySelectorAll("[data-program-field]"), function (e) {
      e.hidden = "program" !== A;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-submission-field]"), function (e) {
      e.hidden = "submission" !== A;
    });
    document.getElementById("addForm").reset();
    document.getElementById("addTitle").value = "program" === A ? e.title || "" : "";
    document.getElementById("addTopic").value = "submission" === A ? e.topic || "" : "";
    document.getElementById("addCategory").value = "submission" === A ? e.category || "" : "";
    document.getElementById("addContent").value = e.content || "";
    document.getElementById("addTransition").value = "program" === A ? e.transition || "" : "";
    document.getElementById("addRemark").value = "program" === A ? e.remark || "" : "";
    document.getElementById("originalConfirm").checked = !0;
    P.textContent = "";
    var n = String(("program" === A ? e.name || e.applicant : e.applicant) || "")
      .split("、")
      .map(function (e) {
        return e.trim();
      })
      .filter(Boolean);
    n.length || n.push("");
    n.forEach(function (e) {
      var t = ut();
      t.querySelector(".performer-name").value = e;
      P.appendChild(t);
    });
    z.textContent = "";
    var r = Array.isArray(e.musicList) && e.musicList.length ? e.musicList : e.music ? [e.music] : [""];
    r.forEach(function (e) {
      z.appendChild(mt(e));
    });
    D.hidden = !1;
    var i = document.getElementById("program" === A ? "addTitle" : "addTopic");
    setTimeout(function () {
      i.focus();
    }, 0);
  }
  async function deleteEntry(e, t) {
    if (!He()) return be("只有管理员可以删除名单", "error");
    var n = "program" === t ? "programs" : "submissions";
    if (!b || !Array.isArray(b[n])) return;
    var r = b[n].indexOf(e);
    if (-1 === r) return;
    if (
      !(await askConfirm("确定删除“" + (e.title || e.topic || "未命名") + "”吗？删除后会自动上传到仓库。", {
        title: "删除名单",
        okText: "删除",
        danger: !0,
      }))
    )
      return;
    b[n].splice(r, 1);
    b.updatedAt = new Date().toISOString();
    window.ORGANIZATION_DATA = h;
    Ue();
    We();
    Ye();
    be("已删除 " + (e.no || "") + "，正在上传至仓库...");
    Fe()
      .then(function () {
        be("已删除 " + (e.no || "") + " 并已上传至仓库");
      })
      .catch(function (e) {
        be("已删除，但上传失败：" + (e && e.message ? e.message : e), "error");
      });
  }
  function entryAdminActions(e, t) {
    if (!He()) return null;
    var n = we("div", "card-admin-actions"),
      r = we("button", "btn", "编辑"),
      i = we("button", "btn review-reject", "删除");
    r.type = "button";
    i.type = "button";
    r.addEventListener("click", function () {
      editEntry(e, t);
    });
    i.addEventListener("click", function () {
      deleteEntry(e, t);
    });
    n.appendChild(r);
    n.appendChild(i);
    return n;
  }
  function Ye() {
    if (!b) return ((x.textContent = ""), (L.hidden = !1), void (L.textContent = "当前账号暂无所属组织"));
    var e = T.value.trim().toLowerCase(),
      t = Qe().filter(function (t) {
        return !((I.status && Ie(t.status) !== I.status) || (e && -1 === JSON.stringify(t).toLowerCase().indexOf(e)));
      });
    ((x.textContent = ""),
      t.forEach(function (e) {
        x.appendChild(
          "programs" === I.tab
            ? (function (e) {
                var t = we("article", "card"),
                  n = we("div", "card-head");
                (n.appendChild(we("span", "no", e.no || "")), n.appendChild(we("h3", "", e.title || "未命名节目")));
                var r = we("div", "head-right");
                (r.appendChild(we("span", "pill " + Ae(e.status), Ie(e.status))),
                  He() && r.appendChild($e(e)),
                  n.appendChild(r),
                  t.appendChild(n));
                var i = we("dl", "fields");
                (i.appendChild(Be("报名人", e.applicant)),
                  i.appendChild(Be("姓名", e.name)),
                  i.appendChild(Be("内容", e.content)),
                  i.appendChild(Be("过场方式", e.transition)),
                  i.appendChild(Be("音乐", Ve(e))),
                  i.appendChild(Be("原创确认", e.originalConfirmed ? "已确认本人亲自创作" : "—")),
                  i.appendChild(Be("备注", e.remark)),
                  i.appendChild(Be("提交时间", Ee(e.submittedAt))),
                  t.appendChild(i));
                var a = Je(e);
                a && !He() && t.appendChild(we("p", "reason", "审核意见：" + a));
                He() && t.appendChild(Ke(e));
                var o = entryAdminActions(e, "program");
                o && t.appendChild(o);
                return t;
              })(e)
            : (function (e) {
                var t = we("article", "card"),
                  n = we("div", "card-head");
                (n.appendChild(we("span", "no", e.no || "")), n.appendChild(we("h3", "", e.topic || "未命名投稿")));
                var r = we("div", "head-right");
                (r.appendChild(we("span", "pill " + Ae(e.status), Ie(e.status))),
                  He() && r.appendChild($e(e)),
                  n.appendChild(r),
                  t.appendChild(n));
                var i = we("dl", "fields");
                (i.appendChild(Be("投稿人", e.applicant)),
                  i.appendChild(Be("类别", e.category)),
                  i.appendChild(Be("原创确认", e.originalConfirmed ? "已确认本人亲自创作" : "—")),
                  i.appendChild(Be("提交时间", Ee(e.submittedAt))),
                  t.appendChild(i),
                  e.content && t.appendChild(we("p", "submission-content", e.content)));
                var a = Je(e);
                a && !He() && t.appendChild(we("p", "reason", "审核意见：" + a));
                He() && t.appendChild(Ke(e));
                var o = entryAdminActions(e, "submission");
                o && t.appendChild(o);
                return t;
              })(e),
        );
      }),
      (L.hidden = t.length > 0),
      0 === t.length && (L.textContent = "没有匹配的内容"));
  }
  function Xe(e) {
    ((I.tab = e),
      (I.status = ""),
      document.getElementById("tab-programs").classList.toggle("active", "programs" === e),
      document.getElementById("tab-submissions").classList.toggle("active", "submissions" === e),
      (document.getElementById("addBtn").textContent = "programs" === e ? "添加报名" : "添加投稿"),
      We(),
      Ye());
  }
  function et() {
    return (E && b && Ze() && b.warnings) || [];
  }
  function tt() {
    var e = et();
    ((F.textContent = e.length),
      (_.textContent = ""),
      e.forEach(function (e) {
        var t = we("div", "warning-item"),
          n = we("div", "warning-meta");
        (n.appendChild(we("span", "pill bad", e.category || "违规内容")),
          n.appendChild(we("span", "", "提交人：" + (e.applicant || "未填写"))),
          n.appendChild(we("span", "", Ee(e.createdAt))),
          t.appendChild(n),
          t.appendChild(we("div", "warning-title", (e.title || "未填写") + " · " + (e.field || "内容"))),
          t.appendChild(we("p", "warning-excerpt", "命中词：" + (e.word || "—") + "\n" + (e.excerpt || ""))),
          _.appendChild(t));
      }),
      (q.hidden = e.length > 0),
      (document.getElementById("clearWarningsBtn").hidden = 0 === e.length));
  }
  async function clearWarnings() {
    if (!He()) return be("只有管理员可以清除违规记录", "error");
    if (!b || !Array.isArray(b.warnings) || !b.warnings.length) return be("当前没有违规警告", "warn");
    if (
      !(await askConfirm("确定一键清除全部违规警告吗？清除后会自动上传到仓库。", {
        title: "清除违规警告",
        okText: "一键清除",
        danger: !0,
      }))
    )
      return;
    var oldWarnings = b.warnings;
    b.warnings = [];
    b.updatedAt = new Date().toISOString();
    window.ORGANIZATION_DATA = h;
    tt();
    be("已清除全部违规警告，正在上传至仓库...");
    try {
      await Fe();
      be("已清除全部违规警告并已上传至仓库");
    } catch (err) {
      b.warnings = oldWarnings;
      tt();
      be("清除违规警告失败：" + (err && err.message ? err.message : err), "error");
    }
  }
  function orgAnnouncements() {
    return b && Array.isArray(b.announcements) ? b.announcements : [];
  }
  function renderAnnouncements() {
    var e = document.getElementById("announcementList"),
      t = document.getElementById("announcementEmpty"),
      n = document.getElementById("announcementForm"),
      a = orgAnnouncements();
    e.textContent = "";
    a.forEach(function (t) {
      var n = we("article", "announcement-item"),
        r = we("div", "announcement-head");
      r.appendChild(we("h3", "", t.title || "组织公告"));
      if (He()) {
        var i = we("button", "btn review-reject announcement-delete", "删除");
        i.type = "button";
        i.addEventListener("click", function () {
          deleteAnnouncement(t);
        });
        r.appendChild(i);
      }
      n.appendChild(r);
      n.appendChild(we("div", "announcement-meta", (t.author ? "发布人：" + t.author + " · " : "") + Ee(t.createdAt)));
      n.appendChild(we("p", "announcement-content", t.content || ""));
      e.appendChild(n);
    });
    t.hidden = a.length > 0;
    n.hidden = !He();
  }
  function openAnnouncements(e) {
    if (!E || !b) return be("请先登录", "error");
    if (e && !orgAnnouncements().length) return;
    renderAnnouncements();
    document.getElementById("announcementModal").hidden = !1;
  }
  async function deleteAnnouncement(e) {
    if (!He()) return be("只有管理员可以删除公告", "error");
    if (
      !(await askConfirm("确定删除公告“" + (e.title || "组织公告") + "”吗？删除后会自动上传到仓库。", {
        title: "删除公告",
        okText: "删除",
        danger: !0,
      }))
    )
      return;
    var t = orgAnnouncements(),
      n = t.indexOf(e);
    if (-1 === n) return;
    t.splice(n, 1);
    b.updatedAt = new Date().toISOString();
    window.ORGANIZATION_DATA = h;
    renderAnnouncements();
    be("已删除公告，正在上传至仓库...");
    try {
      await Fe();
      be("已删除公告并已上传至仓库");
    } catch (err) {
      t.splice(n, 0, e);
      renderAnnouncements();
      be("删除公告失败：" + (err && err.message ? err.message : err), "error");
    }
  }
  function nt() {
    var e = document.getElementById("orgDirectoryList"),
      t = document.getElementById("orgDirectoryEmpty"),
      n = c.organizations.filter(function (e) {
        return "已通过" === e.status;
      });
    ((e.textContent = ""),
      n.forEach(function (t) {
        var n = we("div", "directory-item");
        (n.appendChild(we("h3", "", t.name)),
          n.appendChild(we("p", "directory-text", t.purpose || "暂无组织用途说明")));
        var r = we("div", "directory-meta");
        (r.appendChild(we("span", "", "管理员：" + (t.adminName || "未填写"))),
          r.appendChild(we("span", "", t.repoVerified ? "独立仓库已连接" : "等待管理员配置独立仓库")),
          n.appendChild(r));
        e.appendChild(n);
      }),
      (t.hidden = n.length > 0));
  }
  function rt() {
    var e = Boolean(E);
    ((Z.hidden = e),
      (H.hidden = !e),
      (Q.hidden = e),
      (U.hidden = !e),
      e
        ? ((W.textContent = E.label + " · " + E.name), (document.getElementById("orgDirectoryBtn").hidden = !1))
        : (W.textContent = ""));
    var t,
      n,
      r,
      i,
      a,
      o = Ze(),
      d = He(),
      s = Boolean(b && b.repoVerified),
      u = e && "websiteAdmin" === E.role;
    ((J.hidden = !d),
      (V.hidden = !o),
      ($.hidden = !(o && b && !0 !== b.builtin)),
      (K.hidden = !(o && s)),
      (Y.hidden = !(o && s)),
      (X.hidden = !(o && s && b && !0 === b.primary)),
      (ee.hidden = !u),
      (te.hidden = !u),
      (document.getElementById("addBtn").hidden = !e || "preview" === E.role),
      (j.hidden = !d),
      (ye.hidden = !d),
      (ve.hidden = !u),
      u
        ? ((t = b ? b.name : ""),
          (ne.textContent = ""),
          c.organizations
            .filter(function (e) {
              return "已通过" === e.status;
            })
            .forEach(function (e) {
              var t = we("option", "", e.name);
              ((t.value = e.name), ne.appendChild(t));
            }),
          t &&
            Array.prototype.some.call(ne.options, function (e) {
              return e.value === t;
            }) &&
            (ne.value = t))
        : (ne.textContent = ""),
      Ue(),
      We(),
      Ye(),
      tt(),
      (n = document.getElementById("orgPendingList")),
      (r = document.getElementById("orgPendingEmpty")),
      (i = document.getElementById("orgPendingCount")),
      (a = E && "websiteAdmin" === E.role ? c.pendingOrganizations : []),
      (i.textContent = a.length),
      (n.textContent = ""),
      a.forEach(function (e) {
        var t = we("div", "review-item");
        t.appendChild(we("h3", "", e.name || "未填写组织名称"));
        var r = we("div", "review-meta");
        (r.appendChild(we("span", "", "管理员：" + (e.adminName || "未填写"))),
          r.appendChild(we("span", "", "提交时间：" + Ee(e.createdAt))),
          t.appendChild(r),
          t.appendChild(we("p", "review-text", "组织用途：" + (e.purpose || "未填写"))));
        var i = we("div", "item-actions"),
          a = we("button", "btn review-approve", "通过并创建组织");
        ((a.type = "button"),
          a.addEventListener("click", function () {
            It(e.id, !0);
          }));
        var o = we("button", "btn review-reject", "拒绝");
        ((o.type = "button"),
          o.addEventListener("click", function () {
            It(e.id, !1);
          }),
          i.appendChild(a),
          i.appendChild(o),
          t.appendChild(i),
          n.appendChild(t));
      }),
      (r.hidden = a.length > 0),
      (function () {
        var e = document.getElementById("memberPendingList"),
          t = document.getElementById("memberPendingEmpty"),
          n = document.getElementById("memberPendingCount"),
          r = (b && He() && b.pendingMembers) || [];
        ((n.textContent = r.length),
          (e.textContent = ""),
          r.forEach(function (t) {
            var n = we("div", "review-item");
            n.appendChild(we("h3", "", (t.name || "未填写") + " · 编号 " + (t.memberNo || "未填写")));
            var r = we("div", "review-meta");
            (r.appendChild(we("span", "", "所属组织：" + (b ? b.name : ""))),
              r.appendChild(we("span", "", "提交时间：" + Ee(t.createdAt))),
              n.appendChild(r));
            var i = we("div", "item-actions"),
              a = we("button", "btn review-approve", "通过注册");
            ((a.type = "button"),
              a.addEventListener("click", function () {
                At(t.id, !0);
              }));
            var o = we("button", "btn review-reject", "拒绝");
            ((o.type = "button"),
              o.addEventListener("click", function () {
                At(t.id, !1);
              }),
              i.appendChild(a),
              i.appendChild(o),
              n.appendChild(i),
              e.appendChild(n));
          }),
          (t.hidden = r.length > 0));
      })(),
      nt());
  }
  async function it(e) {
    if (E && "websiteAdmin" === E.role) {
      var t = xe(e);
      if (t) {
        var n = null;
        try {
          n = await Re(e);
        } catch (e) {
          n = De(t);
        }
        ((b = Oe(n)),
          (I = { tab: "programs", status: "" }),
          (T.value = ""),
          rt(),
          be("正在查看组织：" + e, "success", 2e3));
      } else be("组织列表中不存在该组织", "error");
    }
  }
  function at() {
    return g;
  }
  function ot(e) {
    var t = String(e || "");
    return "function" == typeof t.normalize ? t.normalize("NFKC").toLowerCase() : t.toLowerCase();
  }
  function dt(e) {
    var t = e.querySelector(".performer-status");
    ((t.textContent = ""), (t.className = "hint performer-status"));
  }
  function st(e, t, n) {
    var r = e.querySelector(".performer-status");
    ((r.textContent = t), (r.className = "hint performer-status" + (n ? " " + n : "")));
  }
  function ut() {
    var e = we("div", "performer-row"),
      t = we("div", "performer-line"),
      n = document.createElement("input");
    ((n.type = "text"),
      (n.className = "performer-name"),
      (n.placeholder = "输入表演者姓名"),
      (n.autocomplete = "off"),
      n.setAttribute("aria-label", "表演者姓名"));
    var r = we("button", "btn performer-add", "+");
    ((r.type = "button"), (r.title = "添加表演者"), r.setAttribute("aria-label", "添加表演者"));
    var i = we("button", "btn performer-remove", "×");
    ((i.type = "button"), (i.title = "移除表演者"), i.setAttribute("aria-label", "移除表演者"));
    var a = we("div", "hint performer-status");
    return (
      a.setAttribute("aria-live", "polite"),
      r.addEventListener("click", function () {
        var t = ut();
        (e.parentNode.insertBefore(t, e.nextSibling), t.querySelector(".performer-name").focus());
      }),
      i.addEventListener("click", function () {
        if (1 === P.children.length) return ((n.value = ""), dt(e), void n.focus());
        e.remove();
      }),
      n.addEventListener("input", function () {
        dt(e);
      }),
      t.appendChild(n),
      t.appendChild(r),
      t.appendChild(i),
      e.appendChild(t),
      e.appendChild(a),
      e
    );
  }
  function lt() {
    ((P.textContent = ""), P.appendChild(ut()));
  }
  function mt(e) {
    var t = we("div", "music-row"),
      n = we("div", "music-line"),
      r = document.createElement("input");
    ((r.type = "text"),
      (r.className = "music-input"),
      (r.placeholder = "输入歌曲名称、伴奏或版本"),
      (r.autocomplete = "off"),
      (r.value = e || ""),
      r.setAttribute("aria-label", "音乐名称"));
    var i = we("button", "btn performer-remove", "×");
    return (
      (i.type = "button"),
      (i.title = "移除这首音乐"),
      i.setAttribute("aria-label", "移除音乐"),
      i.addEventListener("click", function () {
        if (1 === z.children.length) return ((r.value = ""), void r.focus());
        t.remove();
      }),
      n.appendChild(r),
      n.appendChild(i),
      t.appendChild(n),
      t
    );
  }
  async function ct() {
    ((ae.hidden = !0),
      (function () {
        var e = re.value;
        ((re.textContent = ""),
          c.organizations
            .filter(function (e) {
              return "已通过" === e.status;
            })
            .forEach(function (e) {
              var t = we("option", "", e.name);
              ((t.value = e.name), re.appendChild(t));
            }));
        var t = Array.prototype.map.call(re.options, function (e) {
          return e.value;
        });
        e && -1 !== t.indexOf(e)
          ? (re.value = e)
          : b && -1 !== t.indexOf(b.name)
            ? (re.value = b.name)
            : t.length && (re.value = t[0]);
      })(),
      (ie.hidden = !1),
      (document.getElementById("loginPassword").value = ""),
      setTimeout(function () {
        document.getElementById("loginUsername").focus();
      }, 0));
  }
  function pt(e) {
    var t = "organization" !== e;
    (document.getElementById("registerPersonalTab").classList.toggle("active", t),
      document.getElementById("registerOrganizationTab").classList.toggle("active", !t),
      (document.getElementById("personalRegisterPanel").hidden = !t),
      (document.getElementById("organizationRegisterPanel").hidden = t));
  }
  function gt(e) {
    ((ie.hidden = !0),
      (ae.hidden = !1),
      pt(e || "personal"),
      setTimeout(function () {
        document.getElementById("organization" === e ? "regOrgRegisterName" : "regUserName").focus();
      }, 0));
  }
  function ft() {
    ((E = null),
      (b = null),
      (I = { tab: "programs", status: "" }),
      (ie.hidden = !0),
      (ae.hidden = !0),
      (D.hidden = !0),
      (se.hidden = !0),
      (ue.hidden = !0),
      (ce.hidden = !0),
      (ge.hidden = !0),
      (pe.hidden = !0),
      rt());
  }
  function ht(e, t, n) {
    var r = e.textContent;
    return (
      (e.disabled = !0),
      (e.textContent = t),
      Promise.resolve()
        .then(n)
        .finally(function () {
          ((e.disabled = !1), (e.textContent = r));
        })
    );
  }
  function vt(e) {
    return String(e || "")
      .trim()
      .toLocaleLowerCase();
  }
  function yt(e) {
    var t = document.getElementById("regQuestionsField"),
      n = document.getElementById("regQuestionsList");
    n.textContent = "";
    var r = e && Array.isArray(e.registrationQuestions) ? e.registrationQuestions : [];
    ((t.hidden = 0 === r.length),
      r.forEach(function (e, t) {
        var r = we("div", "question-item"),
          i = we("label", "", t + 1 + ". " + (e.question || "")),
          a = document.createElement("input");
        ((a.type = "text"),
          (a.className = "reg-question-answer"),
          (a.dataset.index = String(t)),
          (a.autocomplete = "off"),
          a.setAttribute("aria-label", e.question || "注册问题" + (t + 1)),
          r.appendChild(i),
          r.appendChild(a),
          n.appendChild(r));
      }));
  }
  function wt(e) {
    var t = document.getElementById("regPasswordHint");
    if (!e || !e.passwordRule || !String(e.passwordRule.prefix || ""))
      return ((t.textContent = e ? "该组织未设置默认密码前缀，请自行填写两次密码。" : ""), void (t.className = "hint"));
    var n = String(e.passwordRule.prefix),
      r = String(e.passwordRule.suffix || "00");
    ((t.textContent =
      "该组织默认密码为：" + n + " + 注册编号 + " + r + "（编号上限 " + (e.passwordRule.maxNumber || 40) + "）"),
      (t.className = "hint"));
    var i = document.getElementById("regMemberNo").value.trim();
    if (/^\d+$/.test(i)) {
      var a = n + i + r;
      ((document.getElementById("regPassword").value = a), (document.getElementById("regPasswordConfirm").value = a));
    }
  }
  function Et() {
    ((B = null), yt(null), (document.getElementById("regPasswordHint").textContent = ""));
  }
  async function bt(e) {
    var t = document.getElementById("regOrgName").value.trim(),
      n = document.getElementById("regOrgStatus");
    if (!t) return ((n.textContent = "请输入组织名称"), (n.className = "hint bad"), null);
    e && ((n.textContent = "正在检查组织列表并连接该组织的独立仓库..."), (n.className = "hint"));
    try {
      var r = await Re(t),
        i = B && B.name === r.name;
      return (
        (B = r),
        i || yt(r),
        wt(r),
        (n.textContent = "已找到组织：" + t + "（管理员：" + r.adminName + "），可以继续注册"),
        (n.className = "hint ok"),
        r
      );
    } catch (e) {
      var a = xe(t);
      return (
        a && !a.repoVerified
          ? (n.textContent = "该组织已存在，但尚未配置独立的数据仓库，暂时无法提交个人注册。")
          : (n.textContent = "没有找到这个组织，请检查组织名称，或先注册组织并等待审核通过。"),
        (n.className = "hint bad"),
        Et(),
        null
      );
    }
  }
  async function It(e, t) {
    var n = c.pendingOrganizations.findIndex(function (t) {
      return t.id === e;
    });
    if (-1 !== n) {
      var a = c.pendingOrganizations[n],
        o = JSON.stringify(c),
        d = new Date().toISOString(),
        s = t ? "网站管理员审核通过组织注册申请" : "网站管理员拒绝组织注册申请";
      if (t) {
        if (xe(a.name)) return void be("该组织已经存在，请要求申请人更换组织名称", "error");
        try {
          if (await m.readFile(r, i, Se(a.name)))
            return void be("该组织名称已经存在，请拒绝申请并要求更换组织名称", "error");
        } catch (e) {
          return void be("检查组织列表失败，请稍后重试", "error");
        }
        c.organizations.push({
          name: a.name,
          purpose: a.purpose,
          adminName: a.adminName,
          adminPassword: a.adminPassword,
          status: "已通过",
          file: Se(a.name),
          repoVerified: !1,
          githubOwner: "",
          repoName: "",
          githubToken: "",
          reviewNote: s,
          reviewText: "",
          createdAt: a.createdAt,
          approvedAt: d,
        });
      }
      (c.pendingOrganizations.splice(n, 1),
        c.history.push({
          type: "organization",
          organization: a.name,
          action: t ? "通过" : "拒绝",
          at: d,
          note: s,
        }));
      try {
        (await _e(je),
          be(t ? "已通过组织注册，组织管理员登录后配置自己的数据仓库" : "已拒绝该组织的注册申请", "success", 4200));
      } catch (e) {
        var u = JSON.parse(o);
        (Object.keys(c).forEach(function (e) {
          delete c[e];
        }),
          Object.assign(c, u),
          (window.ORGANIZATIONAL_LIST = c),
          be("处理组织审核失败：" + (e && e.message ? e.message : e), "error"));
      }
      rt();
    }
  }
  async function At(e, t) {
    if (b && He()) {
      var n = b.pendingMembers.findIndex(function (t) {
        return t.id === e;
      });
      if (-1 !== n) {
        var r = b.pendingMembers[n],
          i = JSON.stringify(b),
          a = new Date().toISOString(),
          o = t ? "组织管理员审核通过个人注册" : "组织管理员拒绝个人注册";
        (b.pendingMembers.splice(n, 1),
          t &&
            b.members.push({
              name: r.name,
              memberNo: r.memberNo,
              password: r.password,
              role: "member",
              status: "已通过",
              reviewNote: o,
            }),
          b.memberHistory.push({
            name: r.name,
            memberNo: r.memberNo,
            action: t ? "通过" : "拒绝",
            at: a,
            note: o,
          }));
        try {
          (await _e(function () {
            return ze(b);
          }),
            be(t ? "已通过个人注册，该用户现在可以登录" : "已拒绝该用户的注册申请"));
        } catch (e) {
          (Object.keys(b).forEach(function (e) {
            delete b[e];
          }),
            Object.assign(b, JSON.parse(i)),
            be("处理个人审核失败：" + (e && e.message ? e.message : e), "error"));
        }
        rt();
      }
    }
  }
  function Nt() {
    var e = at();
    [
      [document.getElementById("agreementPanel"), e.agreement || []],
      [document.getElementById("rulesPanel"), e.rules || []],
    ].forEach(function (e) {
      var t = e[0];
      ((t.textContent = ""),
        e[1].forEach(function (e) {
          var n = we("section");
          (n.appendChild(we("h3", "", e.title || "")), n.appendChild(we("p", "", e.text || "")), t.appendChild(n));
        }));
    });
  }
  function Bt(e) {
    var t = "agreement" === e;
    (document.getElementById("agreementTab").classList.toggle("active", t),
      document.getElementById("rulesTab").classList.toggle("active", !t),
      (document.getElementById("agreementPanel").hidden = !t),
      (document.getElementById("rulesPanel").hidden = t));
  }
  function Ct(e) {
    document.documentElement.setAttribute("data-theme", e);
    document.getElementById("themeToggle").setAttribute("aria-label", "dark" === e ? "切换浅色模式" : "切换深色模式");
  }
  function Ot() {
    if (((le.textContent = ""), b && Ze() && b.repoVerified)) {
      var e = [];
      (e.push({ type: "admin", name: b.adminName, label: "组织管理员", password: b.adminPassword || "" }),
        e.push({
          type: "preview",
          name: b.previewAccount.name,
          label: "预览账户",
          password: b.previewAccount.password || "",
        }),
        (b.members || []).forEach(function (t) {
          e.push({
            type: "member",
            name: t.name,
            label: "组织成员" + (t.memberNo ? " · 编号 " + t.memberNo : ""),
            password: t.password || "",
          });
        }),
        e.forEach(function (e) {
          var t = we("div", "account-item"),
            n = we("div", "account-title");
          if ((n.appendChild(we("strong", "", e.label + " · " + e.name)), "member" === e.type)) {
            var a = we("div", "account-actions"),
              o = we("button", "btn review-reject account-delete-user", "删除用户");
            ((o.type = "button"),
              o.addEventListener("click", function () {
                !(async function (e) {
                  if (Ze() && b.repoVerified) {
                    if (
                      await askConfirm("确定从组织“" + b.name + "”删除用户“" + e + "”吗？", {
                        title: "删除用户",
                        okText: "删除",
                        danger: !0,
                      })
                    ) {
                      var t = (b.members || []).findIndex(function (t) {
                        return t.name === e;
                      });
                      if (-1 !== t) {
                        var n = JSON.stringify(b),
                          r = b.members.splice(t, 1)[0];
                        ((b.memberHistory = b.memberHistory || []),
                          b.memberHistory.push({
                            name: r.name,
                            memberNo: r.memberNo,
                            action: "删除用户",
                            at: new Date().toISOString(),
                            note: "管理员删除组织成员",
                          }));
                        try {
                          (await _e(function () {
                            return ze(b);
                          }),
                            be("已删除用户：" + e),
                            Ot(),
                            rt());
                        } catch (e) {
                          (Object.keys(b).forEach(function (e) {
                            delete b[e];
                          }),
                            Object.assign(b, JSON.parse(n)),
                            be("删除用户失败：" + (e && e.message ? e.message : e), "error"));
                        }
                      }
                    }
                  } else be("当前账户没有删除用户的权限", "error");
                })(e.name);
              }),
              a.appendChild(o),
              n.appendChild(a));
          }
          t.appendChild(n);
          var d = we("div", "account-password-row"),
            u = document.createElement("input");
          ((u.type = "text"),
            (u.className = "account-password-input"),
            (u.value = e.password),
            (u.autocomplete = "off"),
            (u.placeholder = "输入新密码"),
            u.setAttribute("aria-label", e.name + "的新密码"));
          var l = we("button", "btn primary account-save-password", "修改密码");
          ((l.type = "button"),
            l.addEventListener("click", function () {
              !(async function (e, t, n) {
                if (Ze() && b.repoVerified) {
                  var a = t.value;
                  if (!a || a.length < 4) be("新密码至少需要 4 位", "error");
                  else {
                    var o = JSON.stringify(b),
                      d = JSON.stringify(p),
                      u = "admin" === e.type && !0 === b.primary;
                    if ("admin" === e.type) b.adminPassword = a;
                    else if ("preview" === e.type) b.previewAccount.password = a;
                    else {
                      var l = (b.members || []).find(function (t) {
                        return t.name === e.name;
                      });
                      if (!l) return void be("没有找到该成员", "error");
                      l.password = a;
                    }
                    try {
                      (await ht(n, "保存中...", async function () {
                        if (
                          (await _e(function () {
                            return ze(b);
                          }),
                          u)
                        ) {
                          var e = Object.assign({}, p, { password: a, updatedAt: new Date().toISOString() }),
                            t = "window.WEBSITE_ADMINISTRATOR = " + JSON.stringify(e, null, 2) + ";\n";
                          (await m.writeFile(r, i, s, t, "更新网站管理员密码"),
                            (p = e),
                            (window.WEBSITE_ADMINISTRATOR = p));
                        }
                      }),
                        be("已修改 " + e.name + " 的密码"),
                        Ot());
                    } catch (e) {
                      (Object.keys(b).forEach(function (e) {
                        delete b[e];
                      }),
                        Object.assign(b, JSON.parse(o)),
                        (p = JSON.parse(d)),
                        (window.WEBSITE_ADMINISTRATOR = p),
                        be("修改密码失败：" + (e && e.message ? e.message : e), "error"));
                    }
                  }
                } else be("当前账户没有修改密码的权限", "error");
              })(e, u, l);
            }),
            d.appendChild(u),
            d.appendChild(l),
            t.appendChild(d),
            le.appendChild(t));
        }),
        (me.hidden = e.length > 0));
    } else me.hidden = !1;
  }
  function St() {
    Ze()
      ? b.repoVerified
        ? (Ot(), (ue.hidden = !1))
        : be("该组织尚未配置独立的数据仓库，暂时无法管理账户", "error")
      : be("只有管理员可以管理账户", "error");
  }
  function xt(e, t) {
    var n = we("div", "question-item"),
      r = we("div", "performer-line"),
      i = document.createElement("input");
    ((i.type = "text"),
      (i.className = "question-text"),
      (i.placeholder = "问题内容"),
      (i.value = e || ""),
      i.setAttribute("aria-label", "注册问题"));
    var a = document.createElement("input");
    ((a.type = "text"),
      (a.className = "question-answer"),
      (a.placeholder = "标准答案"),
      (a.value = t || ""),
      a.setAttribute("aria-label", "标准答案"));
    var o = we("button", "btn performer-remove", "×");
    return (
      (o.type = "button"),
      (o.title = "移除这个问题"),
      o.setAttribute("aria-label", "移除问题"),
      o.addEventListener("click", function () {
        n.remove();
      }),
      r.appendChild(i),
      r.appendChild(a),
      r.appendChild(o),
      n.appendChild(r),
      n
    );
  }
  function Lt() {
    if (((fe.textContent = ""), E && "websiteAdmin" === E.role)) {
      var e = c.organizations.filter(function (e) {
        return "已通过" === e.status;
      });
      (e.forEach(function (e) {
        var t = we("div", "directory-item");
        (t.appendChild(we("h3", "", e.name)),
          t.appendChild(we("p", "directory-text", e.repoVerified ? "已配置独立仓库" : "尚未配置独立仓库")));
        var n = we("div", "item-actions"),
          a = we("button", "btn site-manage-users", "管理成员 / 删除用户");
        ((a.type = "button"),
          a.addEventListener("click", async function () {
            ((b && b.name === e.name) || (await it(e.name)), (ge.hidden = !0), St());
          }));
        var o = we("button", "btn review-reject site-delete-org", "删除组织");
        ((o.type = "button"),
          o.addEventListener("click", function () {
            !(async function (e) {
              if (E && "websiteAdmin" === E.role) {
                var t = xe(e);
                if (t) {
                  if (
                    await askConfirm("确定删除组织“" + e + "”吗？该组织的独立仓库数据和成员数据也会删除，且无法恢复。", {
                      title: "删除组织",
                      okText: "删除",
                      danger: !0,
                    })
                  ) {
                    var n = JSON.stringify(c),
                      a = h[e] || null,
                      o = JSON.stringify(f);
                    try {
                      if (!0 === t.builtin)
                        ((f = f.filter(function (t) {
                          return t !== e;
                        })),
                          delete h[e],
                          await m.writeFile(r, i, u, Pe(), "删除默认组织数据"));
                      else if (t.repoVerified && t.githubOwner && t.repoName && t.githubToken)
                        await m.deleteFile(t.githubOwner + "/" + t.repoName, t.githubToken, Se(e), "删除组织数据");
                      else if (!t.builtin)
                        try {
                          await m.deleteFile(r, i, Se(e), "删除旧组织数据");
                        } catch (e) {}
                      var d = c.organizations.findIndex(function (t) {
                        return t.name === e;
                      });
                      if (
                        (c.organizations.splice(d, 1),
                        (c.history = c.history || []),
                        c.history.push({
                          type: "organization",
                          organization: e,
                          action: "删除",
                          at: new Date().toISOString(),
                          note: "网站管理员删除组织",
                        }),
                        await _e(je),
                        delete h[e],
                        b && b.name === e)
                      ) {
                        var s = c.organizations.find(function (e) {
                          return "已通过" === e.status;
                        });
                        if (((b = null), s))
                          try {
                            b = await Re(s.name);
                          } catch (e) {
                            b = De(s);
                          }
                        ((I = { tab: "programs", status: "" }), (T.value = ""));
                      }
                      (Lt(), rt(), be("已删除组织：" + e));
                    } catch (t) {
                      var l = JSON.parse(n);
                      (Object.keys(c).forEach(function (e) {
                        delete c[e];
                      }),
                        Object.assign(c, l),
                        (f = JSON.parse(o)),
                        a && (h[e] = a),
                        (window.ORGANIZATIONAL_LIST = c),
                        be("删除组织失败：" + (t && t.message ? t.message : t), "error"));
                    }
                  }
                } else be("组织列表中不存在该组织", "error");
              } else be("只有网站管理员可以删除组织", "error");
            })(e.name);
          }),
          n.appendChild(a),
          n.appendChild(o),
          t.appendChild(n),
          fe.appendChild(t));
      }),
        (he.hidden = e.length > 0));
    } else he.hidden = !1;
  }
  function Tt(e, t) {
    return new Function("window", String(e) + "\nreturn window." + t + ";")({});
  }
  function kt(e, t) {
    var n = document.getElementById("cloudStatus");
    ((n.textContent = e || ""), (n.className = "cloud-status" + (t ? " bad" : "")));
  }
  function Rt(e) {
    ["gateLoginBtn", "gateRegisterBtn", "headerLoginBtn", "headerRegisterBtn"].forEach(function (t) {
      document.getElementById(t).disabled = !e;
    });
  }
  async function Dt(e) {
    if (v) return !1;
    if (!e && y > 0) return !1;
    if (!i)
      return (
        e &&
          (kt("尚未配置主系统仓库 Token，请在 index.html 顶部的 MAIN_TOKEN 中填写有效 Token 后刷新页面。", !0), Rt(!1)),
        !1
      );
    ((v = !0), e && (kt("正在连接云端数据...", !1), Rt(!1)));
    try {
      var t = await Promise.allSettled([
          m.readFile(r, i, d),
          m.readFile(r, i, s),
          m.readFile(r, i, u),
          m.readFile(r, i, "js/data/rules.js"),
        ]),
        n = t.find(function (e) {
          return "rejected" === e.status;
        });
      if (n) {
        var a = n.reason && n.reason.message ? n.reason.message : "";
        if (/401|403|Bad credentials/.test(a))
          throw new Error("主系统密钥被 GitHub 拒绝（401），请更新 index.html 顶部的 MAIN_TOKEN");
        throw n.reason || new Error("云端数据读取失败");
      }
      if (
        t.some(function (e) {
          return !e.value;
        })
      )
        throw new Error("主系统仓库缺少云端数据文件或当前密钥无权读取");
      var o = Ce(Tt(t[0].value.text, "ORGANIZATIONAL_LIST")),
        l = Tt(t[1].value.text, "WEBSITE_ADMINISTRATOR"),
        w = Tt(t[2].value.text, "DEFAULT_ORGANIZATIONS"),
        I = Tt(t[3].value.text, "CONTENT_RULES");
      if (!(l && l.name && Array.isArray(w) && I)) throw new Error("云端数据结构不正确");
      ((c = o), (p = l), (g = I));
      var A = {},
        N = [];
      if (
        (w.forEach(function (e) {
          (Oe(e), (e.builtin = !0), (e.repoVerified = !0), (A[e.name] = e), N.push(e.name));
        }),
        (h = A),
        (f = N),
        (window.ORGANIZATIONAL_LIST = c),
        (window.WEBSITE_ADMINISTRATOR = p),
        (window.DEFAULT_ORGANIZATIONS = w),
        (window.CONTENT_RULES = g),
        E && b)
      ) {
        var B = xe(b.name);
        if (B)
          try {
            b = await Re(B.name);
          } catch (e) {}
        else if ("websiteAdmin" === E.role) {
          var C = c.organizations.find(function (e) {
            return "已通过" === e.status;
          });
          if (((b = null), C))
            try {
              b = await Re(C.name);
            } catch (e) {
              b = De(C);
            }
        } else b = null;
      }
      return (Nt(), nt(), e && (kt("", !1), Rt(!0)), rt(), !0);
    } catch (t) {
      return (
        e
          ? (kt("云端连接失败：" + (t && t.message ? t.message : t), !0), Rt(!1))
          : be("云端数据刷新失败，将稍后继续重试", "warn", 3e3),
        !1
      );
    } finally {
      v = !1;
    }
  }
  (document.getElementById("themeToggle").addEventListener("click", function () {
    Ct("dark" === document.documentElement.getAttribute("data-theme") ? "light" : "dark");
  }),
    document.getElementById("rulesBtn").addEventListener("click", function () {
      (Nt(), Bt("agreement"), (oe.hidden = !1));
    }),
    document.getElementById("rulesClose").addEventListener("click", function () {
      oe.hidden = !0;
    }),
    Array.prototype.forEach.call(document.querySelectorAll("[data-rule-tab]"), function (e) {
      e.addEventListener("click", function () {
        Bt(e.getAttribute("data-rule-tab"));
      });
    }),
    document.getElementById("orgDirectoryBtn").addEventListener("click", function () {
      (nt(), (de.hidden = !1));
    }),
    document.getElementById("orgDirectoryClose").addEventListener("click", function () {
      de.hidden = !0;
    }),
    document.getElementById("headerLoginBtn").addEventListener("click", ct),
    document.getElementById("gateLoginBtn").addEventListener("click", ct),
    document.getElementById("headerRegisterBtn").addEventListener("click", function () {
      gt("personal");
    }),
    document.getElementById("gateRegisterBtn").addEventListener("click", function () {
      gt("personal");
    }),
    document.getElementById("loginCancel").addEventListener("click", function () {
      ie.hidden = !0;
    }),
    document.getElementById("loginToRegister").addEventListener("click", function () {
      gt("personal");
    }),
    document.getElementById("loginForm").addEventListener("submit", async function (e) {
      e.preventDefault();
      var t = document.getElementById("loginUsername").value.trim(),
        n = document.getElementById("loginPassword").value,
        r = document.getElementById("loginSubmitBtn");
      try {
        var i = await ht(r, "登录中...", function () {
          return (async function (e, t) {
            var n = await (async function (e, t, n) {
              var r = String(e || "").trim();
              if (!r || !t) throw new Error("请输入用户名称和密码");
              var i = c.organizations.filter(function (e) {
                return "已通过" === e.status;
              });
              if (p && p.name === r && p.password === t) {
                var a =
                    i.find(function (e) {
                      return e.name === n;
                    }) ||
                    i.find(function (e) {
                      return e.builtin;
                    }) ||
                    i[0] ||
                    {},
                  o = a.name,
                  d = null;
                if (o)
                  try {
                    d = await Re(o);
                  } catch (e) {
                    var s = xe(o);
                    s && (d = De(s));
                  }
                return { role: "websiteAdmin", name: r, orgName: o, label: "网站管理员", org: d };
              }
              if (!n) throw new Error("请选择要登录的组织");
              var u = i.find(function (e) {
                return e.name === n;
              });
              if (!u) throw new Error("所选组织不存在或尚未通过审核");
              var l = null,
                m = null;
              try {
                l = await Re(u.name);
              } catch (e) {
                m = e;
              }
              if (l) {
                if (l.previewAccount && l.previewAccount.name === r && l.previewAccount.password === t)
                  return { role: "preview", name: r, orgName: l.name, label: "组织预览", org: l };
                if (l.adminName === r && l.adminPassword === t)
                  return { role: "orgAdmin", name: r, orgName: l.name, label: "组织管理员", org: l };
                if (
                  (l.members || []).find(function (e) {
                    return e.name === r && e.password === t && "已通过" === e.status;
                  })
                )
                  return { role: "member", name: r, orgName: l.name, label: "组织成员", org: l };
              }
              if (!u.repoVerified && u.adminName === r && u.adminPassword === t)
                return { role: "orgAdmin", name: r, orgName: u.name, label: "组织管理员", org: De(u) };
              if (u.repoVerified && m && /401|403|Token|权限/.test(m.message || ""))
                throw new Error("无法加载组织数据：" + m.message);
              throw new Error("用户名、密码或所选组织不正确");
            })(e, t, re.value);
            return (
              (E = { role: n.role, name: n.name, orgName: n.orgName, label: n.label }),
              (b = n.org || (n.orgName ? await Re(n.orgName) : null)) && (b = Oe(b)),
              (I = { tab: "programs", status: "" }),
              (T.value = ""),
              (ie.hidden = !0),
              (ae.hidden = !0),
              rt(),
              E
            );
          })(t, n);
        });
        ((document.getElementById("loginPassword").value = ""),
          be("登录成功：" + i.label + " · " + i.orgName, "success"),
          E && b && openAnnouncements(!0));
      } catch (e) {
        be(e && e.message ? e.message : String(e), "error");
      }
    }),
    Array.prototype.forEach.call(document.querySelectorAll("[data-register-tab]"), function (e) {
      e.addEventListener("click", function () {
        pt(e.getAttribute("data-register-tab"));
      });
    }),
    Array.prototype.forEach.call(document.querySelectorAll(".register-cancel"), function (e) {
      e.addEventListener("click", function () {
        ae.hidden = !0;
      });
    }),
    document.getElementById("regOrgLookupBtn").addEventListener("click", function () {
      bt(!0);
    }),
    document.getElementById("regOrgName").addEventListener("change", function () {
      bt(!0);
    }),
    document.getElementById("regOrgName").addEventListener("input", function () {
      B && B.name !== this.value.trim() && Et();
    }),
    document.getElementById("regMemberNo").addEventListener("input", function () {
      B && wt(B);
    }),
    document.getElementById("personalRegisterForm").addEventListener("submit", function (e) {
      (e.preventDefault(),
        (async function () {
          if (!C) {
            C = !0;
            var e = document.querySelector("#personalRegisterForm button[type=submit]");
            e && (e.disabled = !0);
            try {
              await (async function () {
                var e = document.getElementById("regUserName").value.trim(),
                  t = document.getElementById("regMemberNo").value.trim(),
                  n = document.getElementById("regOrgName").value.trim();
                if (e && t && n) {
                  var r = await bt(!0);
                  if (r) {
                    var i = document.getElementById("regPassword").value,
                      a = document.getElementById("regPasswordConfirm").value;
                    if (/^\d+$/.test(t)) {
                      var o = r.passwordRule || { prefix: "", maxNumber: 40 },
                        d = Number(o.maxNumber) || 40,
                        s = parseInt(t, 10);
                      if (s < 1 || s > d) be("注册编号必须在 1 到 " + d + " 之间", "error");
                      else if (
                        (function (e) {
                          var t = e && Array.isArray(e.registrationQuestions) ? e.registrationQuestions : [],
                            n = document.querySelectorAll("#regQuestionsList .reg-question-answer"),
                            r = !0;
                          return (
                            t.forEach(function (e, t) {
                              var i = n[t],
                                a = i && vt(i.value) === vt(e.answer);
                              (i && i.classList.toggle("invalid-answer", !a), a || (r = !1));
                            }),
                            r
                          );
                        })(r)
                      )
                        if (i && a)
                          if (i.length < 4) be("密码至少需要 4 位", "error");
                          else if (i === a)
                            if (
                              (r.members || []).some(function (t) {
                                return t.name === e;
                              }) ||
                              (r.pendingMembers || []).some(function (t) {
                                return t.name === e;
                              })
                            )
                              be("该用户名称已经存在或正在审核中，请更换用户名称", "error");
                            else if (
                              (r.members || []).some(function (e) {
                                return e.memberNo === t;
                              }) ||
                              (r.pendingMembers || []).some(function (e) {
                                return e.memberNo === t;
                              })
                            )
                              be("该组织内编号已经被使用，请更换编号", "error");
                            else {
                              var u = {
                                id: "M-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
                                name: e,
                                memberNo: t,
                                password: i,
                                role: "member",
                                status: "待审核",
                                createdAt: new Date().toISOString(),
                                reviewNote: "",
                              };
                              r.pendingMembers.push(u);
                              try {
                                (await _e(function () {
                                  return ze(r);
                                }),
                                  be("个人注册申请已提交，请等待组织管理员审核"),
                                  document.getElementById("personalRegisterForm").reset(),
                                  (document.getElementById("regOrgStatus").textContent = ""),
                                  (document.getElementById("regOrgStatus").className = "hint"),
                                  Et(),
                                  (ae.hidden = !0));
                              } catch (e) {
                                ((r.pendingMembers = r.pendingMembers.filter(function (e) {
                                  return e.id !== u.id;
                                })),
                                  be("提交个人注册失败：" + (e && e.message ? e.message : e), "error"));
                              }
                            }
                          else be("两次输入的密码不一致", "error");
                        else be("请完整填写两次密码", "error");
                      else be("注册问答回答错误，请重新填写", "error");
                    } else be("在组织内的编号必须是数字", "error");
                  } else be("未找到该组织，或该组织尚未配置独立的数据仓库", "error");
                } else be("请完整填写用户名称、组织内编号和组织名称", "error");
              })();
            } finally {
              ((C = !1), e && (e.disabled = !1));
            }
          }
        })());
    }),
    document.getElementById("organizationRegisterForm").addEventListener("submit", function (e) {
      (e.preventDefault(),
        (async function () {
          if (!O) {
            O = !0;
            var e = document.querySelector("#organizationRegisterForm button[type=submit]");
            e && (e.disabled = !0);
            try {
              await (async function () {
                var e = document.getElementById("regOrgRegisterName").value.trim(),
                  t = document.getElementById("regOrgPurpose").value.trim(),
                  n = document.getElementById("regOrgAdminName").value.trim(),
                  a = document.getElementById("regOrgAdminPassword").value;
                if (e && t && n && a)
                  if (/[\/\\:*?"<>|]/.test(e) || e.length > 30)
                    be("组织名称不能包含路径符号，且不能超过 30 个字符", "error");
                  else if (a.length < 4) be("管理员密码至少需要 4 位", "error");
                  else if (
                    c.organizations.some(function (t) {
                      return t.name === e;
                    }) ||
                    c.pendingOrganizations.some(function (t) {
                      return t.name === e;
                    })
                  )
                    be("该组织已经被添加或正在审核中，请更换组织名称", "error");
                  else {
                    try {
                      if (await m.readFile(r, i, Se(e))) return void be("该组织已经被添加，请更换组织名称", "error");
                    } catch (e) {
                      return void be("检查组织列表失败，请稍后重试", "error");
                    }
                    var o = {
                      id: "O-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
                      name: e,
                      purpose: t,
                      adminName: n,
                      adminPassword: a,
                      status: "待审核",
                      file: Se(e),
                      createdAt: new Date().toISOString(),
                    };
                    c.pendingOrganizations.push(o);
                    try {
                      (await _e(je),
                        be("组织注册申请已提交，请等待网站管理员审核"),
                        document.getElementById("organizationRegisterForm").reset(),
                        (ae.hidden = !0));
                    } catch (e) {
                      ((c.pendingOrganizations = c.pendingOrganizations.filter(function (e) {
                        return e.id !== o.id;
                      })),
                        be("提交组织注册失败：" + (e && e.message ? e.message : e), "error"));
                    }
                  }
                else be("请完整填写组织名称、组织用途、管理员名称和管理员密码", "error");
              })();
            } finally {
              ((O = !1), e && (e.disabled = !1));
            }
          }
        })());
    }),
    document.getElementById("logoutBtn").addEventListener("click", ft),
    document.getElementById("tab-programs").addEventListener("click", function () {
      Xe("programs");
    }),
    document.getElementById("tab-submissions").addEventListener("click", function () {
      Xe("submissions");
    }),
    T.addEventListener("input", Ye),
    k.addEventListener("change", function () {
      ((I.status = k.value), Ye());
    }),
    document.getElementById("addBtn").addEventListener("click", function () {
      if (E && b)
        if ("preview" !== E.role)
          if (b.repoVerified) {
            editTarget = null;
            var e;
            ((e = "submissions" === I.tab ? "submission" : "program"),
              (A = "submission" === e ? "submission" : "program"),
              (M.textContent = "program" === A ? "添加报名" : "添加投稿"),
              Array.prototype.forEach.call(document.querySelectorAll("[data-program-field]"), function (e) {
                e.hidden = "program" !== A;
              }),
              Array.prototype.forEach.call(document.querySelectorAll("[data-submission-field]"), function (e) {
                e.hidden = "submission" !== A;
              }),
              document.getElementById("addForm").reset(),
              lt(),
              (z.textContent = ""),
              z.appendChild(mt("")),
              (D.hidden = !1));
            var t = document.getElementById("program" === A ? "addTitle" : "addTopic");
            setTimeout(function () {
              t.focus();
            }, 0);
          } else be("当前组织尚未配置独立的数据仓库，请先由组织管理员完成仓库配置", "error", 4200);
        else be("预览账户只能查看，不能添加或修改内容", "error");
      else be("请先登录后再添加内容", "error");
    }),
    document.getElementById("addCancel").addEventListener("click", function () {
      editTarget = null;
      D.hidden = !0;
    }),
    document.getElementById("addMusicBtn").addEventListener("click", function () {
      var e = mt("");
      (z.appendChild(e), e.querySelector(".music-input").focus());
    }),
    document.getElementById("addForm").addEventListener("submit", async function (e) {
      if ((e.preventDefault(), E && b)) {
        var t = A,
          n = document.getElementById("addTitle").value.trim(),
          r = document.getElementById("addTopic").value.trim(),
          i = document.getElementById("addCategory").value.trim(),
          a = document.getElementById("addContent").value.trim(),
          o = document.getElementById("addTransition").value.trim(),
          d = document.getElementById("addRemark").value.trim(),
          s = Array.prototype.map
            .call(z.querySelectorAll(".music-input"), function (e) {
              return e.value.trim();
            })
            .filter(Boolean),
          u = document.getElementById("originalConfirm").checked;
        if ("program" !== t || (n && a))
          if ("submission" !== t || (r && a)) {
            var l = Array.prototype.map.call(P.querySelectorAll(".performer-row"), function (e) {
                return { row: e, name: e.querySelector(".performer-name").value.trim() };
              }),
              m = l.map(function (e) {
                return e.name;
              }),
              c = [];
            "program" === t
              ? (c.push({ label: "节目名", value: n }),
                c.push({ label: "内容", value: a }),
                c.push({ label: "过场方式", value: o }),
                m.forEach(function (e) {
                  c.push({ label: "表演者姓名", value: e });
                }),
                s.forEach(function (e) {
                  c.push({ label: "音乐", value: e });
                }),
                c.push({ label: "备注", value: d }))
              : (c.push({ label: "投稿主题", value: r }),
                c.push({ label: "类别", value: i }),
                c.push({ label: "内容", value: a }),
                m.forEach(function (e) {
                  c.push({ label: "投稿人姓名", value: e });
                }));
            var p = (function (e) {
              for (var t = at().bannedWords || [], n = 0; n < e.length; n++) {
                var r = String(e[n].value || "");
                if (r.trim())
                  for (
                    var i = ot(r),
                      a = i.replace(/[\s\p{P}\p{S}]+/gu, ""),
                      o = " " + i.replace(/[^a-z]+/g, " ").trim() + " ",
                      d = 0;
                    d < t.length;
                    d++
                  ) {
                    var s = ot(t[d].word);
                    if (
                      s &&
                      (/^[a-z]+$/.test(s)
                        ? -1 !== o.indexOf(" " + s + " ")
                        : -1 !== a.indexOf(s.replace(/[\s\p{P}\p{S}]+/gu, "")))
                    )
                      return {
                        field: e[n].label,
                        value: r,
                        word: t[d].word,
                        category: t[d].category || "违规内容",
                      };
                  }
              }
              return null;
            })(c);
            if (p)
              return (
                (p.title = "program" === t ? n : r),
                (function (e, t) {
                  var n = t
                      .map(function (e) {
                        return String(e || "").trim();
                      })
                      .filter(Boolean),
                    r = {
                      id: "W-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
                      createdAt: new Date().toISOString(),
                      orgName: b ? b.name : "未归属组织",
                      submittedBy: E ? E.name : "未登录",
                      applicant: n.length ? n.join("、") : "未填写",
                      title: e.title || "未填写",
                      field: e.field,
                      category: e.category,
                      word: e.word,
                      excerpt: String(e.value || "").slice(0, 200),
                    };
                  b && (Oe(b), b.warnings.unshift(r), (b.updatedAt = r.createdAt), tt());
                })(p, m),
                be("这个名字不是我们认为合规或安全的，请重新提审，这个现象已被记录", "error", 7e3),
                void Fe().catch(function (e) {
                  setTimeout(function () {
                    be("警告已记录，但上传失败：" + (e && e.message ? e.message : e), "error", 5e3);
                  }, 7200);
                })
              );
            if (!u)
              return (
                be("请先勾选确认：这些内容由本人亲自创作或已取得合法授权", "error", 4200),
                void document.getElementById("originalConfirm").focus()
              );
            var g = (function (e) {
              var t = [],
                n = {},
                r = "";
              return (
                e.forEach(function (e) {
                  return e.name
                    ? n[e.name]
                      ? (st(e.row, "重复填写了同一个用户", "bad"), void (r || (r = "表演者不能重复填写：" + e.name)))
                      : ((n[e.name] = !0),
                        (i = e.name),
                        b &&
                        (b.members || []).find(function (e) {
                          return e.name === i && "已通过" === e.status;
                        })
                          ? (st(e.row, "已存在用户", "ok"), void t.push(e.name))
                          : (st(e.row, "尚未添加这个用户", "bad"),
                            void (r || (r = "尚未添加这个用户：" + e.name + "，请先完成个人注册并等待审核"))))
                    : (st(e.row, "请输入用户名", "bad"), void (r || (r = "请填写完整的表演者姓名")));
                  var i;
                }),
                { ok: !r, names: t, message: r }
              );
            })(l);
            if (g.ok) {
              var wasEdit = Boolean(editTarget),
                f = g.names.join("、"),
                v = new Date().toISOString(),
                y = "";
              if (editTarget) {
                if ("program" === t) {
                  (editTarget.applicant = f),
                    (editTarget.title = n),
                    (editTarget.content = a),
                    (editTarget.transition = o),
                    (editTarget.name = f),
                    (editTarget.music = s.join("、")),
                    (editTarget.musicList = s),
                    (editTarget.remark = d),
                    (editTarget.originalConfirmed = !0);
                } else {
                  (editTarget.applicant = f),
                    (editTarget.topic = r),
                    (editTarget.category = i),
                    (editTarget.content = a),
                    (editTarget.originalConfirmed = !0);
                }
                y = editTarget.no || "";
              } else if ("program" === t) {
                b.programs = b.programs || [];
                var w = -1;
                b.programs.forEach(function (e) {
                  var t = String(e.no || "").match(/(\d+)/);
                  t && (w = Math.max(w, parseInt(t[1], 10)));
                });
                var I = w >= 0 ? w + 1 : b.programs.length;
                ((y = "#" + String(I).padStart(2, "0")),
                  b.programs.push({
                    no: y,
                    submittedAt: v,
                    applicant: f,
                    title: n,
                    content: a,
                    transition: o,
                    name: f,
                    music: s.join("、"),
                    musicList: s,
                    remark: d,
                    originalConfirmed: !0,
                    status: "待审",
                    reason: "",
                    reviewComment: "",
                  }));
              } else {
                b.submissions = b.submissions || [];
                var N = -1;
                b.submissions.forEach(function (e) {
                  var t = String(e.no || "").match(/(\d+)/);
                  t && (N = Math.max(N, parseInt(t[1], 10)));
                });
                var B = N >= 0 ? N + 1 : b.submissions.length;
                ((y = "T#" + String(B).padStart(2, "0")),
                  b.submissions.push({
                    no: y,
                    submittedAt: v,
                    applicant: f,
                    topic: r,
                    category: i,
                    content: a,
                    originalConfirmed: !0,
                    status: "待审",
                    reason: "",
                    reviewComment: "",
                  }));
              }
              editTarget = null;
              ((b.updatedAt = v),
                (window.ORGANIZATION_DATA = h),
                (D.hidden = !0),
                (T.value = ""),
                Ue(),
                Xe("program" === t ? "programs" : "submissions"),
                be((wasEdit ? "已修改 " : "已添加 ") + y + "，正在上传至仓库..."));
              try {
                await Fe();
                be((wasEdit ? "已修改 " : "已添加 ") + y + " 并已上传至仓库");
                if (
                  !wasEdit &&
                  (await askConfirm("报名已完成并上传至仓库。是否退出当前登录账号？", {
                    title: "上传成功",
                    okText: "退出登录",
                    cancelText: "留在当前页",
                  }))
                )
                  ft();
              } catch (e) {
                be((wasEdit ? "已修改 " : "已添加 ") + y + "，但上传失败：" + (e && e.message ? e.message : e), "error");
              }
            } else be(g.message, "error", 3600);
          } else be("请填写投稿主题和内容", "error");
        else be("请填写节目名和内容", "error");
      } else be("请先登录后再提交", "error");
    }),
    document.getElementById("uploadBtn").addEventListener("click", async function () {
      if (E)
        if (He()) {
          ((J.disabled = !0), (J.textContent = "上传中..."));
          try {
            (await Fe(), be("已上传至仓库"));
          } catch (e) {
            be("上传失败：" + (e && e.message ? e.message : e), "error");
          } finally {
            ((J.disabled = !1), (J.textContent = "上传至仓库"));
          }
        } else be("只有管理员可以上传至仓库", "error");
      else be("请先登录", "error");
    }),
    document.getElementById("downloadBtn").addEventListener("click", function () {
      if (Ze()) {
        var e = (b && b.programs) || [],
          t = (b && b.submissions) || [],
          n = et();
        if (e.length || t.length || n.length) {
          var r = [["组织", b.name]];
          (r.push(["节目报名"]),
            r.push([
              "编号",
              "节目名",
              "内容",
              "过场方式",
              "姓名",
              "音乐",
              "备注",
              "原创确认",
              "状态",
              "审核意见",
              "提交时间",
            ]),
            e.forEach(function (e) {
              r.push([
                e.no,
                e.title,
                e.content,
                e.transition,
                e.name,
                Ve(e),
                e.remark,
                e.originalConfirmed ? "是" : "否",
                Ie(e.status),
                Je(e),
                Ee(e.submittedAt),
              ]);
            }),
            r.push([]),
            r.push(["投稿数据"]),
            r.push(["编号", "投稿主题", "投稿人", "类别", "内容", "原创确认", "状态", "审核意见", "提交时间"]),
            t.forEach(function (e) {
              r.push([
                e.no,
                e.topic,
                e.applicant,
                e.category,
                e.content,
                e.originalConfirmed ? "是" : "否",
                Ie(e.status),
                Je(e),
                Ee(e.submittedAt),
              ]);
            }),
            r.push([]),
            r.push(["违规警告"]),
            r.push(["时间", "组织", "提交人", "节目或投稿", "字段", "类别", "命中词", "内容摘录"]),
            n.forEach(function (e) {
              r.push([
                Ee(e.createdAt),
                e.orgName || b.name,
                e.applicant,
                e.title,
                e.field,
                e.category,
                e.word,
                e.excerpt,
              ]);
            }));
          var i = r
              .map(function (e) {
                return e.map(s).join(",");
              })
              .join("\r\n"),
            a = new Blob(["\ufeff" + i], { type: "text/csv;charset=utf-8" }),
            o = URL.createObjectURL(a),
            d = document.createElement("a");
          ((d.href = o),
            (d.download = "节目数据.csv"),
            document.body.appendChild(d),
            d.click(),
            d.remove(),
            setTimeout(function () {
              URL.revokeObjectURL(o);
            }, 1e3));
        } else be("目前没有可下载的数据", "warn");
      } else be("只有管理员可以下载数据", "error");
      function s(e) {
        return '"' + (null == e ? "" : String(e)).replace(/"/g, '""') + '"';
      }
    }),
    $.addEventListener("click", function () {
      if (Ze())
        if (!0 !== b.builtin) {
          var e,
            t = ((e = b), "Fuey-Registration-" + window.MD5(Ge(e)).slice(0, 16)),
            n = b.repoVerified && b.repoName ? b.repoName : t;
          ((document.getElementById("repoOwner").value = b.githubOwner || ""),
            (document.getElementById("repoName").value = n),
            (document.getElementById("repoToken").value = b.githubToken || ""),
            (document.getElementById("repoHashHint").textContent =
              "系统建议仓库名称：" +
              t +
              "（由当前审核文字 MD5 前 16 位生成）。你可以直接使用建议名称，也可以改成自己已有的私有仓库名称。"),
            (se.hidden = !1),
            setTimeout(function () {
              document.getElementById("repoOwner").focus();
            }, 0));
        } else be("默认组织内容保存在主系统仓库，无需单独配置组织仓库", "warn", 3600);
      else be("只有组织管理员可以配置仓库", "error");
    }),
    document.getElementById("repoCancel").addEventListener("click", function () {
      se.hidden = !0;
    }),
    document.getElementById("repoForm").addEventListener("submit", async function (e) {
      if ((e.preventDefault(), b && Ze())) {
        var t = document.getElementById("repoOwner").value.trim(),
          n = document.getElementById("repoName").value.trim(),
          o = document.getElementById("repoToken").value.trim();
        if (t && n && o)
          if (/^[A-Za-z0-9_.-]+$/.test(t) && /^[A-Za-z0-9_.-]+$/.test(n)) {
            var d = JSON.stringify(c),
              s = JSON.stringify(b),
              u = a;
            try {
              var l = await m.repoInfo(t + "/" + n, o);
              if (((u = l.default_branch || "main"), l.permissions && !1 === l.permissions.push))
                throw new Error("当前 Token 对该仓库没有写入权限");
              ((b.githubOwner = t),
                (b.repoName = n),
                (b.githubToken = o),
                (b.repoVerified = !0),
                (b.reviewText = Ge(b)));
              var p = t + "/" + n;
              await m.writeFile(p, o, Se(b.name), Me(b), "配置组织数据仓库");
              var g = c.organizations.findIndex(function (e) {
                return e.name === b.name;
              });
              if (-1 === g) throw new Error("组织列表中不存在当前组织");
              var f = c.organizations[g];
              if (
                ((c.organizations[g] = {
                  name: b.name,
                  status: "已通过",
                  builtin: !0 === f.builtin || !0 === b.builtin,
                  primary: !0 === f.primary || !0 === b.primary,
                  repoVerified: !0,
                  githubOwner: t,
                  repoName: n,
                  githubToken: o,
                  createdAt: f.createdAt || b.createdAt,
                  approvedAt: f.approvedAt || new Date().toISOString(),
                }),
                await _e(je),
                (h[b.name] = b),
                (window.ORGANIZATION_DATA = h),
                p !== r)
              )
                try {
                  await m.deleteFile(r, i, Se(b.name), "移除已迁移的组织数据");
                } catch (e) {}
              ((se.hidden = !0), rt(), be("仓库验证成功", "success"));
            } catch (e) {
              (Object.keys(b).forEach(function (e) {
                delete b[e];
              }),
                Object.assign(b, JSON.parse(s)));
              var v = JSON.parse(d);
              (Object.keys(c).forEach(function (e) {
                delete c[e];
              }),
                Object.assign(c, v),
                (window.ORGANIZATIONAL_LIST = c),
                be("仓库配置失败：" + (e && e.message ? e.message : e), "error", 4800));
            }
          } else be("GitHub 名称或仓库名称格式不正确", "error");
        else be("请填写 GitHub 名称、仓库名称和 Token", "error");
      } else be("只有组织管理员可以配置仓库", "error");
    }),
    ne.addEventListener("change", function () {
      it(ne.value);
    }),
    K.addEventListener("click", St),
    document.getElementById("accountClose").addEventListener("click", function () {
      ue.hidden = !0;
    }),
    Y.addEventListener("click", function () {
      Ze()
        ? b.repoVerified
          ? ((function () {
              if (b) {
                var e = b.passwordRule || { prefix: "", suffix: "00", maxNumber: 40 };
                ((document.getElementById("defaultPasswordPrefix").value = e.prefix || ""),
                  (document.getElementById("defaultPasswordSuffix").value = void 0 === e.suffix ? "00" : e.suffix),
                  (document.getElementById("maxMemberNumber").value = e.maxNumber || 40));
                var t = document.getElementById("registrationQuestionList");
                ((t.textContent = ""),
                  (b.registrationQuestions || []).forEach(function (e) {
                    t.appendChild(xt(e.question, e.answer));
                  }));
              }
            })(),
            (ce.hidden = !1))
          : be("该组织尚未配置独立的数据仓库，暂时无法修改组织设置", "error")
        : be("只有管理员可以修改组织设置", "error");
    }),
    document.getElementById("orgSettingsCancel").addEventListener("click", function () {
      ce.hidden = !0;
    }),
    document.getElementById("orgSettingsForm").addEventListener("submit", async function (e) {
      if ((e.preventDefault(), Ze() && b.repoVerified)) {
        var t = document.getElementById("defaultPasswordPrefix").value.trim(),
          n = document.getElementById("defaultPasswordSuffix").value.trim();
        if ("000" !== n)
          if (n.length > 8) be("密码后缀不能超过 8 个字符", "error");
          else {
            var r = parseInt(document.getElementById("maxMemberNumber").value, 10);
            if (!Number.isInteger(r) || r < 1 || r > 9999) be("注册编号上限必须是 1 到 9999 之间的整数", "error");
            else {
              var i = [],
                a = !1;
              if (
                (Array.prototype.forEach.call(
                  document.querySelectorAll("#registrationQuestionList .question-item"),
                  function (e) {
                    var t = e.querySelector(".question-text").value.trim(),
                      n = e.querySelector(".question-answer").value.trim();
                    (t || n) && (t && n ? i.push({ question: t, answer: n }) : (a = !0));
                  },
                ),
                a)
              )
                be("每个注册问题都必须同时填写问题和标准答案", "error");
              else {
                var o = JSON.stringify(b);
                ((b.passwordRule = { prefix: t, suffix: n, maxNumber: r }), (b.registrationQuestions = i));
                var d = document.getElementById("orgSettingsSubmitBtn");
                try {
                  (await ht(d, "保存中...", function () {
                    return _e(function () {
                      return ze(b);
                    });
                  }),
                    (ce.hidden = !0),
                    be("组织设置已保存"));
                } catch (e) {
                  (Object.keys(b).forEach(function (e) {
                    delete b[e];
                  }),
                    Object.assign(b, JSON.parse(o)),
                    be("保存组织设置失败：" + (e && e.message ? e.message : e), "error"));
                }
              }
            }
          }
        else be("密码后缀不再使用 000，请改为 00", "error");
      } else be("当前账户没有修改组织设置的权限", "error");
    }),
    document.getElementById("addRegistrationQuestionBtn").addEventListener("click", function () {
      var e = document.getElementById("registrationQuestionList"),
        t = xt("", "");
      (e.appendChild(t), t.querySelector(".question-text").focus());
    }),
    ee.addEventListener("click", function () {
      (Lt(), (ge.hidden = !1));
    }),
    document.getElementById("siteSettingsClose").addEventListener("click", function () {
      ge.hidden = !0;
    }),
    X.addEventListener("click", function () {
      b && b.primary && Ze() && b.repoVerified
        ? ((document.getElementById("primaryOrgName").value = b.name),
          (document.getElementById("primaryAdminPassword").value = ""),
          (pe.hidden = !1),
          setTimeout(function () {
            document.getElementById("primaryOrgName").focus();
          }, 0))
        : be("只有主策略组织管理员可以修改主策略设置", "error");
    }),
    document.getElementById("primaryOrgCancel").addEventListener("click", function () {
      pe.hidden = !0;
    }),
    document.getElementById("primaryOrgForm").addEventListener("submit", async function (e) {
      if ((e.preventDefault(), b && b.primary && Ze() && b.repoVerified)) {
        var t = b.name,
          n = document.getElementById("primaryOrgName").value.trim(),
          a = document.getElementById("primaryAdminPassword").value;
        if (!n || n.length > 30 || /[\/\\:*?"<>|]/.test(n))
          be("组织名称不能为空、不能包含路径符号，且不能超过 30 个字符", "error");
        else if (a && a.length < 4) be("新管理员密码至少需要 4 位", "error");
        else if (n !== t || a) {
          var o = n !== t;
          if (
            o &&
            c.organizations.some(function (e) {
              return e.name === n;
            })
          )
            be("该组织名称已经存在，请更换组织名称", "error");
          else {
            var d = JSON.stringify(b),
              u = JSON.stringify(c),
              l = JSON.stringify(p),
              g = JSON.stringify(f),
              v = document.getElementById("primaryOrgSubmitBtn");
            try {
              (await ht(v, "保存中...", async function () {
                if (((b.name = n), (b.file = Se(n)), (b.previewAccount.name = n), a && (b.adminPassword = a), o)) {
                  var e = c.organizations.findIndex(function (e) {
                    return e.name === t;
                  });
                  if (-1 === e) throw new Error("组织列表中不存在当前主策略组织");
                  var d = c.organizations[e];
                  ((c.organizations[e] = {
                    name: n,
                    status: "已通过",
                    builtin: !0 === d.builtin,
                    primary: !0,
                    repoVerified: !0,
                    githubOwner: d.githubOwner || "",
                    repoName: d.repoName || "",
                    githubToken: "",
                    createdAt: d.createdAt || b.createdAt,
                    approvedAt: d.approvedAt || new Date().toISOString(),
                  }),
                    (f = f.map(function (e) {
                      return e === t ? n : e;
                    })),
                    delete h[t],
                    (h[n] = b),
                    (window.ORGANIZATION_DATA = h));
                }
                if (
                  (await _e(function () {
                    return ze(b);
                  }),
                  o && (await _e(je)),
                  a)
                ) {
                  var u = Object.assign({}, p, { password: a, updatedAt: new Date().toISOString() }),
                    l = "window.WEBSITE_ADMINISTRATOR = " + JSON.stringify(u, null, 2) + ";\n";
                  (await m.writeFile(r, i, s, l, "更新网站管理员密码"), (p = u), (window.WEBSITE_ADMINISTRATOR = p));
                }
              }),
                (pe.hidden = !0),
                rt(),
                be(o ? "主策略组织已重命名，原有数据已迁移到新名称" : "主策略管理员密码已修改"));
            } catch (e) {
              (Object.keys(b).forEach(function (e) {
                delete b[e];
              }),
                Object.assign(b, JSON.parse(d)));
              var y = JSON.parse(u);
              (Object.keys(c).forEach(function (e) {
                delete c[e];
              }),
                Object.assign(c, y),
                delete h[n],
                (h[t] = b),
                (f = JSON.parse(g)),
                (window.ORGANIZATIONAL_LIST = c),
                (p = JSON.parse(l)),
                (window.WEBSITE_ADMINISTRATOR = p),
                be("保存主策略设置失败：" + (e && e.message ? e.message : e), "error"));
            }
          }
        } else be("组织名称和密码都没有变化", "warn");
      } else be("当前账户没有主策略管理权限", "error");
    }),
    document.addEventListener("keydown", function (e) {
      if ("ESCAPE" !== String(e.key || "").toUpperCase()) return;
      if (!document.getElementById("confirmModal").hidden) return closeConfirm(!1);
      (Array.prototype.forEach.call(document.querySelectorAll(".modal-backdrop"), function (e) {
        e !== se && (e.hidden = !0);
      }),
        (ie.hidden = !0),
        (ae.hidden = !0));
    }),
    document.addEventListener("studio-security-blocked", function () {
      be("开发者工具与右键菜单已被禁用", "warn", 2200);
    }),
    document.getElementById("confirmOkBtn").addEventListener("click", function () {
      closeConfirm(!0);
    }),
    document.getElementById("confirmCancelBtn").addEventListener("click", function () {
      closeConfirm(!1);
    }),
    document.getElementById("confirmModal").addEventListener("click", function (e) {
      e.target === this && closeConfirm(!1);
    }),
    document.getElementById("clearWarningsBtn").addEventListener("click", clearWarnings),
    document.getElementById("announcementBtn").addEventListener("click", function () {
      openAnnouncements(!1);
    }),
    document.getElementById("announcementClose").addEventListener("click", function () {
      document.getElementById("announcementModal").hidden = !0;
    }),
    document.getElementById("announcementForm").addEventListener("submit", async function (e) {
      e.preventDefault();
      if (!He()) return be("只有管理员可以发布公告", "error");
      var t = document.getElementById("announcementTitle").value.trim(),
        n = document.getElementById("announcementContent").value.trim();
      if (!n) return be("请填写公告内容", "error");
      if (t.length > 100) return be("公告标题不能超过 100 字", "error");
      if (n.length > 5000) return be("公告内容不能超过 5000 字", "error");
      var r = new Date().toISOString(),
        i = {
          id: "A-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
          title: t || "组织公告",
          content: n,
          createdAt: r,
          author: E.name,
        };
      b.announcements = orgAnnouncements();
      b.announcements.unshift(i);
      b.updatedAt = r;
      window.ORGANIZATION_DATA = h;
      document.getElementById("announcementTitle").value = "";
      document.getElementById("announcementContent").value = "";
      renderAnnouncements();
      be("公告已发布，正在上传至仓库...");
      try {
        await Fe();
        be("公告已发布并已上传至仓库");
      } catch (err) {
        var a = b.announcements.indexOf(i);
        -1 !== a && b.announcements.splice(a, 1);
        document.getElementById("announcementTitle").value = t;
        document.getElementById("announcementContent").value = n;
        renderAnnouncements();
        be("公告发布失败：" + (err && err.message ? err.message : err), "error");
      }
    }),
    Ct("dark"),
    Array.prototype.forEach.call(document.querySelectorAll("input[type=password]"), function (e) {
      if (!e._toggleWired) {
        var t = we("div", "password-wrap");
        (e.parentNode.insertBefore(t, e), t.appendChild(e));
        var n = we("button", "password-toggle", "显示");
        ((n.type = "button"),
          (n.title = "显示密码"),
          n.setAttribute("aria-label", "显示密码"),
          n.addEventListener("click", function () {
            var t = "text" === e.type;
            ((e.type = t ? "password" : "text"),
              (n.textContent = t ? "显示" : "隐藏"),
              (n.title = t ? "显示密码" : "隐藏密码"),
              n.setAttribute("aria-label", n.title));
          }),
          t.appendChild(n),
          (e._toggleWired = !0));
      }
    }),
    enhanceAllSelects(),
    (document.getElementById("footer").textContent =
      "© 2020-" + new Date().getFullYear() + " Fuey All Rights Reserved"),
    (async function () {
      ((window.ORGANIZATION_DATA = h),
        (window.ORGANIZATIONAL_LIST = c),
        Nt(),
        nt(),
        tt(),
        rt(),
        (await Dt(!0)) &&
          !w &&
          (w = setInterval(function () {
            return Dt(!1);
          }, 3e5)));
    })().catch(function (e) {
      (kt("云端连接失败：" + (e && e.message ? e.message : e), !0), Rt(!1));
    }));
})();
