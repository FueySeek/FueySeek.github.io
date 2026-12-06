(function () {
    'use strict';
    var LANG_MAP = {
        'zh-CN': 'zh', 'zh-TW': 'zh-Hant', 'lzh': 'lzh', 'en-US': 'en',
        'ja-JP': 'ja', 'ko-KR': 'ko', 'fr-FR': 'fr', 'de-DE': 'de',
        'es-ES': 'es', 'ru-RU': 'ru', 'pt-BR': 'en', 'it-IT': 'en', 'ar-SA': 'ar'
    };
    var rateLast = 0;
    var rateData = null;
    var rateError = '';

    function fmtTime(sec) {
        sec = Math.max(0, Math.floor(sec));
        return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    }

    function tokenLabel() {
        return getGithubToken() ? (state.uiLang === 'zh' || state.uiLang === 'zh-Hant' ? '令牌已配置' : 'Token ready') : (state.uiLang === 'zh' || state.uiLang === 'zh-Hant' ? '匿名访问' : 'Anonymous');
    }

    function renderRate() {
        var strip = document.getElementById('marketRateStrip');
        if (!strip) return;
        var tokenEl = strip.querySelector('[data-ms-token]');
        var quotaEl = strip.querySelector('[data-ms-quota]');
        var countEl = strip.querySelector('[data-ms-count]');
        if (tokenEl) {
            tokenEl.textContent = tokenLabel();
            tokenEl.className = 'ms-token' + (getGithubToken() ? ' is-on' : '');
        }
        if (quotaEl) {
            if (rateError) {
                quotaEl.textContent = rateError;
                quotaEl.className = 'ms-error';
            } else if (rateData) {
                quotaEl.textContent = 'Core ' + rateData.coreRemaining + '/' + rateData.coreLimit + ' · Search ' + rateData.searchRemaining + '/' + rateData.searchLimit;
                quotaEl.className = '';
            } else {
                quotaEl.textContent = 'Core — · Search —';
                quotaEl.className = '';
            }
        }
        if (countEl) {
            var wait = rateLast ? Math.max(0, 60 - Math.floor((Date.now() - rateLast) / 1000)) : 0;
            countEl.textContent = wait > 0 ? (state.uiLang === 'zh' || state.uiLang === 'zh-Hant' ? '下次刷新 ' + fmtTime(wait) : 'Next ' + fmtTime(wait)) : (state.uiLang === 'zh' || state.uiLang === 'zh-Hant' ? '即将刷新' : 'Refreshing');
        }
    }

    function refreshRate(force) {
        if (!force && rateLast && Date.now() - rateLast < 60000) { renderRate(); return; }
        rateError = '';
        var headers = { 'Accept': 'application/vnd.github+json' };
        var token = getGithubToken();
        if (token) headers['Authorization'] = 'Bearer ' + token;
        fetch('https://api.github.com/rate_limit', { cache: 'no-store', headers: headers })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function (data) {
                var core = (data.resources && data.resources.core) || {};
                var search = (data.resources && data.resources.search) || {};
                rateData = {
                    coreRemaining: core.remaining == null ? '—' : core.remaining,
                    coreLimit: core.limit == null ? '—' : core.limit,
                    searchRemaining: search.remaining == null ? '—' : search.remaining,
                    searchLimit: search.limit == null ? '—' : search.limit
                };
                rateLast = Date.now();
                renderRate();
            })
            .catch(function (err) {
                rateError = String(err && err.message || err);
                renderRate();
            });
    }

    function applyVars(vars) {
        if (!vars || typeof vars !== 'object') return;
        var root = document.documentElement;
        Object.keys(vars).forEach(function (key) {
            if (vars[key]) root.style.setProperty(key, vars[key]);
        });
    }

    function syncFromParent(d) {
        if (!d || d.type !== 'fuey-market-sync') return;
        if (d.lang && LANG_MAP[d.lang]) {
            var mapped = LANG_MAP[d.lang];
            if (state.detailBuilt) state.detailBuilt = false;
            if (mapped !== state.uiLang) selectLang(mapped);
        }
        if (d.dark !== undefined) applyTheme(d.dark ? 'dark' : 'light');
        if (d.token !== undefined) {
            var changed = getGithubToken() !== d.token;
            setGithubToken(d.token || '');
            if (changed) { rateLast = 0; rateData = null; refreshRate(true); }
        }
        applyVars(d.vars);
        renderRate();
    }

    function boot() {
        document.body.classList.add('embed');
        document.addEventListener('contextmenu', function (event) { event.preventDefault(); });
        document.title = 'GitHub Searcher';
        var logo = document.querySelector('.logo');
        if (logo) logo.textContent = 'GitHub Searcher';
        var settings = document.getElementById('settingsPanel');
        if (settings) settings.classList.remove('open');
        var initialQuery = '';
        try { initialQuery = new URLSearchParams(location.search).get('q') || ''; } catch (e) {}
        setTimeout(function () {
            if (typeof applyMainTabChange === 'function') applyMainTabChange('market');
            if (initialQuery && typeof marketLoad === 'function') setTimeout(function () { marketLoad(initialQuery); }, 40);
        }, 0);
        window.addEventListener('message', function (e) {
            if (e && e.data && e.data.type === 'fuey-market-sync') syncFromParent(e.data);
        });
        document.addEventListener('pointerdown', function () {
            try { window.parent.postMessage({ type: 'fuey-market-close-menus' }, '*'); } catch (e) {}
        }, true);
        setInterval(renderRate, 1000);
        setTimeout(function () { refreshRate(true); }, 900);
        setInterval(function () { refreshRate(false); }, 30000);
        renderRate();
        try { parent.postMessage({ type: 'fuey-market-ready' }, '*'); } catch (e) {}
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
