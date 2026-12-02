(function(){
    'use strict';
    var root=null;
    var panel=null;
    var style=null;
    var editing=false;
    var outlined=false;
    function t(key){return Core.t(key)}
    function closePanel(){if(panel&&panel.parentNode)panel.remove();panel=null}
    function clearSearch(){
    document.querySelectorAll('.devtools-hit').forEach(function(el){el.classList.remove('devtools-hit')});
    var vp=document.getElementById('viewport');
    if(vp)vp.querySelectorAll('mark.devtools-mark').forEach(function(m){m.replaceWith(document.createTextNode(m.textContent))});
    }
    function searchText(query){
    clearSearch();
    if(!query)return 0;
    var vp=document.getElementById('viewport');
    if(!vp)return 0;
    var walker=document.createTreeWalker(vp,NodeFilter.SHOW_TEXT);
    var nodes=[];
    while(walker.nextNode()){
    var node=walker.currentNode;
    if(!node.nodeValue.trim())continue;
    if(node.parentNode&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(node.parentNode.nodeName))continue;
    if(node.nodeValue.toLowerCase().indexOf(query.toLowerCase())>=0)nodes.push(node);
    }
    nodes.forEach(function(node){
    var text=node.nodeValue;
    var lower=text.toLowerCase(),q=query.toLowerCase(),parts=[],i=0,idx;
    while((idx=lower.indexOf(q,i))>=0){
    if(idx>i)parts.push(document.createTextNode(text.slice(i,idx)));
    var mark=document.createElement('mark');
    mark.className='devtools-mark';
    mark.textContent=text.slice(idx,idx+query.length);
    parts.push(mark);
    i=idx+query.length;
    }
    if(i<text.length)parts.push(document.createTextNode(text.slice(i)));
    var frag=document.createDocumentFragment();
    parts.forEach(function(p){frag.append(p)});
    node.parentNode.replaceChild(frag,node);
    });
    return nodes.length;
    }
    function toggleOutline(){
    outlined=!outlined;
    document.documentElement.classList.toggle('devtools-outline',outlined);
    }
    function toggleEdit(){
    editing=!editing;
    var vp=document.getElementById('viewport');
    if(vp){
    vp.querySelectorAll('.devtools-editable').forEach(function(el){el.removeAttribute('contenteditable');el.classList.remove('devtools-editable')});
    if(editing){
    var target=vp.querySelector('.page-inner')||vp;
    target.setAttribute('contenteditable','true');
    target.classList.add('devtools-editable');
    target.focus();
    }
    }
    }
    function envText(){
    return [
    'User agent: '+navigator.userAgent,
    'Platform: '+(navigator.platform||'-'),
    'Language: '+(navigator.language||'-'),
    'Languages: '+(navigator.languages||[]).join(', '),
    'Screen: '+screen.width+'x'+screen.height,
    'Viewport: '+window.innerWidth+'x'+window.innerHeight,
    'Pixel ratio: '+(window.devicePixelRatio||1),
    'Timezone: '+(Intl.DateTimeFormat().resolvedOptions().timeZone||'-'),
    'App: Fuey Mini Browser '+Core.VERSION
    ].join('\n');
    }
    function renderPanel(){
    closePanel();
    panel=document.createElement('div');
    panel.className='devtools-panel';
    panel.innerHTML='<div class="devtools-head"><strong>'+t('devtoolsTitle')+'</strong><button type="button" data-devtools-close>'+Core.ICONS.x+'</button></div>'+
    '<div class="devtools-actions"><button type="button" data-devtools-outline>'+t('devtoolsOutline')+'</button><button type="button" data-devtools-edit>'+t('devtoolsEdit')+'</button><button type="button" data-devtools-refresh>'+t('devtoolsRefresh')+'</button></div>'+
    '<div class="devtools-search"><input class="input" data-devtools-search placeholder="'+t('devtoolsSearch')+'"><button type="button" data-devtools-find aria-label="'+t('search')+'" title="'+t('search')+'">'+Core.ICONS.search+'</button></div>'+
    '<div class="devtools-result" data-devtools-result></div>'+
    '<div class="devtools-env-title">'+t('devtoolsEnv')+'</div><pre class="devtools-env" data-devtools-env></pre>';
    document.body.append(panel);
    panel.querySelector('[data-devtools-env]').textContent=envText();
    panel.querySelector('[data-devtools-close]').addEventListener('click',closePanel);
    panel.querySelector('[data-devtools-outline]').addEventListener('click',function(e){toggleOutline();e.currentTarget.classList.toggle('is-on',outlined)});
    panel.querySelector('[data-devtools-edit]').addEventListener('click',function(e){toggleEdit();e.currentTarget.classList.toggle('is-on',editing)});
    panel.querySelector('[data-devtools-refresh]').addEventListener('click',function(){if(window.Browser)Browser.refresh()});
    panel.querySelector('[data-devtools-find]').addEventListener('click',function(){
    var input=panel.querySelector('[data-devtools-search]');
    var count=searchText(input.value.trim());
    panel.querySelector('[data-devtools-result]').textContent=count?t('devtoolsFound')+' '+count:t('devtoolsNoFound');
    });
    panel.querySelector('[data-devtools-search]').addEventListener('keydown',function(e){if(e.key==='Enter')panel.querySelector('[data-devtools-find]').click()});
    }
    function activate(){
    if(root&&root.parentNode)return;
    if(root){root=null}
    style=document.createElement('style');
    style.id='devtools-style';
    style.textContent=[
    '.devtools-fab{position:fixed;left:18px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:99999;height:34px;padding:0 12px;border:1px solid var(--border);border-radius:8px;background:var(--bg-elev);color:var(--text);font-size:12px}',
    '.devtools-panel{position:fixed;left:18px;bottom:calc(64px + (var(--dock-count,1) - 1) * 50px);z-index:100000;width:min(380px,calc(100vw - 36px));max-height:calc(100vh - 120px);overflow:auto;padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--bg-elev);box-shadow:var(--shadow-md)}',
    '[data-left-hand="true"] .devtools-fab,[data-left-hand="true"] .devtools-panel{left:auto;right:18px}',
    '.devtools-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}',
    '.devtools-head button{border:0;background:none;color:var(--text-dim);padding:0}',
    '.devtools-actions{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}',
    '.devtools-actions button,.devtools-search button{height:30px;padding:0 10px;border:1px solid var(--border);border-radius:7px;background:var(--bg);color:var(--text);font-size:12px}',
    '.devtools-search button{width:32px;padding:0;display:grid;place-items:center}',
    '.devtools-search button svg{width:15px;height:15px}',
    '.devtools-actions button.is-on{border-color:var(--accent);color:var(--accent)}',
    '.devtools-search{display:flex;gap:6px}.devtools-search .input{height:30px;font-size:12px}',
    '.devtools-result{font-size:11px;color:var(--text-dim);padding:6px 0;min-height:22px}',
    '.devtools-env-title{font-size:11.5px;color:var(--text-dim);margin-top:4px}',
    '.devtools-env{max-height:200px;overflow:auto;margin:6px 0 0;padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--bg);font-size:10.5px;color:var(--text-dim);white-space:pre-wrap}',
    'html.devtools-outline body,html.devtools-outline body *{outline:1px solid rgba(76,141,255,.55)!important}',
    'html.devtools-outline .devtools-panel,html.devtools-outline .devtools-panel *,html.devtools-outline .devtools-fab{outline:0!important}',
    '.devtools-mark{background:#ffd54a;color:#111}',
    '.devtools-editable{outline:2px dashed var(--accent)!important}'
    ].join('');
    document.head.append(style);
    root=document.createElement('button');
    root.type='button';
    root.className='devtools-fab';
    root.innerHTML='<span class="devworkspace-fab-icon">'+Core.ICONS.settings+'</span><span class="devtools-fab-label">'+t('devtoolsTitle')+'</span>';
    root.addEventListener('click',renderPanel);
    if(window.FueyDock)window.FueyDock.add(root);else document.body.append(root);
    }
    function deactivate(){
    closePanel();
    document.querySelectorAll('.devtools-panel').forEach(function(el){el.remove()});
    clearSearch();
    editing=false;
    outlined=false;
    var vp=document.getElementById('viewport');
    if(vp)vp.querySelectorAll('[contenteditable="true"]').forEach(function(el){el.removeAttribute('contenteditable');el.classList.remove('devtools-editable')});
    document.documentElement.classList.remove('devtools-outline');
    if(root&&window.FueyDock)window.FueyDock.remove(root);else if(root&&root.parentNode)root.remove();
    if(style&&style.parentNode)style.remove();
    root=null;style=null;panel=null;
    }
    window.FueyPlugins.register('devtools',{activate:activate,deactivate:deactivate});
    })();
