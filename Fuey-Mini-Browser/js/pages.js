(function(){
    'use strict';
    window.App=window.App||{};
    var C=window.Core;
    var B=window.Browser;
    var I=C.ICONS;
    function T(k,vars){return C.t(k,vars)}
    
    function backBar(titleKey){
    return'<div class="page-bar"><button class="back-btn" type="button" data-back>'+I.back+' '+T('back')+'</button><h2 class="page-title">'+T(titleKey)+'</h2><span style="width:78px"></span></div>';
    }
    function bindBack(el){var btn=el.querySelector('[data-back]');if(btn)btn.addEventListener('click',function(){B.back()})}
    
    function fetchWithTimeout(url,opts,ms){
    var ctrl=typeof AbortController!=='undefined'?new AbortController():null;
    var timer=setTimeout(function(){if(ctrl)ctrl.abort()},ms);
    var conf=Object.assign({},opts||{});
    if(ctrl)conf.signal=ctrl.signal;
    return fetch(url,conf).then(function(res){clearTimeout(timer);return res},function(err){clearTimeout(timer);throw err});
    }
    
    function fetchGithubRate(token,cb){
    fetchWithTimeout('https://api.github.com/rate_limit',{headers:C.githubHeaders(token),credentials:'omit'},8000)
    .then(function(res){if(res.status===401)throw new Error('auth');if(res.status===403)throw new Error('auth');if(!res.ok)throw new Error('HTTP '+res.status);return res.json()})
    .then(function(data){var r=(data&&data.resources)||{};var s=r.search||r.core||{limit:60,remaining:0,reset:0};var core=r.core||{limit:60,remaining:0};cb(null,{limit:s.limit||60,remaining:s.remaining||0,reset:s.reset||0,coreLimit:core.limit||60,coreRemaining:core.remaining||0})})
    .catch(function(err){cb(err)});
    }
    
    function renderHome(container){
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="home"><div class="home-inner">'+
    '<img class="home-logo-img" src="./images/logo.png" alt="Fuey Mini Browser" draggable="false">'+
    '<div class="home-logo">'+C.escapeHtml(C.settingsStore.get().homeTitle||'Fuey Mini Browser')+(C.isIncognito?'<span class="incognito-badge">'+T('incognito')+'</span>':'')+'</div>'+
    '<form class="search-row" data-form>'+
    '<div class="search-wrap">'+
    '<div class="search-box"><input type="text" placeholder="'+T('searchWeb')+'" autocomplete="off" spellcheck="false" data-input></div>'+
    '<div class="search-history" data-history hidden></div>'+
    '</div>'+
    '<button class="search-btn" type="submit" title="'+T('search')+'">'+I.searchBig+'</button>'+
    '<button class="ai-btn" type="button" data-ai title="'+T('aiChat')+'">'+I.sparkle+'<span>'+T('ai')+'</span></button>'+
    '</form>'+
    '<div class="shortcuts" data-shortcuts></div>'+
    '</div></div>';
    var form=el.querySelector('[data-form]');
    var input=el.querySelector('[data-input]');
    var aiBtn=el.querySelector('[data-ai]');
    var shortcuts=el.querySelector('[data-shortcuts]');
    var historyBox=el.querySelector('[data-history]');

    
    function tileInner(url){
    var src=C.faviconImg(url);
    if(!src)return'<span style="display:grid;place-items:center;color:var(--text-faint)">'+I.globe+'</span>';
    return src;
    }
    
    function renderShortcuts(){
    var items=C.shortcutsStore.get().items;
    shortcuts.innerHTML=items.map(function(item){
    return'<div class="shortcut" data-id="'+item.id+'">'+
    '<button class="shortcut-open" type="button" data-open="'+C.escapeHtml(item.url)+'">'+
    '<span class="shortcut-tile">'+tileInner(item.url)+'</span>'+
    '<span class="shortcut-name">'+C.escapeHtml(item.name)+'</span>'+
    '</button>'+
    '</div>';
    }).join('')+
    '<div class="shortcut shortcut-add"><button class="shortcut-open" type="button" data-add><span class="shortcut-tile">'+I.plusBig+'</span><span class="shortcut-name">'+T('add')+'</span></button></div>';
    }
    
    function renderHistoryDropdown(){
    var items=C.historyStore.get().items.slice(0,8);
    if(!items.length){historyBox.hidden=true;return}
    var html='<div class="search-history-label"><span>'+T('recentSearches')+'</span><button class="search-history-clear" type="button" data-clear-history>'+T('clearSearchHistory')+'</button></div>';
    html+=items.map(function(it){
    var icon=C.faviconImg(it.url)||I.globeSmall;
    return'<div class="search-history-row"><button class="search-history-item" type="button" data-url="'+C.escapeHtml(it.url)+'">'+icon+'<span class="search-history-text">'+C.escapeHtml(it.title||it.url)+'</span></button><button class="search-history-del" type="button" data-del-history="'+C.escapeHtml(it.url)+'" aria-label="'+T('delete')+'" title="'+T('delete')+'">'+C.ICONS.x+'</button></div>';
    }).join('');
    historyBox.innerHTML=html;
    historyBox.hidden=false;
    }
    
    function openAdd(){
    var body=document.createElement('div');
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('name')+'</span><input class="input" data-name maxlength="32"></div>'+
    '<div class="modal-field"><span class="modal-field-label">'+T('url')+'</span><input class="input" data-url placeholder="https://..." autocomplete="off"></div>';
    C.openModal({title:T('addShortcut'),body:body,confirmText:T('add'),onConfirm:function(){
    var name=body.querySelector('[data-name]').value.trim();
    var url=C.normalizeUrl(body.querySelector('[data-url]').value);
    if(!name){C.toast(T('nameRequired'),'error');return false}
    if(!url){C.toast(T('urlRequired'),'error');return false}
    C.shortcutsStore.set(function(s){return{items:s.items.concat([{id:C.uid(),name:name,url:url}])}});
    C.toast(T('shortcutAdded'));
    }});
    }
    
    form.addEventListener('submit',function(e){e.preventDefault();var v=input.value.trim();if(!v)return;historyBox.hidden=true;var eng=C.settingsStore.get().engine;if(C.isGithubEngine(eng)){C.githubStore.set({query:v});B.navigatePage('/github');return}B.openUrl(C.resolveTarget(v,eng))});
    aiBtn.addEventListener('click',function(){if(window.App&&window.App.openAiDrawer)window.App.openAiDrawer()});
    
    input.addEventListener('click',function(){renderHistoryDropdown()});
    input.addEventListener('blur',function(){setTimeout(function(){historyBox.hidden=true},200)});
    historyBox.addEventListener('mousedown',function(e){e.preventDefault()});
    historyBox.addEventListener('click',function(e){
    if(e.target.closest('[data-clear-history]')){
    C.confirmDialog(T('clearConfirm'),function(){
    C.historyStore.set({items:[]});
    historyBox.hidden=true;
    C.toast(T('searchHistoryCleared'));
    });
    return;
    }
    var del=e.target.closest('[data-del-history]');
    if(del){
    var target=del.dataset.delHistory;
    C.confirmDialog(T('deleteConfirm'),function(){
    C.historyStore.set(function(s){return{items:s.items.filter(function(it){return it.url!==target})}});
    renderHistoryDropdown();
    });
    return;
    }
    var item=e.target.closest('[data-url]');
    if(item){B.openUrl(item.dataset.url);historyBox.hidden=true;input.blur()}
    });
    
    var shortcutMenu=null;
    function closeShortcutMenu(){if(shortcutMenu&&shortcutMenu.parentNode)shortcutMenu.remove();shortcutMenu=null}
    function openShortcutEdit(item){
    var body=document.createElement('div');
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('name')+'</span><input class="input" data-name value="'+C.escapeHtml(item.name)+'" maxlength="32"></div><div class="modal-field"><span class="modal-field-label">'+T('url')+'</span><input class="input" data-url value="'+C.escapeHtml(item.url)+'" autocomplete="off"></div>';
    C.openModal({title:T('edit'),body:body,confirmText:T('save'),onConfirm:function(){
    var name=body.querySelector('[data-name]').value.trim();
    var url=body.querySelector('[data-url]').value.trim();
    if(!name||!url){C.toast(T('nameRequired'),'error');return false}
    C.shortcutsStore.set(function(s){return{items:s.items.map(function(x){return x.id===item.id?Object.assign({},x,{name:name,url:url}):x})}});
    C.toast(T('saved'));
    return true;
    }});
    }
    function openShortcutMenu(item,x,y){
    closeShortcutMenu();
    var menu=document.createElement('div');
    menu.className='shortcut-context-menu';
    menu.innerHTML='<button type="button" data-sc-edit>'+T('edit')+'</button><button type="button" class="is-danger" data-sc-delete>'+T('delete')+'</button>';
    document.body.append(menu);
    menu.style.left=Math.min(x,window.innerWidth-140)+'px';
    menu.style.top=Math.min(y,window.innerHeight-90)+'px';
    menu.addEventListener('click',function(e){
    if(e.target.closest('[data-sc-edit]')){closeShortcutMenu();openShortcutEdit(item);return}
    if(e.target.closest('[data-sc-delete]')){
    closeShortcutMenu();
    C.confirmDialog(T('deleteConfirm'),function(){
    C.shortcutsStore.set(function(s){return{items:s.items.filter(function(x){return x.id!==item.id})}});
    C.toast(T('deleted'));
    });
    }
    });
    shortcutMenu=menu;
    setTimeout(function(){document.addEventListener('click',closeShortcutMenu,{once:true})},0);
    }
    shortcuts.addEventListener('contextmenu',function(e){
    var sc=e.target.closest('.shortcut');
    if(!sc||sc.classList.contains('shortcut-add'))return;
    e.preventDefault();
    var item=C.shortcutsStore.get().items.find(function(x){return x.id===sc.dataset.id});
    if(item)openShortcutMenu(item,e.clientX,e.clientY);
    });
    shortcuts.addEventListener('click',function(e){
    if(e.target.closest('[data-add]')){openAdd();return}
    var open=e.target.closest('[data-open]');
    if(open)B.openUrl(open.dataset.open);
    });
    var unsub=C.shortcutsStore.subscribe(renderShortcuts);
    renderShortcuts();
    container.append(el);
    return{destroy:function(){unsub()}};
    }
    
    function renderAiSettings(container,opts){
    opts=opts||{};
    var el=document.createElement('div');
    if(!opts.embedded)el.className='page';
    el.innerHTML=(opts.embedded?'':'<div class="page-inner">'+backBar('aiSection'))+
    '<div class="ai-cat-switch" role="tablist">'+
    '<button class="is-active" type="button" data-ai-cat-btn="language" role="tab">'+I.chat+'<span>'+T('languageModels')+'</span></button>'+
    '<button type="button" data-ai-cat-btn="voice" role="tab">'+I.speaker+'<span>'+T('voiceModels')+'</span></button>'+
    '</div>'+
    '<div class="ai-cat-pane" data-ai-cat="language">'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('languageModels')+'</h3><div class="settings-list">'+
    '<div class="setting-row" style="grid-template-columns:1fr"><div><div class="setting-label">'+T('provider')+'</div><div class="provider-picker" data-provider-picker></div></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('endpoint')+'</span><div class="setting-control"><input class="input" data-endpoint autocomplete="off" placeholder="https://api.example.com/v1/chat/completions"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('apiKey')+'</span><div class="setting-control"><input class="input" type="password" data-key autocomplete="off"></div></div>'+
    '</div></section>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('chatSection')+'</h3><div class="settings-list">'+
    '<div class="setting-row"><span class="setting-label">'+T('aiGoal')+'</span><div class="setting-control" data-sel="persona"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('chatModel')+'</span><div class="setting-control"><div class="model-control"><input class="input" data-chat-model autocomplete="off" placeholder="'+T('modelPlaceholder')+'"><div data-sel="chat-model-select"></div><button class="btn" type="button" data-fetch-models>'+T('fetchModels')+'</button></div></div></div>'+
    '<div class="setting-row" style="grid-template-columns:1fr"><span class="models-status" data-models-status></span></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('temperature')+'</span><div class="setting-control"><input class="input" type="number" min="0" max="2" step="0.1" data-chat-temp></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('thinking')+'</span><div class="setting-control" data-sel="chat-thinking"></div></div>'+
    '</div></section>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('transSection')+'</h3><div class="settings-list">'+
    '<div class="setting-row"><span class="setting-label">'+T('transModel')+'</span><div class="setting-control"><div class="model-control"><input class="input" data-trans-model autocomplete="off" placeholder="'+T('modelPlaceholder')+'"><div data-sel="trans-model-select"></div></div></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('transStrength')+'</span><div class="setting-control"><input class="input" type="number" min="0" max="2" step="0.1" data-trans-temp></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('transTarget')+'</span><div class="setting-control" data-sel="trans-target"></div></div>'+
    '<div class="setting-row" style="grid-template-columns:1fr"><span class="setting-hint">'+T('transDisclaimer')+'</span></div>'+
    '</div></section>'+
    '</div>'+
    '<div class="ai-cat-pane" data-ai-cat="voice" hidden>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('voiceModels')+'</h3><div class="settings-list">'+
    '<div class="setting-row" style="grid-template-columns:1fr"><div><div class="setting-label">'+T('provider')+'</div><div class="provider-picker" data-voice-picker></div></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('endpoint')+'</span><div class="setting-control"><input class="input" data-voice-endpoint autocomplete="off" placeholder="https://api.example.com/v1/audio/speech"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('apiKey')+'</span><div class="setting-control"><input class="input" type="password" data-voice-key autocomplete="off"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('voiceModel')+'</span><div class="setting-control"><div class="model-control"><input class="input" data-voice-model autocomplete="off" placeholder="'+T('modelPlaceholder')+'"><div data-sel="voice-model-select"></div><button class="btn" type="button" data-voice-fetch>'+T('fetchModels')+'</button></div></div></div>'+
    '<div class="setting-row" style="grid-template-columns:1fr"><span class="models-status" data-voice-status></span></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('voiceName')+'</span><div class="setting-control"><input class="input" data-voice-voice autocomplete="off" placeholder="alloy"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('voiceSpeed')+'</span><div class="setting-control"><input class="input" type="number" min="0.5" max="2" step="0.1" data-voice-speed></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('voiceTest')+'</span><div class="setting-control"><button class="btn" type="button" data-voice-test>'+T('voiceTest')+'</button></div></div>'+
    '<div class="setting-row" style="grid-template-columns:1fr"><span class="setting-hint">'+T('voiceHint')+'</span></div>'+
    '</div></section>'+
    '</div>'+
    '<div style="display:flex;justify-content:flex-end;gap:10px;margin-top:24px">'+(opts.embedded?'':'<button class="btn" type="button" data-cancel>'+T('cancel')+'</button>')+'<button class="btn btn--primary" type="button" data-save>'+T('save')+'</button></div>'+
    (opts.embedded?'':'</div>');
    if(!opts.embedded)bindBack(el);
    var ai=C.aiStore.get();
    var endpointInput=el.querySelector('[data-endpoint]');
    var keyInput=el.querySelector('[data-key]');
    var chatModelInput=el.querySelector('[data-chat-model]');
    var chatTempInput=el.querySelector('[data-chat-temp]');
    var transModelInput=el.querySelector('[data-trans-model]');
    var transTempInput=el.querySelector('[data-trans-temp]');
    var statusEl=el.querySelector('[data-models-status]');
    var statusRow=statusEl.parentNode;
    var fetchBtn=el.querySelector('[data-fetch-models]');
    statusRow.hidden=true;
    function setStatus(msg,kind){statusEl.textContent=msg;statusEl.className='models-status'+(kind?' is-'+kind:'');statusRow.hidden=!msg}
    var providerValue=ai.provider||'custom';
    var voiceProviderVal=(ai.voice&&ai.voice.provider)||'openai';
    function renderPicker(picker,current,onPick){
    picker.innerHTML=Object.keys(C.PROVIDERS).map(function(k){
    var p=C.PROVIDERS[k];
    var on=k===current?' is-active':'';
    return'<button class="provider-item'+on+'" type="button" data-provider="'+k+'"><span class="provider-badge" style="--pc:'+p.color+'" data-badge="'+C.escapeHtml(p.badge)+'"><img src="./images/artificial_intelligence/'+k+'.png" alt="" loading="lazy" draggable="false"></span><span class="provider-name">'+C.escapeHtml(p.labelKey?T(p.labelKey):p.label)+'</span></button>';
    }).join('');
    picker.querySelectorAll('.provider-badge img').forEach(function(img){
    img.addEventListener('error',function(){
    var badge=img.parentNode;
    img.remove();
    badge.classList.add('is-letter');
    badge.textContent=badge.getAttribute('data-badge')||'';
    });
    });
    picker.onclick=function(e){var btn=e.target.closest('[data-provider]');if(btn)onPick(btn.dataset.provider)};
    }
    var picker=el.querySelector('[data-provider-picker]');
    function renderProviders(){renderPicker(picker,providerValue,selectProvider)}
    function selectProvider(k){
    var p=C.PROVIDERS[k];if(!p)return;
    providerValue=k;
    endpointInput.value=p.endpoint||'';
    chatModelInput.value=p.model||'';
    transModelInput.value=p.model||'';
    renderProviders();
    }
    renderProviders();
    var voicePicker=el.querySelector('[data-voice-picker]');
    function renderVoiceProviders(){renderPicker(voicePicker,voiceProviderVal,function(k){voiceProviderVal=k;renderVoiceProviders()})}
    renderVoiceProviders();
    var personaSel=C.createSelect({value:ai.chat.persona||'general',items:C.AI_PERSONAS.map(function(p){return{value:p.id,label:T(p.label)}}),width:'220px'});
    el.querySelector('[data-sel="persona"]').append(personaSel.el);
    var chatThinkingSel=C.createSelect({value:ai.chat.thinking,items:C.THINKING_KEYS.map(function(k){return{value:k,label:T(k)}})});
    el.querySelector('[data-sel="chat-thinking"]').append(chatThinkingSel.el);
    var transTargetSel=C.createSelect({value:ai.translate.target,items:C.TRANS_LANGS.map(function(l){return{value:l.code,label:l.name}}),width:'240px'});
    el.querySelector('[data-sel="trans-target"]').append(transTargetSel.el);
    var voiceModelInput=el.querySelector('[data-voice-model]');
    var voiceEndpointInput=el.querySelector('[data-voice-endpoint]');
    var voiceKeyInput=el.querySelector('[data-voice-key]');
    voiceEndpointInput.value=(ai.voice&&ai.voice.endpoint)||'';
    voiceKeyInput.value=(ai.voice&&ai.voice.apiKey)||'';
    voiceModelInput.value=(ai.voice&&ai.voice.model)||'';
    var voiceVoiceInput=el.querySelector('[data-voice-voice]');
    var voiceSpeedInput=el.querySelector('[data-voice-speed]');
    voiceVoiceInput.value=(ai.voice&&ai.voice.voice)||'alloy';
    voiceSpeedInput.value=(ai.voice&&ai.voice.speed)||1;
    var voiceStatusEl=el.querySelector('[data-voice-status]');
    var voiceStatusRow=voiceStatusEl.parentNode;
    voiceStatusRow.hidden=true;
    function setVoiceStatus(msg,kind){voiceStatusEl.textContent=msg;voiceStatusEl.className='models-status'+(kind?' is-'+kind:'');voiceStatusRow.hidden=!msg}
    var voiceModelSel=C.createSelect({value:ai.voice&&ai.voice.model||'',items:(ai.voice&&ai.voice.model?[{value:ai.voice.model,label:ai.voice.model}]:[]),width:'190px',onChange:function(v){voiceModelInput.value=v}});
    var voiceModelWrap=el.querySelector('[data-sel="voice-model-select"]');
    voiceModelWrap.append(voiceModelSel.el);
    voiceModelWrap.hidden=!(ai.voice&&ai.voice.model);
    var chatModelSel=C.createSelect({value:ai.chat.model||'',items:(ai.chat.model?[{value:ai.chat.model,label:ai.chat.model}]:[]),width:'190px',onChange:function(v){chatModelInput.value=v}});
    var chatModelWrap=el.querySelector('[data-sel="chat-model-select"]');
    chatModelWrap.append(chatModelSel.el);
    chatModelWrap.hidden=!ai.chat.model;
    var transModelSel=C.createSelect({value:ai.translate.model||'',items:(ai.translate.model?[{value:ai.translate.model,label:ai.translate.model}]:[]),width:'190px',onChange:function(v){transModelInput.value=v}});
    var transModelWrap=el.querySelector('[data-sel="trans-model-select"]');
    transModelWrap.append(transModelSel.el);
    transModelWrap.hidden=!ai.translate.model;
    endpointInput.value=ai.endpoint||'';
    keyInput.value=ai.apiKey||'';
    chatModelInput.value=ai.chat.model||'';
    chatTempInput.value=ai.chat.temperature;
    transModelInput.value=ai.translate.model||'';
    transTempInput.value=ai.translate.temperature;
    function applyModelList(list){
    var items=list.map(function(id){return{value:id,label:id}});
    chatModelSel.setItems(items);
    transModelSel.setItems(items);
    chatModelWrap.hidden=false;
    transModelWrap.hidden=false;
    if(!chatModelInput.value)chatModelInput.value=chatModelSel.getValue();
    if(!transModelInput.value)transModelInput.value=transModelSel.getValue();
    }
    function fetchModels(){
    var endpoint=endpointInput.value.trim();
    var key=keyInput.value.trim();
    if(!endpoint){setStatus(T('fetchModelsFail',{msg:'endpoint'}),'error');return}
    var headers={'Content-Type':'application/json'};
    if(/api\.anthropic\.com/i.test(endpoint)){
    if(key)headers['x-api-key']=key;
    headers['anthropic-version']='2023-06-01';
    headers['anthropic-dangerous-direct-browser-access']='true';
    }else if(key){headers.Authorization='Bearer '+key}
    fetchBtn.disabled=true;
    fetchBtn.textContent=T('fetchingModels');
    setStatus(T('fetchingModels'));
    var ctrl=typeof AbortController!=='undefined'?new AbortController():null;
    var timer=setTimeout(function(){if(ctrl)ctrl.abort()},15000);
    var conf={headers:headers,credentials:'omit'};
    if(ctrl)conf.signal=ctrl.signal;
    fetch(C.modelsEndpoint(endpoint),conf)
    .then(function(res){if(!res.ok)throw new Error('HTTP '+res.status);return res.json()})
    .then(function(data){
    var raw=(data&&(data.data||data.models))||[];
    var list=raw.map(function(m){return typeof m==='string'?m:(m.id||m.name||m.display_name||'')}).filter(Boolean);
    list=list.filter(function(v,i){return list.indexOf(v)===i});
    if(!list.length)throw new Error(T('modelsEmpty'));
    applyModelList(list);
    setStatus(T('fetchModelsOk',{n:list.length}),'ok');
    }).catch(function(err){
    setStatus(T('fetchModelsFail',{msg:err.message}),'error');
    }).then(function(){
    clearTimeout(timer);
    fetchBtn.disabled=false;
    fetchBtn.textContent=T('fetchModels');
    });
    }
    fetchBtn.addEventListener('click',fetchModels);
    function voiceModelsUrl(){
    var base=voiceEndpointInput.value.trim().replace(/\/audio\/speech\/?$/i,'');
    return C.modelsEndpoint(base);
    }
    function fetchVoiceModels(){
    var url=voiceModelsUrl();
    var key=voiceKeyInput.value.trim();
    if(!url){setVoiceStatus(T('fetchModelsFail',{msg:'endpoint'}),'error');return}
    setVoiceStatus(T('fetchingModels'));
    var headers={};
    if(key)headers.Authorization='Bearer '+key;
    fetch(url,{headers:headers,credentials:'omit'})
    .then(function(res){if(!res.ok)throw new Error('HTTP '+res.status);return res.json()})
    .then(function(data){
    var raw=(data&&(data.data||data.models))||[];
    var list=raw.map(function(m){return typeof m==='string'?m:(m.id||m.name||m.display_name||'')}).filter(Boolean);
    list=list.filter(function(v,i){return list.indexOf(v)===i});
    if(!list.length)throw new Error(T('modelsEmpty'));
    voiceModelSel.setItems(list.map(function(id){return{value:id,label:id}}));
    voiceModelWrap.hidden=false;
    if(!voiceModelInput.value)voiceModelInput.value=voiceModelSel.getValue();
    setVoiceStatus(T('fetchModelsOk',{n:list.length}),'ok');
    }).catch(function(err){setVoiceStatus(T('fetchModelsFail',{msg:err.message}),'error')});
    }
    function testVoice(){
    var endpoint=voiceEndpointInput.value.trim();
    var model=voiceModelInput.value.trim();
    var key=voiceKeyInput.value.trim();
    if(!endpoint||!model){setVoiceStatus(T('voiceTestNeed'),'error');return}
    setVoiceStatus(T('ttsGenerating'));
    var headers={'Content-Type':'application/json'};
    if(key)headers.Authorization='Bearer '+key;
    fetch(endpoint,{method:'POST',headers:headers,body:JSON.stringify({model:model,input:'Hello, this is a voice test.',voice:voiceVoiceInput.value.trim()||'alloy',speed:parseFloat(voiceSpeedInput.value)||1})})
    .then(function(res){
    if(!res.ok)return res.text().then(function(t){throw new Error(t||('HTTP '+res.status))});
    return res.blob();
    })
    .then(function(blob){
    var audio=new Audio(URL.createObjectURL(blob));
    audio.play();
    setVoiceStatus(T('voiceTestOk'),'ok');
    }).catch(function(err){setVoiceStatus(T('voiceTestFail',{msg:err.message}),'error')});
    }
    el.querySelector('[data-voice-fetch]').addEventListener('click',fetchVoiceModels);
    el.querySelector('[data-voice-test]').addEventListener('click',testVoice);
    el.querySelectorAll('[data-ai-cat-btn]').forEach(function(btn){
    btn.addEventListener('click',function(){
    var cat=btn.dataset.aiCatBtn;
    el.querySelectorAll('[data-ai-cat-btn]').forEach(function(b){b.classList.toggle('is-active',b===btn)});
    el.querySelectorAll('[data-ai-cat]').forEach(function(p){p.hidden=p.dataset.aiCat!==cat});
    });
    });
    el.querySelector('[data-save]').addEventListener('click',function(){
    C.aiStore.set({provider:providerValue,endpoint:endpointInput.value.trim(),apiKey:keyInput.value.trim(),chat:{model:chatModelInput.value.trim(),temperature:parseFloat(chatTempInput.value)||0,thinking:chatThinkingSel.getValue(),persona:personaSel.getValue()},translate:{model:transModelInput.value.trim(),temperature:parseFloat(transTempInput.value)||0,thinking:ai.translate.thinking,target:transTargetSel.getValue()},voice:{provider:voiceProviderVal,endpoint:voiceEndpointInput.value.trim(),apiKey:voiceKeyInput.value.trim(),model:voiceModelInput.value.trim(),voice:voiceVoiceInput.value.trim()||'alloy',speed:parseFloat(voiceSpeedInput.value)||1}});
    C.toast(T('saved'));
    });
    if(!opts.embedded)el.querySelector('[data-cancel]').addEventListener('click',function(){B.back()});
    container.append(el);
    return{destroy:function(){C.closeAllSelects()}};
    }
    B.renderAiSettings=renderAiSettings;
    function renderPasswords(container){
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+
    backBar('passwords')+
    '<div class="list-head"><span class="setting-hint">'+T('managePasswords')+'</span><button class="btn btn--primary" type="button" data-create>'+T('add')+'</button></div>'+
    '<div class="list-body" data-list></div>'+
    '</div>';
    bindBack(el);
    var list=el.querySelector('[data-list]');
    var createBtn=el.querySelector('[data-create]');
    var revealed=new Set();
    function renderList(){
    var items=C.passwordsStore.get().items;
    if(!items.length){list.innerHTML='<div class="empty">'+T('noPasswords')+'</div>';list.style.borderTop='none';return}
    list.style.borderTop='';
    list.innerHTML=items.map(function(it){
    var open=revealed.has(it.id);
    var icon=C.faviconImg(it.domain)||I.globeSmall;
    return'<div class="list-row" data-id="'+it.id+'">'+
    '<div class="list-row-icon">'+icon+'</div>'+
    '<div><div class="list-row-name">'+C.escapeHtml(it.domain)+'</div><div class="list-row-meta">'+C.escapeHtml(it.username||'—')+' · '+C.formatDate(it.createdAt)+'</div></div>'+
    '<div class="list-row-actions">'+
    '<code class="code">'+C.escapeHtml(open?(it.plain||'••••••••'):C.maskKey(it.plain||'••••••••'))+'</code>'+
    '<button class="ghost-btn" type="button" data-toggle>'+(open?I.eyeOff:I.eye)+'</button>'+
    '<button class="ghost-btn" type="button" data-copy>'+I.copy+'</button>'+
    '<button class="ghost-btn is-danger" type="button" data-delete>'+I.trash+'</button>'+
    '</div></div>';
    }).join('');
    items.forEach(function(it){if(!it._plainLoaded&&it.cipher){C.decrypt(it.cipher).then(function(plain){it.plain=plain;it._plainLoaded=true;if(revealed.has(it.id))renderList()})}});
    }
    function openCreate(){
    var body=document.createElement('div');
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('domain')+'</span><input class="input" data-domain placeholder="example.com"></div>'+
    '<div class="modal-field"><span class="modal-field-label">'+T('username')+'</span><input class="input" data-username></div>'+
    '<div class="modal-field"><span class="modal-field-label">'+T('password')+'</span><input class="input" type="password" data-password></div>';
    C.openModal({title:T('addPassword'),body:body,confirmText:T('save'),onConfirm:function(){
    var domain=body.querySelector('[data-domain]').value.trim();
    var username=body.querySelector('[data-username]').value.trim();
    var password=body.querySelector('[data-password]').value;
    if(!domain||!password){C.toast(T('nameRequired'),'error');return false}
    C.encrypt(password).then(function(cipher){
    C.passwordsStore.set(function(s){
    return{items:[{id:C.uid(),domain:domain.replace(/^https?:\/\//,'').replace(/\/$/,''),username:username,cipher:cipher,plain:password,_plainLoaded:true,createdAt:Date.now()}].concat(s.items)};
    });
    renderList();
    });
    return false;
    }});
    }
    list.addEventListener('click',function(e){
    var row=e.target.closest('[data-id]');
    if(!row)return;
    var id=row.dataset.id;
    var item=C.passwordsStore.get().items.find(function(x){return x.id===id});
    if(!item)return;
    if(e.target.closest('[data-toggle]')){if(revealed.has(id))revealed.delete(id);else revealed.add(id);if(item.cipher&&!item._plainLoaded){C.decrypt(item.cipher).then(function(plain){item.plain=plain;item._plainLoaded=true;renderList()})}else renderList();return}
    if(e.target.closest('[data-copy]')){var p=item.cipher&&!item._plainLoaded?C.decrypt(item.cipher):Promise.resolve(item.plain||'');p.then(function(v){C.copyText(v).then(function(){C.toast(T('copied'))})});return}
    if(e.target.closest('[data-delete]')){C.confirmDialog(T('deleteConfirm'),function(){C.passwordsStore.set(function(s){return{items:s.items.filter(function(x){return x.id!==id})}});revealed.delete(id);renderList();C.toast(T('deleted'))})}
    });
    createBtn.addEventListener('click',openCreate);
    var unsub=C.passwordsStore.subscribe(renderList);
    renderList();
    container.append(el);
    return{destroy:unsub};
    }
    
    function renderBookmarksManage(container){
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+
    backBar('manageBookmarks')+
    '<div class="list-head"><span class="setting-hint">'+T('manageBookmarks')+'</span><button class="btn" type="button" data-groups>'+T('bookmarkGroups')+'</button><button class="btn btn--primary" type="button" data-create>'+T('add')+'</button></div>'+
    '<div class="list-body" data-list></div>'+
    '</div>';
    bindBack(el);
    var list=el.querySelector('[data-list]');
    var createBtn=el.querySelector('[data-create]');
    function renderList(){
    var items=C.bookmarksStore.get().items;
    if(!items.length){list.innerHTML='<div class="empty">'+T('noBookmarks')+'</div>';list.style.borderTop='none';return}
    list.style.borderTop='';
    list.innerHTML=items.map(function(it){
    var icon=C.faviconImg(it.url)||I.globeSmall;
    return'<div class="list-row" data-id="'+it.id+'">'+
    '<div class="list-row-icon">'+icon+'</div>'+
    '<div><div class="list-row-name">'+C.escapeHtml(it.name)+'</div><div class="list-row-meta">'+C.escapeHtml(it.url)+'</div></div>'+
    '<div class="list-row-actions"><button class="ghost-btn" type="button" data-open>'+I.search+'</button><button class="ghost-btn is-danger" type="button" data-delete>'+I.trash+'</button></div>'+
    '</div>';
    }).join('');
    }
    list.addEventListener('click',function(e){
    var row=e.target.closest('[data-id]');
    if(!row)return;
    var id=row.dataset.id;
    var item=C.bookmarksStore.get().items.find(function(x){return x.id===id});
    if(!item)return;
    if(e.target.closest('[data-open]')){B.openUrl(item.url);return}
    if(e.target.closest('[data-delete]')){C.confirmDialog(T('deleteConfirm'),function(){C.bookmarksStore.set(function(s){return{items:s.items.filter(function(x){return x.id!==id})}});renderList();C.toast(T('deleted'))})}
    });
    createBtn.addEventListener('click',function(){B.openBookmarkDialog(null)});
    el.querySelector('[data-groups]').addEventListener('click',function(){
    var body=document.createElement('div');
    function renderGroups(){
    var groups=C.bookmarksStore.get().groups||[];
    body.innerHTML=groups.map(function(g){
    return'<div class="bookmark-group-row" data-gid="'+g.id+'"><input class="input" data-gname value="'+C.escapeHtml(g.name)+'"><button class="ghost-btn" type="button" data-gsave>'+T('save')+'</button><button class="ghost-btn is-danger" type="button" data-gdel>'+I.trash+'</button></div>';
    }).join('')+'<div class="bookmark-group-add"><input class="input" data-new-group placeholder="'+T('bookmarkGroups')+'"><button class="btn" type="button" data-add-group>'+T('add')+'</button></div>';
    }
    renderGroups();
    var modal=C.openModal({title:T('bookmarkGroups'),body:body,confirmText:T('close'),cancelText:'',onConfirm:function(){return true}});
    body.addEventListener('click',function(e){
    var row=e.target.closest('[data-gid]');
    if(e.target.closest('[data-add-group]')){
    var name=body.querySelector('[data-new-group]').value.trim();
    if(!name)return;
    C.bookmarksStore.set(function(s){return{groups:(s.groups||[]).concat([{id:C.uid(),name:name}])}});
    modal.close();el.querySelector('[data-groups]').click();return;
    }
    if(!row)return;
    var id=row.dataset.gid;
    if(e.target.closest('[data-gsave]')){
    var name=row.querySelector('[data-gname]').value.trim();
    C.bookmarksStore.set(function(s){return{groups:(s.groups||[]).map(function(g){return g.id===id?Object.assign({},g,{name:name}):g})}});
    C.toast(T('saved'));return;
    }
    if(e.target.closest('[data-gdel]')){
    C.confirmDialog(T('deleteConfirm'),function(){
    C.bookmarksStore.set(function(s){return{groups:(s.groups||[]).filter(function(g){return g.id!==id}),items:(s.items||[]).map(function(b){return b.groupId===id?Object.assign({},b,{groupId:'default'}):b})}});
    modal.close();el.querySelector('[data-groups]').click();
    });
    }
    });
    });
    var unsub=C.bookmarksStore.subscribe(renderList);
    renderList();
    container.append(el);
    return{destroy:unsub};
    }
    
    function renderHistory(container){
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+
    backBar('history')+
    '<div class="list-head"><input class="input" data-search placeholder="'+T('search')+'" style="flex:1;max-width:320px"><button class="btn btn--danger" type="button" data-clear>'+T('delete')+'</button></div>'+
    '<div class="list-body" data-list></div>'+
    '</div>';
    bindBack(el);
    var list=el.querySelector('[data-list]');
    var searchInput=el.querySelector('[data-search]');
    var clearBtn=el.querySelector('[data-clear]');
    function renderList(){
    var q=searchInput.value.trim().toLowerCase();
    var items=C.historyStore.get().items.filter(function(it){if(!q)return true;return(it.url+' '+it.title).toLowerCase().indexOf(q)>=0});
    if(!items.length){list.innerHTML='<div class="empty">'+T('noHistory')+'</div>';list.style.borderTop='none';return}
    list.style.borderTop='';
    list.innerHTML=items.map(function(it){
    var icon=C.faviconImg(it.url)||I.globeSmall;
    return'<div class="list-row" data-id="'+it.id+'">'+
    '<div class="list-row-icon">'+icon+'</div>'+
    '<div><div class="list-row-name">'+C.escapeHtml(it.title)+'</div><div class="list-row-meta">'+C.escapeHtml(it.url)+'</div></div>'+
    '<div class="list-row-actions"><button class="ghost-btn" type="button" data-open>'+I.search+'</button><button class="ghost-btn is-danger" type="button" data-delete>'+I.trash+'</button></div>'+
    '</div>';
    }).join('');
    }
    list.addEventListener('click',function(e){
    var row=e.target.closest('[data-id]');
    if(!row)return;
    var id=row.dataset.id;
    var item=C.historyStore.get().items.find(function(x){return x.id===id});
    if(!item)return;
    if(e.target.closest('[data-open]')){B.openUrl(item.url);return}
    if(e.target.closest('[data-delete]')){C.confirmDialog(T('deleteConfirm'),function(){C.historyStore.set(function(s){return{items:s.items.filter(function(x){return x.id!==id})}});renderList();C.toast(T('deleted'))})}
    });
    searchInput.addEventListener('input',renderList);
    clearBtn.addEventListener('click',function(){C.confirmDialog(T('clearConfirm'),function(){C.historyStore.set({items:[]});renderList();C.toast(T('searchHistoryCleared'))},{title:T('clearSearchHistory')})});
    var unsub=C.historyStore.subscribe(renderList);
    renderList();
    container.append(el);
    return{destroy:unsub};
    }
    
    function renderDownloads(container){
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+backBar('downloads')+'<div class="list-body" data-list></div></div>';
    bindBack(el);
    var list=el.querySelector('[data-list]');
    var items=C.downloadsStore.get().items;
    if(!items.length)list.innerHTML='<div class="empty">'+T('noDownloads')+'</div>';
    else list.innerHTML=items.map(function(it){
    return'<div class="list-row"><div class="list-row-icon">'+I.download+'</div><div><div class="list-row-name">'+C.escapeHtml(it.name)+'</div><div class="list-row-meta">'+C.formatDate(it.ts)+'</div></div><div></div></div>';
    }).join('');
    container.append(el);
    return{destroy:function(){}};
    }
    
    function renderAbout(container){
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+backBar('help')+
    '<section class="about-hero">'+
    '<div class="about-logo">Fuey Mini Browser</div>'+
    '<div class="about-version">'+C.VERSION+' · 2026-12-06</div>'+
    '</section>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('help')+'</h3><div class="settings-list">'+
    '<div class="setting-row"><div><div class="setting-label">'+T('userAgreement')+'</div><div class="setting-hint">Fuey Mini Browser</div></div><div class="setting-control"><button class="btn" type="button" data-agreement>'+T('show')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('aboutUs')+'</div><div class="setting-hint">Fuey Mini Browser · '+T('aboutTagline')+'</div></div><div class="setting-control"><button class="btn" type="button" data-about>'+T('show')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('website')+'</div><div class="setting-hint">https://fueyseek.github.io</div></div><div class="setting-control"><button class="btn" type="button" data-site>'+T('openSite')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('fontLicenses')+'</div><div class="setting-hint">'+T('fontLicenseHint')+'</div></div><div class="setting-control"><button class="btn" type="button" data-licenses>'+T('show')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('checkUpdate')+'</div><div class="setting-hint">v26.12.6.0</div></div><div class="setting-control"><button class="btn" type="button" data-update>'+T('checkUpdate')+'</button></div></div>'+
    '</div></section>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('aboutUs')+'</h3>'+
    '<p class="about-text">'+T('aboutDescription')+'</p>'+
    '<p class="about-text">'+T('officialSite')+'<a href="https://fueyseek.github.io" data-site-link>fueyseek.github.io</a></p>'+
    '</section>'+
    '<div class="copyright"><span class="copyright-pill">© 2020-2026 Fuey All Rights Reserved</span></div>'+
    '</div>';
    bindBack(el);
    function openAgreement(){
    var body=document.createElement('div');
    var text=document.createElement('div');
    text.className='about-agreement';
    var settingLang=C.settingsStore.get().language||'system';
    var current=C.resolveLang(settingLang);
    var items=C.LANGS.map(function(l){return{value:l.code,label:l.name}});
    body.innerHTML='<div class="agreement-lang-row"><div class="agreement-lang-slot" data-lang-slot></div></div>';
    body.append(text);
    text.textContent=window.App&&window.App.getAgreement?window.App.getAgreement(current):T('userAgreement');
    text.dir=current==='ar-SA'?'rtl':'ltr';
    var langSel=C.createSelect({value:settingLang,items:items,width:'160px',onChange:function(value){
    var resolved=C.resolveLang(value);
    text.textContent=window.App.getAgreement(resolved);
    text.dir=resolved==='ar-SA'?'rtl':'ltr';
    }});
    body.querySelector('[data-lang-slot]').append(langSel.el);
    C.openModal({title:T('userAgreement'),body:body,confirmText:T('close'),cancelText:'',onConfirm:function(){C.closeAllSelects();return true}});
    }
    function openAbout(){
    var body=document.createElement('div');
    body.innerHTML='<div class="about-text">'+T('aboutShort')+'</div>'+
    '<div class="about-text">'+T('officialSite')+'https://fueyseek.github.io</div>'+
    '<div class="about-text">© 2020-2026 Fuey All Rights Reserved</div>';
    C.openModal({title:T('aboutUs'),body:body,confirmText:T('close'),cancelText:'',onConfirm:function(){return true}});
    }
    function checkUpdate(){C.checkUpdate(false)}
    el.querySelector('[data-agreement]').addEventListener('click',openAgreement);
    el.querySelector('[data-about]').addEventListener('click',openAbout);
    el.querySelector('[data-site]').addEventListener('click',function(){B.openUrl('https://fueyseek.github.io')});
    el.querySelector('[data-licenses]').addEventListener('click',function(){B.navigatePage('/font-licenses')});
    el.querySelector('[data-site-link]').addEventListener('click',function(e){e.preventDefault();B.openUrl('https://fueyseek.github.io')});
    el.querySelector('[data-update]').addEventListener('click',checkUpdate);
    container.append(el);
    return{destroy:function(){}};
    }
    
    function renderPlugins(container){
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+backBar('plugins')+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('builtinPlugins')+'</h3><div class="plugin-list" data-builtin></div></section>'+
    '<div class="list-head"><span class="setting-hint">'+T('pluginHint')+'</span><button class="btn btn--primary" type="button" data-import>'+T('add')+'</button></div>'+
    '<div class="list-body" data-list></div>'+
    '</div>';
    bindBack(el);
    var list=el.querySelector('[data-list]');
    var builtin=el.querySelector('[data-builtin]');
    var importBtn=el.querySelector('[data-import]');
    function renderBuiltin(){
    var manager=window.FueyPlugins;
    builtin.innerHTML=C.BUILTIN_PLUGINS.map(function(p){
    var on=manager&&manager.isEnabled(p.id);
    return'<div class="plugin-card"><div class="plugin-icon">'+I.plugin+'</div><div class="plugin-info"><div class="plugin-name">'+C.escapeHtml(T(p.nameKey))+'</div><div class="plugin-desc">'+C.escapeHtml(T(p.descKey))+'</div></div><button class="ghost-btn plugin-gear" type="button" data-plugin-settings="'+p.id+'" aria-label="settings" title="settings">'+I.settings+'</button><button class="switch'+(on?' is-on':'')+'" type="button" data-plugin="'+p.id+'"></button></div>';
    }).join('');
    }
    function openPluginSettings(id){
    var def=C.BUILTIN_PLUGINS.find(function(x){return x.id===id});
    if(id==='work-cards'&&window.FueyWorkCards&&window.FueyWorkCards.openSettings){window.FueyWorkCards.openSettings();return}
    var body=document.createElement('div');
    if(id==='camera-safe'){
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('cameraTitle')+'</span><div class="plugin-range-row"><input class="camera-range" type="range" min="0" max="80" step="2" value="'+(C.settingsStore.get().cameraOffset||24)+'" data-camera-offset><span data-camera-value>'+(C.settingsStore.get().cameraOffset||24)+' px</span></div><div class="setting-hint">'+T('cameraHint')+'</div></div>';
    }else if(id==='fullscreen'){
    body.innerHTML='<label class="plugin-setting-row"><input type="checkbox" data-fullscreen-hide '+(C.settingsStore.get().fullscreenHideToolbar?'checked':'')+'><span>'+T('pluginHideToolbar')+'</span></label>';
    }else if(id==='ai-work'){
    body.innerHTML='<label class="plugin-setting-row"><input type="checkbox" data-ai-label '+(C.settingsStore.get().aiWorkLabel!==false?'checked':'')+'><span>'+T('pluginShowLabel')+'</span></label>';
    }else if(id==='devtools'){
    body.innerHTML='<div class="setting-hint">'+T('pluginDevtoolsDesc')+'</div><ul class="devtools-feature-list"><li>'+T('devtoolsOutline')+'</li><li>'+T('devtoolsSearch')+'</li><li>'+T('devtoolsRefresh')+'</li><li>'+T('devtoolsEdit')+'</li><li>'+T('devtoolsEnv')+'</li></ul>';
    }else{
    body.innerHTML='<div class="setting-hint">'+T('pluginHint')+'</div>';
    }
    var range=body.querySelector('[data-camera-offset]');
    if(range){
    range.addEventListener('input',function(){
    var v=parseInt(range.value,10);
    body.querySelector('[data-camera-value]').textContent=v+' px';
    });
    }
    C.openModal({title:def?T(def.nameKey):T('settings'),body:body,confirmText:T('save'),onConfirm:function(){
    if(id==='camera-safe'){
    var v=parseInt(range.value,10);
    C.settingsStore.set({cameraOffset:v});
    document.documentElement.style.setProperty('--camera-offset',v+'px');
    }else if(id==='fullscreen'){
    var hide=body.querySelector('[data-fullscreen-hide]').checked;
    C.settingsStore.set({fullscreenHideToolbar:hide});
    document.documentElement.dataset.fullscreenHideToolbar=hide?'true':'false';
    }else if(id==='ai-work'){
    var label=body.querySelector('[data-ai-label]').checked;
    C.settingsStore.set({aiWorkLabel:label});
    if(window.FueyPlugins&&FueyPlugins.isEnabled('ai-work')){
    FueyPlugins.setEnabled('ai-work',false);
    FueyPlugins.setEnabled('ai-work',true);
    }
    }
    C.toast(T('saved'));
    return true;
    }});
    }
    builtin.addEventListener('click',function(e){
    var gear=e.target.closest('[data-plugin-settings]');
    if(gear){openPluginSettings(gear.dataset.pluginSettings);return}
    var btn=e.target.closest('[data-plugin]');
    if(!btn||!window.FueyPlugins)return;
    var id=btn.dataset.plugin;
    var next=!window.FueyPlugins.isEnabled(id);
    window.FueyPlugins.setEnabled(id,next);
    renderBuiltin();
    var def=C.BUILTIN_PLUGINS.find(function(x){return x.id===id});
    C.toast((next?T('pluginEnabled'):T('pluginDisabled'))+(def?T(def.nameKey):id));
    });
    renderBuiltin();
    function renderList(){
    var items=C.pluginsStore.get().items;
    if(!items.length){list.innerHTML='<div class="empty">'+T('noPlugins')+'</div>';list.style.borderTop='none';return}
    list.style.borderTop='';
    list.innerHTML=items.map(function(it){
    return'<div class="list-row" data-id="'+it.id+'"><div class="list-row-icon">'+I.plugin+'</div><div><div class="list-row-name">'+C.escapeHtml(it.name)+'</div><div class="list-row-meta">'+C.escapeHtml(it.version||'1.0')+' · '+C.formatDate(it.ts)+'</div></div><div class="list-row-actions"><button class="ghost-btn plugin-gear" type="button" data-ext-settings>'+I.settings+'</button><button class="switch'+(it.enabled?' is-on':'')+'" type="button" data-ext-toggle></button><button class="ghost-btn is-danger" type="button" data-delete>'+I.trash+'</button></div></div>';
    }).join('');
    }
    function startExternal(it){
    try{
    if(window.FueyPlugins&&window.FueyPlugins.resetLast)window.FueyPlugins.resetLast();
    new Function('App','Core','Browser',it.code)(window.App,window.Core,window.Browser);
    var registered=window.FueyPlugins&&window.FueyPlugins.lastRegistered?window.FueyPlugins.lastRegistered():'';
    return registered||it.pluginId||null;
    }catch(e){C.toast((e&&e.message)||T('pluginFail'),'error');return null}
    }
    function openExternalSettings(it){
    var body=document.createElement('div');
    var renderer=window.FueyPlugins&&window.FueyPlugins.getSettingsRenderer?window.FueyPlugins.getSettingsRenderer(it.pluginId):null;
    if(renderer){
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('pluginSettings')+'</span><div class="setting-hint">'+C.escapeHtml(it.name)+' · v'+C.escapeHtml(it.version||'1.0')+'</div></div><div data-ext-custom></div>';
    C.openModal({title:it.name,body:body,confirmText:T('close'),onConfirm:function(){return true}});
    renderer(body.querySelector('[data-ext-custom]'),{
    plugin:it,
    settings:Object.assign({},it.settings||{}),
    save:function(next){
    C.pluginsStore.set(function(s){return{items:s.items.map(function(x){return x.id===it.id?Object.assign({},x,{settings:Object.assign({},x.settings||{},next||{})}):x})}});
    renderList();C.toast(T('saved'));
    }
    });
    return;
    }
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('pluginSettings')+'</span><div class="setting-hint">'+C.escapeHtml(it.name)+' · v'+C.escapeHtml(it.version||'1.0')+'</div></div><div class="setting-hint">'+T('pluginHint')+'</div>';
    C.openModal({title:it.name,body:body,cancelText:'',confirmText:T('close'),onConfirm:function(){return true}});
    }
    importBtn.addEventListener('click',function(){
    var inp=document.createElement('input');
    inp.type='file';
    inp.accept='.zip';
    inp.style.position='fixed';
    inp.style.left='-9999px';
    inp.style.opacity='0';
    document.body.append(inp);
    inp.onchange=function(){
    setTimeout(function(){if(inp.parentNode)inp.remove()},1000);
    var file=inp.files&&inp.files[0];
    if(!file)return;
    var rawBuffer=null;
    file.arrayBuffer().then(function(buf){rawBuffer=buf;return C.parseZip(buf)}).then(function(files){
    var names=Object.keys(files).filter(function(n){return !/\/$/.test(n)});
    var idxName=names.filter(function(n){return /(^|\/)index\.js$/i.test(n)}).sort(function(a,b){return a.length-b.length})[0];
    if(!idxName){C.toast('index.js missing','error');return}
    var manifestName=names.filter(function(n){return /(^|\/)manifest\.json$/i.test(n)}).sort(function(a,b){return a.length-b.length})[0];
    var code=new TextDecoder().decode(files[idxName]);
    if(!String(code||'').trim()){C.toast('index.js is empty','error');return}
    var manifest={};
    try{manifest=manifestName?JSON.parse(new TextDecoder().decode(files[manifestName])):{}}catch(e){}
    var name=manifest.name||file.name.replace(/\.zip$/i,'');
    var rawBytes=new Uint8Array(rawBuffer),rawBin='';
    for(var bi=0;bi<rawBytes.length;bi+=0x8000)rawBin+=String.fromCharCode.apply(null,rawBytes.subarray(bi,bi+0x8000));
    var zipB64=btoa(rawBin);
    var newItem={id:C.uid(),pluginId:manifest.id||C.uid(),name:name,version:manifest.version||'1.0',code:code,zip:zipB64,settings:manifest.settings||{},enabled:false,ts:Date.now()};
    C.pluginsStore.set(function(s){return{items:s.items.concat([newItem])}});
    renderList();
    var registered=startExternal(newItem);
    if(registered){
    newItem.pluginId=registered;newItem.enabled=true;
    C.pluginsStore.set(function(s){return{items:s.items.map(function(x){return x.id===newItem.id?Object.assign({},x,{pluginId:registered,enabled:true}):x})}});
    if(window.FueyPlugins)window.FueyPlugins.setEnabled(registered,true);
    renderList();
    C.toast(T('pluginEnabled')+name);
    }else{
    C.toast(T('pluginImported'));
    }
    }).catch(function(err){C.toast((err&&err.message)||T('invalidZip'),'error')});
    };
    inp.click();
    });
    list.addEventListener('click',function(e){
    var row=e.target.closest('[data-id]');
    if(!row)return;
    var id=row.dataset.id;
    var item=C.pluginsStore.get().items.find(function(x){return x.id===id});
    if(!item)return;
    if(e.target.closest('[data-delete]')){
    C.confirmDialog(T('deleteConfirm'),function(){
    if(item.enabled&&window.FueyPlugins&&item.pluginId)window.FueyPlugins.setEnabled(item.pluginId,false);
    C.pluginsStore.set(function(s){return{items:s.items.filter(function(x){return x.id!==id})}});
    renderList();
    C.toast(T('deleted'));
    });
    return;
    }
    if(e.target.closest('[data-ext-settings]')){openExternalSettings(item);return}
    if(e.target.closest('[data-ext-toggle]')){
    var next=!item.enabled;
    if(next){
    var registered=startExternal(item);
    if(!registered)return;
    item.pluginId=registered;
    }
    if(window.FueyPlugins&&item.pluginId)window.FueyPlugins.setEnabled(item.pluginId,next);
    C.pluginsStore.set(function(s){return{items:s.items.map(function(x){return x.id===id?Object.assign({},x,{enabled:next,pluginId:item.pluginId}):x})}});
    renderList();
    C.toast((next?T('pluginEnabled'):T('pluginDisabled'))+item.name);
    }
    });
    var unsub=C.pluginsStore.subscribe(renderList);
    var unsubBuiltin=C.builtinPluginsStore.subscribe(renderBuiltin);
    renderList();
    container.append(el);
    return{destroy:function(){unsub();unsubBuiltin()}};
    }
    
    function renderSettings(container){
    var s=C.settingsStore.get();
    if(s.engine==='github'){C.settingsStore.set({engine:'google'});s=C.settingsStore.get()}
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+
    backBar('settings')+
    '<div class="settings-tabs" data-tabs>'+
    '<button class="settings-tab" type="button" data-tab="appearance">'+T('appearance')+'</button>'+
    '<button class="settings-tab" type="button" data-tab="search">'+T('searchSection')+'</button>'+
    '<button class="settings-tab" type="button" data-tab="ai">'+T('aiSection')+'</button>'+
    '<button class="settings-tab" type="button" data-tab="accessibility">'+T('accessibility')+'</button>'+
    '<button class="settings-tab" type="button" data-tab="user">'+T('user')+'</button>'+
    '<button class="settings-tab" type="button" data-tab="data">'+T('dataSection')+'</button>'+
    '</div>'+
    
    '<div class="settings-panel" data-panel="appearance" hidden>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('appearance')+'</h3>'+
    '<div class="theme-dots" data-theme-dots></div>'+
    '<div class="theme-preview"><div class="theme-preview-mask"><img class="theme-preview-logo" src="./images/logo.png" alt=""><div class="theme-preview-title">'+T('previewCode')+'</div><div class="theme-preview-bar"><span class="theme-preview-chip theme-preview-search">'+T('searchWeb')+'</span><span class="theme-preview-icon">'+I.search+'</span><span class="theme-preview-chip">'+T('ai')+'</span></div></div></div>'+
    '<div class="setting-row icon-color-setting" style="grid-template-columns:1fr"><div>'+
    '<div class="icon-color-head"><span class="setting-label">'+T('customIconColor')+'</span><div class="icon-color-head-right"><img class="icon-color-preview" src="./images/logo.png" alt=""><span class="setting-hint">'+T('iconUseDefault')+'</span><button class="switch" type="button" data-icon-default aria-label="'+T('iconUseDefault')+'"></button></div></div>'+
    '<div class="icon-color-detail" data-icon-detail><div class="color-balls icon-color-balls" data-icon-colors></div>'+
    '<div class="bg-axis-row"><span class="setting-hint">'+T('iconStrength')+'</span><input type="range" min="0" max="100" step="1" data-icon-strength><span class="setting-hint" data-icon-strength-val>60%</span></div></div>'+
    '</div></div>'+
    '<div class="setting-row" style="grid-template-columns:1fr"><div><div class="setting-label">'+T('homeTitle')+'</div><div class="home-titles" data-home-titles></div></div></div>'+
    '<div class="setting-row" style="grid-template-columns:1fr"><div><div class="setting-label">'+T('homeBackground')+'</div><div class="setting-hint">'+T('homeBackgroundHint')+'</div><div class="background-options" data-backgrounds></div></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('language')+'</span><div class="setting-control" data-sel="lang"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('font')+'</span><div class="setting-control" data-sel="font"></div></div>'+
    '<div class="custom-fonts" data-custom-fonts></div>'+
    '</section>'+
    '</div>'+
    
    '<div class="settings-panel" data-panel="search" hidden>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('searchSection')+'</h3><div class="settings-list">'+
    '<div class="setting-row"><span class="setting-label">'+T('engine')+'</span><div class="setting-control" data-sel="engine"></div></div>'+
    '<div class="setting-row" data-custom-row><span class="setting-label">'+T('customEngine')+'</span><div class="setting-control"><input class="input" data-custom-engine placeholder="'+T('engineHint')+'" autocomplete="off"></div></div>'+
    '</div></section>'+
    '<section class="settings-group github-panel" data-github-panel><h3 class="settings-group-title">'+T('github')+'</h3><div class="settings-list">'+
    '<div class="setting-row"><div><div class="setting-label">'+T('githubToken')+'</div><div class="setting-hint">'+T('githubTokenHint')+'</div></div><div class="setting-control"><input class="input" type="password" data-github-token autocomplete="off" placeholder="ghp_..."><button class="btn" type="button" data-github-save>'+T('save')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('githubRate')+'</div><div class="setting-hint" data-github-hint>'+T('githubAnon')+'</div></div><div class="setting-control"><div class="github-rate" data-github-rate><span class="rate-display" data-github-bin>—</span><button class="btn" type="button" data-github-check>'+T('githubCheck')+'</button></div></div></div>'+
    '</div></section>'+
    '</div>'+
    
    '<div class="settings-panel" data-panel="ai" hidden>'+
    '<div data-ai-embed></div>'+
    '</div>'+
    
    '<div class="settings-panel" data-panel="accessibility" hidden>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('accessibility')+'</h3><div class="settings-list">'+
    '<div class="setting-row"><span class="setting-label">'+T('buttonSize')+'</span><div class="setting-control" data-sel="btn-size"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('fontSize')+'</span><div class="setting-control" data-sel="font-size"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('uiSize')+'</span><div class="setting-control" data-sel="ui-size"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('colorBlind')+'</span><div class="setting-control" data-sel="cb"></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('preciseTabCreate')+'</div><div class="setting-hint">'+T('preciseTabCreateHint')+'</div></div><div class="setting-control"><button class="switch" type="button" data-precise-tab></button></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('leftHand')+'</span><div class="setting-control"><button class="switch" type="button" data-lefthand></button></div></div>'+
    '</div></section>'+
    '</div>'+
    
    '<div class="settings-panel" data-panel="user" hidden>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('user')+'</h3><div class="settings-list">'+
    '<div class="setting-row" style="grid-template-columns:1fr"><div><div class="setting-label">'+T('user')+'</div><div class="user-list" data-user-list></div></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('userName')+'</span><div class="setting-control"><input class="input" data-user-name maxlength="40" autocomplete="off"></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('securityLevel')+'</div><div class="setting-hint">'+T('securityHint')+'</div></div><div class="setting-control" data-sel="security"></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('requirePassword')+'</span><div class="setting-control"><button class="switch" type="button" data-user-password></button></div></div>'+
    '<div class="setting-row"><span class="setting-label">'+T('changePassword')+'</span><div class="setting-control"><button class="btn" type="button" data-change-password>'+T('changePassword')+'</button></div></div>'+
    '</div></section>'+
    '</div>'+
    '<div class="settings-panel" data-panel="data" hidden>'+
    '<section class="settings-group"><h3 class="settings-group-title">'+T('dataSection')+'</h3><div class="settings-list">'+
    '<div class="setting-row"><div><div class="setting-label">'+T('export')+'</div><div class="setting-hint">'+T('exportHint')+'</div></div><div class="setting-control"><button class="btn" type="button" data-export>'+T('export')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('import')+'</div><div class="setting-hint">'+T('importHint')+'</div></div><div class="setting-control"><button class="btn" type="button" data-import>'+T('import')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('plugins')+'</div><div class="setting-hint">'+T('pluginHint')+'</div></div><div class="setting-control"><button class="btn" type="button" data-plugins>'+T('plugins')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('clearBrowsing')+'</div><div class="setting-hint">'+T('clearBrowsingHint')+'</div></div><div class="setting-control"><button class="btn" type="button" data-clear-browsing>'+T('clearAction')+'</button></div></div>'+
    '<div class="setting-row"><div><div class="setting-label">'+T('clearAll')+'</div><div class="setting-hint">'+T('clearAllHint')+'</div></div><div class="setting-control"><button class="btn btn--danger" type="button" data-reset>'+T('delete')+'</button></div></div>'+
    '</div></section>'+
    '</div>'+
    '</div>';
    bindBack(el);
    
    var tabs=el.querySelector('[data-tabs]');
    var panels=el.querySelectorAll('[data-panel]');
    var aiView=null;
    function setTab(name){
    if(name==='ai'&&!aiView){aiView=renderAiSettings(el.querySelector('[data-ai-embed]'),{embedded:true})}
    tabs.querySelectorAll('[data-tab]').forEach(function(b){b.classList.toggle('is-active',b.dataset.tab===name)});
    panels.forEach(function(p){p.hidden=p.dataset.panel!==name});
    }
    tabs.addEventListener('click',function(e){var b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab)});
    var initialTab=C.settingsStore.get().settingsTab||'appearance';
    setTab(initialTab);
    if(initialTab!=='appearance')C.settingsStore.set({settingsTab:'appearance'});
    
    var dots=el.querySelector('[data-theme-dots]');
    function renderDots(){
    var cur=C.settingsStore.get();
    var custom=C.customThemesStore.get().items;
    var sysDark=!!(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
    var html=C.THEMES.map(function(t){
    var bg=t.bg,ac=t.ac;
    if(t.id==='system'){bg=sysDark?'#1e2023':'#ffffff';ac=sysDark?'#4c8dff':'#1a73e8'}
    return'<button class="theme-dot'+(cur.theme===t.id?' is-active':'')+'" type="button" data-theme-opt="'+t.id+'" title="'+t.label+'" style="--dot-bg:'+bg+';--dot-ac:'+ac+'"></button>';
    }).join('');
    html+=custom.map(function(t){
    var bgStyle='--dot-bg:'+(t.bg||'#fff')+';--dot-ac:'+(t.accent||'#888')+(t.image?';--dot-img:url('+t.image+')':'');
    return'<div class="theme-dot-wrap"><button class="theme-dot theme-dot-custom'+(t.image?' has-image':'')+(cur.theme==='custom:'+t.id?' is-active':'')+'" type="button" data-theme-custom="'+t.id+'" title="'+C.escapeHtml(t.name)+'" style="'+bgStyle+'"></button><button class="theme-dot-del" type="button" data-theme-del="'+t.id+'" title="'+T('delete')+'" aria-label="'+T('delete')+'">'+C.ICONS.x+'</button></div>';
    }).join('');
    html+='<button class="theme-add" type="button" data-theme-add title="'+T('customTheme')+'">'+I.plus+'</button>';
    dots.innerHTML=html;
    }
    renderDots();
    var schemeMq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
    var onScheme=function(){if(C.settingsStore.get().theme==='system')renderDots()};
    if(schemeMq){if(schemeMq.addEventListener)schemeMq.addEventListener('change',onScheme);else if(schemeMq.addListener)schemeMq.addListener(onScheme)}
    var iconColorBox=el.querySelector('[data-icon-colors]');
    var iconDetail=el.querySelector('[data-icon-detail]');
    var iconDefaultBtn=el.querySelector('[data-icon-default]');
    var iconStrength=el.querySelector('[data-icon-strength]');
    var iconStrengthVal=el.querySelector('[data-icon-strength-val]');
    iconColorBox.innerHTML=C.GROUP_COLORS.map(function(c){
    return'<button class="icon-color-dot" type="button" data-icon-color="'+c.value+'" style="--dot-color:'+c.value+'" title="'+C.escapeHtml(c.name||c.value)+'" aria-label="'+C.escapeHtml(c.value)+'"></button>';
    }).join('')+'<label class="icon-color-dot icon-color-add" title="'+T('moreColors')+'"><input type="color" data-icon-custom value="#ff9ec4" aria-label="'+T('moreColors')+'"><span>'+C.ICONS.plus+'</span></label>';
    function renderIconColor(){
    var st=C.settingsStore.get();
    var current=String(st.iconColor||'#ff9ec4').toLowerCase();
    var custom=st.iconUseDefault===false;
    iconColorBox.querySelectorAll('[data-icon-color]').forEach(function(b){
    b.classList.toggle('is-active',custom&&String(b.dataset.iconColor).toLowerCase()===current);
    });
    var add=iconColorBox.querySelector('.icon-color-add');
    var native=iconColorBox.querySelector('[data-icon-custom]');
    var inPalette=C.GROUP_COLORS.some(function(c){return String(c.value).toLowerCase()===current});
    add.style.setProperty('--dot-color',current);
    add.classList.toggle('is-active',custom&&!inPalette);
    native.value=current;
    iconDetail.hidden=!custom;
    iconDefaultBtn.classList.toggle('is-on',!custom);
    iconStrength.value=st.iconGlowStrength==null?60:st.iconGlowStrength;
    iconStrengthVal.textContent=iconStrength.value+'%';
    }
    renderIconColor();
    iconDefaultBtn.addEventListener('click',function(){
    C.settingsStore.set({iconUseDefault:C.settingsStore.get().iconUseDefault===false});
    });
    iconColorBox.addEventListener('click',function(e){
    var b=e.target.closest('[data-icon-color]');
    if(!b)return;
    C.settingsStore.set({iconColor:b.dataset.iconColor,iconUseDefault:false});
    });
    iconColorBox.addEventListener('input',function(e){
    if(!e.target.matches('[data-icon-custom]'))return;
    C.settingsStore.set({iconColor:e.target.value,iconUseDefault:false});
    });
    iconStrength.addEventListener('input',function(){
    C.settingsStore.set({iconGlowStrength:parseInt(iconStrength.value,10)||0});
    iconStrengthVal.textContent=iconStrength.value+'%';
    });
    var unsubIcon=C.settingsStore.subscribe(renderIconColor);
    var titleBox=el.querySelector('[data-home-titles]');
    function renderHomeTitles(){
    var s=C.settingsStore.get();
    var presets=['Fuey Mini Browser','Florist'];
    var html=presets.map(function(name){
    return'<button class="home-title-option'+(s.homeTitle===name?' is-active':'')+'" type="button" data-home-title="'+C.escapeHtml(name)+'">'+C.escapeHtml(name)+'</button>';
    }).join('');
    if(s.customHomeTitle){
    html+='<span class="home-title-custom'+(s.homeTitle===s.customHomeTitle?' is-active':'')+'"><button type="button" data-home-title="'+C.escapeHtml(s.customHomeTitle)+'">'+C.escapeHtml(s.customHomeTitle)+'</button><button type="button" data-title-delete title="'+T('delete')+'" aria-label="'+T('delete')+'">'+C.ICONS.x+'</button></span>';
    }else{
    html+='<button class="home-title-add" type="button" data-title-add title="'+T('customTitle')+'" aria-label="'+T('customTitle')+'">'+I.plus+'</button>';
    }
    titleBox.innerHTML=html;
    }
    function openCustomTitle(){
    var body=document.createElement('div');
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('homeTitle')+'</span><input class="input" data-title-input maxlength="32" placeholder="Florist" autocomplete="off"></div>';
    C.openModal({title:T('customTitle'),body:body,confirmText:T('save'),onConfirm:function(){
    var name=body.querySelector('[data-title-input]').value.trim();
    if(!name){C.toast(T('nameRequired'),'error');return false}
    C.settingsStore.set({customHomeTitle:name,homeTitle:name});
    renderHomeTitles();
    return true;
    }});
    }
    titleBox.addEventListener('click',function(e){
    var add=e.target.closest('[data-title-add]');
    if(add){openCustomTitle();return}
    var del=e.target.closest('[data-title-delete]');
    if(del){
    C.confirmDialog(T('deleteConfirm'),function(){
    var s=C.settingsStore.get();
    C.settingsStore.set({customHomeTitle:'',homeTitle:s.homeTitle===s.customHomeTitle?'Fuey Mini Browser':s.homeTitle});
    renderHomeTitles();
    C.toast(T('deleted'));
    });
    return;
    }
    var btn=e.target.closest('[data-home-title]');
    if(btn){C.settingsStore.set({homeTitle:btn.dataset.homeTitle});renderHomeTitles()}
    });
    renderHomeTitles();
    var bgOptions=el.querySelector('[data-backgrounds]');
    function renderBackgrounds(){
    var s=C.settingsStore.get();
    var current=s.homeBackground||'none';
    var custom=s.homeBackgroundCustom||'';
    var customs=s.customBackgrounds||[];
    var customHtml=customs.map(function(item){
    var active=current==='custom:'+item.id;
    return'<div class="background-custom'+(active?' is-active':'')+'" data-custom-id="'+item.id+'"><button class="background-option has-image" type="button" data-bg-select="'+item.id+'" style="background-image:url('+item.data+')"><span>'+C.escapeHtml(item.name||T('bgCustom'))+'</span></button><button class="bg-mini is-danger" type="button" data-bg-delete="'+item.id+'" title="'+T('delete')+'" aria-label="'+T('delete')+'">'+C.ICONS.x+'</button></div>';
    }).join('');
    bgOptions.innerHTML=C.HOME_BACKGROUNDS.map(function(bg){
    var style=bg.file?'background-image:url('+new URL('./images/user_background/'+bg.file,location.href).href+')':'';
    return'<button class="background-option'+(current===bg.id?' is-active':'')+'" type="button" data-home-bg="'+bg.id+'" style="'+style+'"><span>'+C.escapeHtml(T(bg.nameKey))+'</span></button>';
    }).join('')+customHtml+'<button class="background-option background-upload" type="button" data-bg-upload><span>+</span></button>';
    }
    function nextBgName(){
    var base=T('customBgName');
    var names=(C.settingsStore.get().customBackgrounds||[]).map(function(x){return x.name||''});
    var n=1;
    while(names.indexOf(base+' '+n)>=0)n++;
    return base+' '+n;
    }
    function openBackgroundUpload(replaceId){
    var body=document.createElement('div');
    var existing=(C.settingsStore.get().customBackgrounds||[]).find(function(x){return x.id===replaceId});
    var defaultName=nextBgName();
    var pos=existing&&existing.pos?existing.pos:(C.settingsStore.get().homeBackgroundPos||'50% 50%');
    var px=parseFloat(pos.split(' ')[0])||50,py=parseFloat(pos.split(' ')[1])||50;
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('name')+'</span><input class="input" data-bg-name maxlength="40" value="'+C.escapeHtml(existing?existing.name:'')+'" placeholder="'+C.escapeHtml(defaultName)+'" autocomplete="off"></div>'+
    '<div class="modal-field"><label class="file-upload">'+C.ICONS.upload+'<span>'+T('chooseImage')+'</span><input type="file" accept="image/*" data-bg-file hidden></label><div class="setting-hint">'+T('bgUploadHint')+' · '+T('dragImageHint')+'</div></div>'+
    '<div class="bg-upload-preview" data-bg-preview><div class="bg-upload-empty">'+T('chooseImage')+'</div><div class="bg-preview-actions" data-bg-actions hidden><button type="button" data-bg-replace data-tip="'+T('replaceImage')+'" aria-label="'+T('replaceImage')+'">'+C.ICONS.refresh+'</button><button class="is-danger" type="button" data-bg-clear data-tip="'+T('delete')+'" aria-label="'+T('delete')+'">'+C.ICONS.trash+'</button></div></div>'+
    '<div class="bg-axis-row"><span class="setting-hint">'+T('positionX')+'</span><input type="range" min="0" max="100" step="1" value="'+px.toFixed(0)+'" data-bg-x><span class="setting-hint" data-bg-x-val>'+px.toFixed(0)+'%</span></div>'+
    '<div class="bg-axis-row"><span class="setting-hint">'+T('positionY')+'</span><input type="range" min="0" max="100" step="1" value="'+py.toFixed(0)+'" data-bg-y><span class="setting-hint" data-bg-y-val>'+py.toFixed(0)+'%</span></div>'+
    '<div class="bg-zoom-row"><span class="setting-hint">'+T('zoom')+'</span><input type="range" min="50" max="250" step="5" value="'+(existing&&existing.zoom?existing.zoom:100)+'" data-bg-zoom><span class="setting-hint" data-bg-zoom-val>'+((existing&&existing.zoom)||100)+'%</span></div>';
    var input=body.querySelector('[data-bg-file]');
    var preview=body.querySelector('[data-bg-preview]');
    var actions=body.querySelector('[data-bg-actions]');
    var zoomInput=body.querySelector('[data-bg-zoom]');
    var zoomVal=body.querySelector('[data-bg-zoom-val]');
    var xInput=body.querySelector('[data-bg-x]');
    var yInput=body.querySelector('[data-bg-y]');
    var xVal=body.querySelector('[data-bg-x-val]');
    var yVal=body.querySelector('[data-bg-y-val]');
    function syncAxis(){xInput.value=px.toFixed(0);yInput.value=py.toFixed(0);xVal.textContent=px.toFixed(0)+'%';yVal.textContent=py.toFixed(0)+'%'}
    var nameInput=body.querySelector('[data-bg-name]');
    var data=existing?existing.data:'';
    var orient=existing&&existing.orient?existing.orient:'';
    function currentZoom(){return parseInt(zoomInput.value,10)||100}
    function applyPreview(){
    preview.style.backgroundImage=data?'url('+data+')':'';
    preview.classList.toggle('has-image',!!data);
    actions.hidden=!data;
    if(!data){preview.style.backgroundPosition='';return}
    var z=currentZoom();
    preview.style.backgroundSize=z===100?'cover':(orient==='portrait'?'auto '+z+'%':z+'% auto');
    preview.style.backgroundPosition=px+'% '+py+'%';
    syncAxis();
    }
    function readOrient(url){
    var img=new Image();
    img.onload=function(){orient=img.naturalWidth>=img.naturalHeight?'landscape':'portrait';applyPreview()};
    img.src=url;
    }
    if(data){if(!orient)readOrient(data);applyPreview()}
    var drag=null;
    preview.addEventListener('pointerdown',function(e){
    if(!data||e.target.closest('.bg-preview-actions'))return;
    drag={x:e.clientX,y:e.clientY,px:px,py:py};
    preview.classList.add('is-dragging');
    try{preview.setPointerCapture(e.pointerId)}catch(err){}
    });
    preview.addEventListener('pointermove',function(e){
    if(!drag)return;
    var z=currentZoom();
    var span=orient==='portrait'?preview.clientHeight:preview.clientWidth;
    var over=z>100?Math.max(1,span*(z-100)/100):Math.max(1,span*.5);
    px=Math.max(0,Math.min(100,drag.px+(e.clientX-drag.x)/over*100));
    py=Math.max(0,Math.min(100,drag.py+(e.clientY-drag.y)/over*100));
    applyPreview();
    });
    function endDrag(){drag=null;preview.classList.remove('is-dragging')}
    preview.addEventListener('pointerup',endDrag);
    preview.addEventListener('pointercancel',endDrag);
    zoomInput.addEventListener('input',function(){zoomVal.textContent=currentZoom()+'%';applyPreview()});
    xInput.addEventListener('input',function(){px=parseFloat(xInput.value)||0;xVal.textContent=xInput.value+'%';applyPreview()});
    yInput.addEventListener('input',function(){py=parseFloat(yInput.value)||0;yVal.textContent=yInput.value+'%';applyPreview()});
    actions.addEventListener('click',function(e){
    if(e.target.closest('[data-bg-replace]')){input.click();return}
    if(e.target.closest('[data-bg-clear]')){data='';orient='';applyPreview()}
    });
    input.addEventListener('change',function(){
    var file=input.files&&input.files[0];
    if(!file)return;
    C.compressImage(file,1920,.85).then(function(url){data=url;readOrient(url);applyPreview()}).catch(function(err){
    var msg=T('imageReadFail');
    if(err&&err.message==='not-image')msg=T('imageNotSupported');
    C.toast(msg,'error');
    });
    });
    C.openModal({title:T('customBgName'),body:body,confirmText:T('save'),onConfirm:function(){
    var typed=nameInput.value.trim();
    var name=typed||defaultName;
    var list=(C.settingsStore.get().customBackgrounds||[]).slice();
    var dup=list.some(function(x){return x.id!==replaceId&&String(x.name||'').toLowerCase()===name.toLowerCase()});
    if(dup&&typed){C.toast(T('nameExists'),'error');return false}
    if(dup&&!typed){
    var base=T('customBgName'),n=1;
    while(list.some(function(x){return String(x.name||'').toLowerCase()===(base+' '+n).toLowerCase()}))n++;
    name=base+' '+n;
    }
    if(!data){C.toast(T('imageReadFail'),'error');return false}
    var id=replaceId||C.uid();
    var item={id:id,name:name,data:data,pos:px.toFixed(0)+'% '+py.toFixed(0)+'%',zoom:currentZoom(),orient:orient};
    var idx=list.findIndex(function(x){return x.id===id});
    if(idx>=0)list[idx]=item;else list.push(item);
    C.settingsStore.set({customBackgrounds:list,homeBackground:'custom:'+id,homeBackgroundCustom:data,homeBackgroundPos:item.pos});
    renderBackgrounds();
    C.toast(T('saved'));
    return true;
    }});
    }
    renderBackgrounds();
    bgOptions.addEventListener('click',function(e){
    var del=e.target.closest('[data-bg-delete]');
    if(del){
    var delId=del.dataset.bgDelete;
    C.confirmDialog(T('deleteBackgroundConfirm'),function(){
    var s=C.settingsStore.get();
    var list=(s.customBackgrounds||[]).filter(function(x){return x.id!==delId});
    var next=s.homeBackground==='custom:'+delId?'none':s.homeBackground;
    C.settingsStore.set({customBackgrounds:list,homeBackground:next,homeBackgroundCustom:next==='custom'?s.homeBackgroundCustom:''});
    renderBackgrounds();
    C.toast(T('deleted'));
    });
    return;
    }
    if(e.target.closest('[data-bg-upload]')){openBackgroundUpload();return}
    var select=e.target.closest('[data-bg-select]');
    if(select){C.settingsStore.set({homeBackground:'custom:'+select.dataset.bgSelect});renderBackgrounds();return}
    var btn=e.target.closest('[data-home-bg]');
    if(!btn)return;
    C.settingsStore.set({homeBackground:btn.dataset.homeBg});
    renderBackgrounds();
    });
    var lpTimer=null,lpFired=false;
    bgOptions.addEventListener('pointerdown',function(e){
    var wrap=e.target.closest('.background-custom');
    if(!wrap||e.target.closest('.bg-mini'))return;
    clearTimeout(lpTimer);
    lpFired=false;
    lpTimer=setTimeout(function(){
    document.querySelectorAll('.background-custom.is-revealed').forEach(function(n){n.classList.remove('is-revealed')});
    wrap.classList.add('is-revealed');
    lpFired=true;
    },480);
    });
    function endLongPress(){clearTimeout(lpTimer)}
    bgOptions.addEventListener('pointerup',endLongPress);
    bgOptions.addEventListener('pointercancel',endLongPress);
    bgOptions.addEventListener('pointerleave',endLongPress);
    bgOptions.addEventListener('click',function(e){
    if(lpFired){lpFired=false;e.stopPropagation();e.preventDefault()}
    },true);
    var unsubBg=C.settingsStore.subscribe(renderBackgrounds);
    
    dots.addEventListener('click',function(e){
    var opt=e.target.closest('[data-theme-opt]');
    if(opt){C.settingsStore.set({theme:opt.dataset.themeOpt});renderDots();return}
    var cust=e.target.closest('[data-theme-custom]');
    if(cust){C.settingsStore.set({theme:'custom:'+cust.dataset.themeCustom});renderDots();return}
    var add=e.target.closest('[data-theme-add]');
    if(add){openCustomThemeDialog();return}
    var del=e.target.closest('[data-theme-del]');
    if(del){
    e.stopPropagation();
    var id=del.dataset.themeDel;
    C.confirmDialog(T('deleteConfirm'),function(){
    C.customThemesStore.set(function(st){return{items:st.items.filter(function(x){return x.id!==id})}});
    if(C.settingsStore.get().theme==='custom:'+id)C.settingsStore.set({theme:'system'});
    renderDots();
    C.toast(T('deleted'));
    });
    return;
    }
    });
    
    var langSel=C.createSelect({value:s.language,items:C.LANGS.map(function(l){return{value:l.code,label:l.name}}),onChange:function(v){C.settingsStore.set({language:v});setTimeout(function(){location.reload()},120)}});
    el.querySelector('[data-sel="lang"]').append(langSel.el);
    
    var customFontBox=el.querySelector('[data-custom-fonts]');
    function fontItems(){
    return C.allFonts().map(function(f){return{value:f.id,label:f.name,fontFamily:f.stack,action:!!f.custom,actionLabel:T('delete')}}).concat([{value:'__add_font__',label:'+ '+T('font')+' · '+T('add')}]);
    }
    function openFontUpload(){
    var body=document.createElement('div');
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('font')+'</span><label class="file-upload">'+C.ICONS.upload+'<span>'+T('chooseFont')+'</span><input type="file" accept=".woff2,.woff,.ttf,.otf,font/woff2,font/woff,font/ttf,font/otf" data-font-file hidden></label><div class="setting-hint">WOFF2 / WOFF / TTF / OTF</div></div><div class="font-upload-preview" data-font-preview>'+T('font')+' · Aa 汉字</div>';
    var input=body.querySelector('[data-font-file]');
    var preview=body.querySelector('[data-font-preview]');
    var loaded=null;
    input.addEventListener('change',function(){
    var file=input.files&&input.files[0];
    if(!file)return;
    var reader=new FileReader();
    reader.onload=function(){
    var dataUrl=reader.result;
    var fallback=file.name.replace(/\.[^.]+$/,'');
    var namePromise=file.arrayBuffer?file.arrayBuffer().then(function(buf){return C.fontNameFromBuffer(buf)}).catch(function(){return''}):Promise.resolve('');
    namePromise.then(function(parsed){
    loaded={name:parsed||fallback,data:dataUrl};
    preview.textContent=loaded.name+' · Aa 汉字';
    preview.style.fontFamily="'FueyPreview',sans-serif";
    var st=document.createElement('style');st.textContent="@font-face{font-family:'FueyPreview';src:url("+dataUrl+")}";document.head.append(st);
    });
    };
    reader.readAsDataURL(file);
    });
    C.openModal({title:T('font'),body:body,confirmText:T('add'),onConfirm:function(){
    if(!loaded){C.toast(T('chooseFont'),'error');return false}
    var id=C.uid();
    var font={id:id,name:loaded.name||('Font '+((C.customFontsStore.get().items||[]).length+1)),family:'FueyCustom'+id,data:loaded.data,ts:Date.now()};
    C.customFontsStore.set(function(st){return{items:(st.items||[]).concat([font])}});
    C.installCustomFonts();
    C.settingsStore.set({fontFamily:id});
    refreshFonts();
    C.toast(T('saved'));
    return true;
    }});
    }
    function refreshFonts(){
    var current=C.settingsStore.get().fontFamily||'system';
    fontSel.setItems(fontItems());
    fontSel.setValue(current);
    if(customFontBox)customFontBox.innerHTML='';
    }
    var fontSel=C.createSelect({value:s.fontFamily,items:fontItems(),width:'300px',onChange:function(v){if(v==='__add_font__'){openFontUpload();fontSel.setValue(C.settingsStore.get().fontFamily||'system');return}C.settingsStore.set({fontFamily:v})},onAction:function(v){
    var f=(C.customFontsStore.get().items||[]).find(function(x){return x.id===v});
    if(!f)return;
    C.closeAllSelects();
    C.confirmDialog(T('deleteConfirm'),function(){
    C.customFontsStore.set(function(st){return{items:(st.items||[]).filter(function(x){return x.id!==v})}});
    if(C.settingsStore.get().fontFamily===v)C.settingsStore.set({fontFamily:'system'});
    C.installCustomFonts();refreshFonts();C.toast(T('deleted'));
    });
    }});
    el.querySelector('[data-sel="font"]').append(fontSel.el);
    refreshFonts();
    
    var engineItems=Object.keys(C.ENGINES).map(function(k){return{value:k,label:C.ENGINES[k].label}}).concat([{value:'custom',label:T('customEngine')}]);
    var engineSel=C.createSelect({value:s.engine,items:engineItems,onChange:function(v){C.settingsStore.set({engine:v});syncEnginePanels()}});
    el.querySelector('[data-sel="engine"]').append(engineSel.el);
    
    var customEngineInput=el.querySelector('[data-custom-engine]');
    customEngineInput.value=(s.customEngine&&s.customEngine.url)||'';
    customEngineInput.addEventListener('change',function(){C.settingsStore.set({customEngine:{label:'Custom',url:customEngineInput.value.trim()}})});
    
    var customRow=el.querySelector('[data-custom-row]');
    var githubPanel=el.querySelector('[data-github-panel]');
    var tokenInput=el.querySelector('[data-github-token]');
    var binEl=el.querySelector('[data-github-bin]');
    var rateBox=el.querySelector('[data-github-rate]');
    var rateHint=el.querySelector('[data-github-hint]');
    var rateBusy=false;
    tokenInput.value=s.githubToken||'';
    function checkGithubRate(){
    if(rateBusy)return;
    rateBusy=true;
    var token=tokenInput.value.trim();
    rateBox.classList.remove('is-error');
    binEl.textContent=T('githubChecking');
    fetchGithubRate(token,function(err,data){
    rateBusy=false;
    if(err){
    rateBox.classList.add('is-error');
    binEl.textContent=err.message==='auth'?T('githubInvalid'):T('githubFail');
    return;
    }
    binEl.textContent=T('githubRemaining',{remaining:data.remaining,limit:data.limit})+' · '+T('githubCoreRemaining',{remaining:data.coreRemaining,limit:data.coreLimit});
    rateHint.textContent=T('githubReset',{time:C.formatReset(data.reset)})+(token?'':' · '+T('githubAnon'));
    });
    }
    function syncEnginePanels(){
    var e=engineSel.getValue();
    customRow.hidden=e!=='custom';
    githubPanel.hidden=false;
    }
    syncEnginePanels();
    checkGithubRate();
    el.querySelector('[data-github-save]').addEventListener('click',function(){C.settingsStore.set({githubToken:tokenInput.value.trim()});C.toast(T('saved'));checkGithubRate()});
    el.querySelector('[data-github-check]').addEventListener('click',checkGithubRate);
    
    var sizeItems=[{value:'0.85',label:T('small')},{value:'1',label:T('medium')},{value:'1.15',label:T('large')},{value:'1.3',label:T('xlarge')}];
    var btnSizeSel=C.createSelect({value:String(s.buttonScale),items:sizeItems,onChange:function(v){C.settingsStore.set({buttonScale:parseFloat(v)})}});
    el.querySelector('[data-sel="btn-size"]').append(btnSizeSel.el);
    var fontSizeSel=C.createSelect({value:String(s.fontScale),items:sizeItems,onChange:function(v){C.settingsStore.set({fontScale:parseFloat(v)})}});
    el.querySelector('[data-sel="font-size"]').append(fontSizeSel.el);
    var uiSizeSel=C.createSelect({value:String(s.uiScale||1),items:[{value:'0.8',label:'80%'},{value:'0.9',label:'90%'},{value:'1',label:'100%'},{value:'1.1',label:'110%'},{value:'1.2',label:'120%'}],onChange:function(v){C.settingsStore.set({uiScale:parseFloat(v)});if(C.applyUIScale)C.applyUIScale()}});
    el.querySelector('[data-sel="ui-size"]').append(uiSizeSel.el);
    
    var cbSel=C.createSelect({value:s.colorBlind,items:[{value:'none',label:T('none')},{value:'red',label:T('colorBlind')+' R'},{value:'green',label:T('colorBlind')+' G'},{value:'blue',label:T('colorBlind')+' B'},{value:'gray',label:T('colorBlind')+' Gray'}],onChange:function(v){C.settingsStore.set({colorBlind:v})}});
    el.querySelector('[data-sel="cb"]').append(cbSel.el);
    
    var preciseBtn=el.querySelector('[data-precise-tab]');
    function syncPrecise(){preciseBtn.classList.toggle('is-on',!!C.settingsStore.get().preciseTabCreate)}
    preciseBtn.addEventListener('click',function(){C.settingsStore.set(function(st){return{preciseTabCreate:!st.preciseTabCreate}})});
    syncPrecise();
    var unsubPrecise=C.settingsStore.subscribe(syncPrecise);
    var lhBtn=el.querySelector('[data-lefthand]');
    function syncLh(){lhBtn.classList.toggle('is-on',!!C.settingsStore.get().leftHanded)}
    lhBtn.addEventListener('click',function(){C.settingsStore.set(function(st){return{leftHanded:!st.leftHanded}})});
    syncLh();
    var unsubLh=C.settingsStore.subscribe(syncLh);
    var userNameInput=el.querySelector('[data-user-name]');
    var userPasswordBtn=el.querySelector('[data-user-password]');
    var securitySel=C.createSelect({value:'high',items:[{value:'high',label:T('securityHigh')},{value:'low',label:T('securityLow')}],onChange:function(v){
    var u=C.getActiveUser();
    if(!u)return;
    var current=u.securityLevel||'high';
    if(v===current)return;
    var apply=function(){C.updateActiveUser({securityLevel:v});securitySel.setValue(v);C.toast(T('saved'))};
    if(u.requirePassword&&u.passwordHash){securitySel.setValue(current);C.askPassword(apply)}
    else apply();
    }});
    el.querySelector('[data-sel="security"]').append(securitySel.el);
    var userListBox=el.querySelector('[data-user-list]');
    function activeIndex(){var s=C.userStore.get();return (s.items||[]).findIndex(function(x){return x.id===s.activeId})}
    function userPlaceholder(i){return T('userConfig')+' '+(i+1)}
    function renderUserList(){
    var s=C.userStore.get();
    userListBox.innerHTML=(s.items||[]).map(function(u,i){
    var label=u.name||userPlaceholder(i);
    return'<span class="user-card-wrap"><button class="user-card'+(u.id===s.activeId?' is-active':'')+'" type="button" data-user-id="'+u.id+'"><span>'+C.escapeHtml(label)+'</span></button>'+(i>0?'<button class="user-del" type="button" data-user-del="'+u.id+'" title="'+T('delete')+'" aria-label="'+T('delete')+'">'+C.ICONS.x+'</button>':'')+'</span>';
    }).join('')+'<button class="user-add" type="button" data-user-add title="'+T('user')+'" aria-label="'+T('user')+'">'+I.plus+'</button>';
    }
    function syncUserFields(){
    var u=C.getActiveUser();
    var i=activeIndex();
    userNameInput.value=u&&u.name?u.name:'';
    userNameInput.placeholder=userPlaceholder(i<0?0:i);
    userPasswordBtn.classList.toggle('is-on',!!(u&&u.requirePassword));
    securitySel.setValue(u&&u.securityLevel?u.securityLevel:'high');
    }
    function syncUserPassword(){syncUserFields()}
    userNameInput.addEventListener('input',function(){
    var u=C.getActiveUser();
    if(!u)return;
    var name=userNameInput.value.trim();
    var dup=(C.userStore.get().items||[]).some(function(x){return x.id!==u.id&&x.name&&String(x.name).toLowerCase()===name.toLowerCase()});
    if(dup||name===u.name)return;
    C.updateActiveUser({name:name});
    renderUserList();
    });
    userNameInput.addEventListener('change',function(){
    var u=C.getActiveUser();
    if(!u)return;
    var name=userNameInput.value.trim();
    var dup=(C.userStore.get().items||[]).some(function(x){return x.id!==u.id&&x.name&&String(x.name).toLowerCase()===name.toLowerCase()});
    if(dup){C.toast(T('nameExists'),'error');userNameInput.value=u.name||'';return}
    C.updateActiveUser({name:name});
    renderUserList();
    });
    function openPasswordSetup(done){
    var body=document.createElement('div');
    body.innerHTML='<div class="setting-hint">'+T('setPasswordHint')+'</div><div class="modal-field"><span class="modal-field-label">'+T('changePassword')+'</span><input class="input" type="password" data-pw1 autocomplete="new-password"></div><div class="modal-field"><span class="modal-field-label">'+T('confirm')+'</span><input class="input" type="password" data-pw2 autocomplete="new-password"></div>';
    var modal=C.openModal({title:T('changePassword'),body:body,confirmText:T('confirm'),onConfirm:function(){
    var a=body.querySelector('[data-pw1]').value,b=body.querySelector('[data-pw2]').value;
    if(a.length<4){C.toast(T('passwordTooShort'),'error');return false}
    if(a!==b){C.toast(T('passwordMismatch'),'error');return false}
    C.hashText(a).then(function(hash){modal.close();done(hash)});
    return false;
    }});
    }
    userPasswordBtn.addEventListener('click',function(){
    var u=C.getActiveUser();
    if(!u)return;
    if(u.requirePassword){
    if(u.passwordHash)C.askPassword(function(){C.updateActiveUser({requirePassword:false});syncUserPassword();C.toast(T('saved'))});
    else{C.updateActiveUser({requirePassword:false});syncUserPassword()}
    return;
    }
    if(u.passwordHash){C.updateActiveUser({requirePassword:true});syncUserPassword();return}
    openPasswordSetup(function(hash){C.updateActiveUser({requirePassword:true,passwordHash:hash});syncUserPassword();C.toast(T('passwordSet'))});
    });
    el.querySelector('[data-change-password]').addEventListener('click',function(){
    var u=C.getActiveUser();
    if(!u)return;
    var start=function(){openPasswordSetup(function(hash){C.updateActiveUser({passwordHash:hash,requirePassword:true});syncUserPassword();C.toast(T('passwordSet'))})};
    if(u.passwordHash)C.askPassword(start);else start();
    });
    userListBox.addEventListener('click',function(e){
    var del=e.target.closest('[data-user-del]');
    if(del){
    e.stopPropagation();
    var s=C.userStore.get();
    var targetUser=(s.items||[]).find(function(x){return x.id===del.dataset.userDel});
    if(!targetUser)return;
    var doDelete=function(){
    var state=C.userStore.get();
    var items=(state.items||[]).filter(function(x){return x.id!==targetUser.id});
    var activeDeleted=state.activeId===targetUser.id;
    var activeId=activeDeleted?(items[0]?items[0].id:''):state.activeId;
    C.userStore.set({items:items,activeId:activeId});
    if(activeDeleted&&items[0])C.applyUserConfig(items[0]);
    renderUserList();syncUserFields();C.toast(T('deleted'));
    };
    if(targetUser.passwordHash)C.askPassword(doDelete,targetUser.passwordHash);
    else C.confirmDialog(T('deleteConfirm'),doDelete);
    return;
    }
    var add=e.target.closest('[data-user-add]');
    if(add){
    var s=C.userStore.get();
    var user=C.newUser();
    C.saveActiveUserConfig();
    C.userStore.set({items:(s.items||[]).concat([user]),activeId:user.id});
    C.applyUserConfig(user);
    renderUserList();syncUserFields();userNameInput.focus();return;
    }
    var card=e.target.closest('[data-user-id]');
    if(card){C.switchUser(card.dataset.userId);renderUserList();syncUserFields()}
    });
    C.ensureUsers();
    renderUserList();syncUserFields();
    
    el.querySelector('[data-clear-browsing]').addEventListener('click',function(){C.confirmDialog(T('clearConfirm'),function(){C.clearBrowsingData();C.toast(T('clearBrowsingDone'))},{danger:true})});
    el.querySelector('[data-export]').addEventListener('click',exportData);
    el.querySelector('[data-import]').addEventListener('click',importData);
    el.querySelector('[data-plugins]').addEventListener('click',function(){B.navigatePage('/plugins')});
    el.querySelector('[data-reset]').addEventListener('click',function(){
    C.confirmDialog(T('clearConfirm'),function(){
    C.clearAll();
    location.reload();
    },{danger:true});
    });
    
    var unsubDots=C.customThemesStore.subscribe(renderDots);
    container.append(el);
    return{destroy:function(){C.closeAllSelects();unsubPrecise();unsubLh();unsubDots();unsubBg();unsubIcon();if(aiView&&aiView.destroy)aiView.destroy();if(schemeMq){if(schemeMq.removeEventListener)schemeMq.removeEventListener('change',onScheme);else if(schemeMq.removeListener)schemeMq.removeListener(onScheme)}}};
    }
    
    function openCustomThemeDialog(){
    var body=document.createElement('div');
    var palettes={
    bg:['#ffffff','#f5f6f8','#fff5f7','#eef4ff','#fdf6ec','#0d0d0f','#1e2023','#0b1020','#0e1512','#1a0f0a'],
    primary:['#1a73e8','#4c8dff','#7aa2ff','#4eac5b','#6ed49a','#b794f6','#e8547a','#ff9f5a','#f2c94c','#ededee'],
    accent2:['#fbbc05','#ff9f5a','#e5484d','#4eac5b','#4a8cff','#b794f6','#f472b6','#16b8a6','#ffd93d','#ededee'],
    text:['#1f2225','#5f6368','#ffffff','#e8eaed','#000000','#ffd166','#8ec5ff','#b8f2d8','#ffb4c8','#c9b6ff']
    };
    function balls(key,label,value){
    return'<div class="color-ball-field"><span class="modal-field-label">'+label+'</span>'+
    '<div class="color-balls" data-group="'+key+'">'+
    palettes[key].map(function(c){return'<button class="color-ball'+(c===value?' is-active':'')+'" type="button" data-color="'+c+'" style="--ball:'+c+'" aria-label="'+c+'" title="'+c+'"></button>'}).join('')+
    '</div><div class="color-more-row"><label class="color-more" style="--ball:'+value+'" aria-label="'+label+'" title="'+label+'"><input type="color" data-'+key+' value="'+value+'" class="color-native"><span class="color-more-plus">+</span></label><span class="color-more-caption">'+T('moreColors')+'</span></div></div>';
    }
    var defaultThemeName=(function(){var base=T('customThemeName');var names=(C.customThemesStore.get().items||[]).map(function(x){return x.name||''});var n=1;while(names.indexOf(base+' '+n)>=0)n++;return base+' '+n})();
    body.innerHTML='<div class="modal-field"><span class="modal-field-label">'+T('themeName')+'</span><input class="input" data-name maxlength="32" placeholder="'+C.escapeHtml(defaultThemeName)+'"></div>'+
    balls('bg',T('backgroundColor'),'#ffffff')+
    balls('primary',T('primaryColor'),'#1a73e8')+
    balls('accent2',T('accentColor'),'#fbbc05')+
    balls('text',T('textColor'),'#1f2225');
    body.querySelectorAll('.color-balls').forEach(function(group){
    var key=group.dataset.group;
    var input=body.querySelector('[data-'+key+']');
    var add=body.querySelector('[data-group="'+key+'"]').parentNode.querySelector('.color-more');
    function setValue(value,fromInput){
    input.value=value;
    group.querySelectorAll('[data-color]').forEach(function(b){b.classList.toggle('is-active',b.dataset.color===value)});
    add.style.setProperty('--ball',value);
    add.classList.toggle('is-active',fromInput);
    }
    group.addEventListener('click',function(e){
    var ball=e.target.closest('[data-color]');
    if(ball){setValue(ball.dataset.color,false)}
    });
    input.addEventListener('input',function(){setValue(input.value,true)});
    });
    C.openModal({title:T('customThemeName'),body:body,confirmText:T('save'),onConfirm:function(){
    var typed=body.querySelector('[data-name]').value.trim();
    var name=typed||defaultThemeName;
    var bg=body.querySelector('[data-bg]').value;
    var primary=body.querySelector('[data-primary]').value;
    var accent2=body.querySelector('[data-accent2]').value;
    var text=body.querySelector('[data-text]').value;
    var dup=(C.customThemesStore.get().items||[]).some(function(x){return String(x.name||'').toLowerCase()===name.toLowerCase()});
    if(dup&&typed){C.toast(T('nameExists'),'error');return false}
    if(dup&&!typed){
    var base=T('customThemeName'),n=1;
    while((C.customThemesStore.get().items||[]).some(function(x){return String(x.name||'').toLowerCase()===(base+' '+n).toLowerCase()}))n++;
    name=base+' '+n;
    }
    var id=C.uid();
    var theme={id:id,name:name,bg:bg,accent:primary,accent2:accent2,text:text,image:'',ts:Date.now()};
    C.customThemesStore.set(function(st){return{items:st.items.concat([theme])}});
    C.settingsStore.set({theme:'custom:'+id});
    C.toast(T('saved'));
    return true;
    }});
    }
    
    function openGithubRepo(full,initialPath){
    var parts=String(full||'').split('/');
    if(parts.length<2)return;
    var owner=parts[0],repo=parts[1],current=initialPath||'';
    var body=document.createElement('div');
    body.className='repo-browser';
    body.innerHTML='<div class="repo-path" data-repo-path></div><div class="repo-list" data-repo-list></div><pre class="repo-file" data-repo-file hidden></pre><div class="repo-actions"><span class="repo-size" data-repo-size></span><button class="btn" type="button" data-download hidden>'+T('download')+'</button></div>';
    C.openModal({title:owner+'/'+repo,body:body,confirmText:T('close'),cancelText:'',onConfirm:function(){return true}});
    var listEl=body.querySelector('[data-repo-list]');
    var fileEl=body.querySelector('[data-repo-file]');
    var pathEl=body.querySelector('[data-repo-path]');
    var sizeEl=body.querySelector('[data-repo-size]');
    var downloadBtn=body.querySelector('[data-download]');
    var currentFile=null;
    function renderPath(){
    var segs=current?current.split('/'):[];
    var html='<button type="button" data-path="">'+C.escapeHtml(owner+'/'+repo)+'</button>';
    var acc='';
    segs.forEach(function(seg){acc=acc?acc+'/'+seg:seg;html+='<span>/</span><button type="button" data-path="'+C.escapeHtml(acc)+'">'+C.escapeHtml(seg)+'</button>'});
    pathEl.innerHTML=html;
    }
    function load(path){
    current=path||'';
    currentFile=null;
    renderPath();
    fileEl.hidden=true;
    downloadBtn.hidden=true;
    sizeEl.textContent='';
    listEl.hidden=false;
    listEl.innerHTML='<div class="github-empty">'+T('loading')+'</div>';
    var api='https://api.github.com/repos/'+encodeURIComponent(owner)+'/'+encodeURIComponent(repo)+'/contents/'+(current?current.split('/').map(encodeURIComponent).join('/'):'');
    fetch(api,{headers:C.githubHeaders(C.githubToken()),credentials:'omit',cache:'no-store'}).then(function(res){
    return res.json().catch(function(){return null}).then(function(data){
    if(!res.ok)throw new Error(data&&data.message||('HTTP '+res.status));
    return data;
    });
    }).then(function(data){
    if(Array.isArray(data)){
    listEl.innerHTML=data.map(function(it){
    return'<button class="repo-item" type="button" data-entry="'+C.escapeHtml(it.path)+'" data-type="'+it.type+'"><span class="repo-item-icon">'+(it.type==='dir'?'📁':'·')+'</span><span class="repo-item-name">'+C.escapeHtml(it.name)+'</span><span class="repo-item-size">'+(it.type==='file'?C.escapeHtml(String(it.size||0))+' B':'')+'</span></button>';
    }).join('')||'<div class="github-empty">'+T('githubEmpty')+'</div>';
    return;
    }
    if(data&&data.type==='file'){
    listEl.hidden=true;
    fileEl.hidden=false;
    sizeEl.textContent=(data.size||0)+' B';
    if(data.content&&data.encoding==='base64'){
    try{
    var bin=atob(String(data.content).replace(/\s/g,''));
    var bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    var text=new TextDecoder().decode(bytes);
    fileEl.textContent=text.slice(0,200000);
    currentFile={name:data.name,text:text};
    downloadBtn.hidden=false;
    }catch(e){fileEl.textContent=T('readerFail')}
    }else{
    fileEl.textContent=T('readerFail');
    if(data.download_url){currentFile=null;downloadBtn.hidden=false}
    }
    return;
    }
    listEl.innerHTML='<div class="github-empty">'+T('githubEmpty')+'</div>';
    }).catch(function(err){listEl.innerHTML='<div class="github-empty">'+C.escapeHtml(err.message)+'</div>'});
    }
    body.addEventListener('click',function(e){
    var pathBtn=e.target.closest('[data-path]');
    if(pathBtn){load(pathBtn.dataset.path);return}
    var entry=e.target.closest('[data-entry]');
    if(entry){if(entry.dataset.type==='dir')load(entry.dataset.entry);else load(entry.dataset.entry);return}
    });
    downloadBtn.addEventListener('click',function(){
    if(!currentFile)return;
    var blob=new Blob([currentFile.text],{type:'text/plain;charset=utf-8'});
    var a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download=currentFile.name||'file.txt';
    a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href)},1500);
    });
    load(current);
    }
    window.App.openGithubRepo=openGithubRepo;
    
    function renderGithub(container){
    var el=document.createElement('div');
    el.className='page github-searcher-page';
    el.innerHTML='<div class="page-inner">'+
    '<iframe class="github-searcher-frame" data-github-frame src="./tools/github-searcher/index.html?v=26.12.6.0'+(C.githubStore.get().query?'&q='+encodeURIComponent(C.githubStore.get().query):'')+'" title="GitHub Searcher"></iframe>'+
    '</div>';
    var frame=el.querySelector('[data-github-frame]');
    function marketPayload(){
    var root=document.documentElement;
    var cs=getComputedStyle(root);
    var bg=(cs.getPropertyValue('--bg')||'#ffffff').trim();
    var accent=(cs.getPropertyValue('--accent')||'#0071e3').trim();
    var text=(cs.getPropertyValue('--text')||'#111111').trim();
    var border=(cs.getPropertyValue('--border')||'rgba(0,0,0,.1)').trim();
    var elev=(cs.getPropertyValue('--bg-elev')||bg).trim();
    var dim=(cs.getPropertyValue('--text-dim')||text).trim();
    var accentSoft=(cs.getPropertyValue('--accent-soft')||'rgba(0,122,255,.12)').trim();
    var dark=C.isColorDark(bg);
    if(accent.toLowerCase()==='#ededee'||accent.toLowerCase()==='#ffffff'||accent.toLowerCase()==='#b8b8c2')accent='#8e8e94';
    return{
    type:'fuey-market-sync',
    lang:C.resolveLang(C.settingsStore.get().language),
    dark:dark,
    token:C.githubToken(),
    vars:{'--bg':bg,'--nav-bg':elev,'--text':text,'--text-sec':dim,'--border':border,'--accent':accent,'--accent-soft':accentSoft}
    };
    }
    function sync(){try{if(frame&&frame.contentWindow)frame.contentWindow.postMessage(marketPayload(),'*')}catch(e){}}
    function closeParentMenus(){
    if(B.closeMenus)B.closeMenus();
    else C.closeAllSelects();
    try{frame.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}))}catch(e){}
    }
    frame.addEventListener('load',function(){
    setTimeout(sync,120);
    try{frame.contentDocument.addEventListener('pointerdown',closeParentMenus,true)}catch(e){}
    });
    function onMessage(e){
    if(!e||!e.data||!frame||e.source!==frame.contentWindow)return;
    if(e.data.type==='fuey-market-ready'){sync();return}
    if(e.data.type==='fuey-market-close-menus'){if(B.closeMenus)B.closeMenus();else C.closeAllSelects();return}
    if(e.data.type==='fuey-market-download'){
    var name=String(e.data.name||'').trim();
    if(!name)return;
    C.downloadsStore.set(function(s){
    var item={id:C.uid(),name:name,url:String(e.data.url||''),size:Number(e.data.size)||0,ts:Number(e.data.ts)||Date.now()};
    return{items:[item].concat(s.items||[]).slice(0,300)};
    });
    }
    }
    window.addEventListener('message',onMessage);
    var unsub=C.settingsStore.subscribe(function(){setTimeout(sync,60)});
    container.append(el);
    setTimeout(sync,400);
    return{destroy:function(){unsub();window.removeEventListener('message',onMessage)}};
    }
    
    function renderFontLicenses(container){
    var items=[
    ['Source Han Sans','SIL OFL 1.1','https://github.com/adobe-fonts/source-han-sans'],
    ['Source Han Serif CN','SIL OFL 1.1','https://github.com/adobe-fonts/source-han-serif'],
    ['MiSans','MiSans 字体许可（免费商用）','https://hyperos.mi.com/font'],
    ['HarmonyOS Sans SC','HarmonyOS Sans 字体许可','https://developer.harmonyos.com/cn/docs/design/font-0000001157868583'],
    ['Alibaba PuHuiTi','阿里巴巴普惠体 字体许可（免费商用）','https://www.alibabafonts.com/'],
    ['OPPO Sans','OPPO Sans 字体许可（免费商用）','https://www.coloros.com/'],
    ['LXGW Neo XiHei','SIL OFL 1.1','https://github.com/lxgw/LxgwNeoXiHei'],
    ['Smiley Sans','SIL OFL 1.1','https://github.com/atelier-anchor/smiley-sans'],
    ['WenQuanYi Zen Hei','GPL v2 + 字体嵌入例外','http://wenq.org/'],
    ['LXGW WenKai','SIL OFL 1.1','https://github.com/lxgw/LxgwWenKai'],
    ['Ma Shan Zheng','SIL OFL 1.1','https://fonts.google.com/specimen/Ma+Shan+Zheng'],
    ['Zhi Mang Xing','SIL OFL 1.1','https://fonts.google.com/specimen/Zhi+Mang+Xing'],
    ['Long Cang','SIL OFL 1.1','https://fonts.google.com/specimen/Long+Cang'],
    ['Liu Jian Mao Cao','SIL OFL 1.1','https://fonts.google.com/specimen/Liu+Jian+Mao+Cao'],
    ['ZCOOL KuaiLe','SIL OFL 1.1','https://fonts.google.com/specimen/ZCOOL+KuaiLe'],
    ['Inter','SIL OFL 1.1','https://github.com/rsms/inter'],
    ['Source Sans 3','SIL OFL 1.1','https://github.com/adobe-fonts/source-sans'],
    ['Geist','SIL OFL 1.1','https://github.com/vercel/geist-font'],
    ['Roboto','Apache License 2.0','https://github.com/googlefonts/roboto'],
    ['Maple Mono','SIL OFL 1.1','https://github.com/subframe7536/maple-font'],
    ['JetBrains Mono','SIL OFL 1.1','https://github.com/JetBrains/JetBrainsMono'],
    ['Fira Code','SIL OFL 1.1','https://github.com/tonsky/FiraCode'],
    ['Monaspace','SIL OFL 1.1','https://github.com/githubnext/monaspace'],
    ['Source Code Pro','SIL OFL 1.1','https://github.com/adobe-fonts/source-code-pro'],
    ['Cascadia Code','SIL OFL 1.1','https://github.com/microsoft/cascadia-code'],
    ['Iosevka','SIL OFL 1.1','https://github.com/be5invis/Iosevka'],
    ['Hack','MIT License','https://github.com/source-foundry/Hack'],
    ['ChillRound','SIL OFL 1.1','https://github.com/lxgw/ChillRound']
    ];
    var el=document.createElement('div');
    el.className='page';
    el.innerHTML='<div class="page-inner">'+backBar('fontLicenses')+
    '<p class="about-text">'+T('fontLicenseHint')+'</p>'+
    '<div class="license-list" data-list></div>'+
    '</div>';
    bindBack(el);
    var list=el.querySelector('[data-list]');
    var licenseKeys={'MiSans 字体许可（免费商用）':'licenseMiSans','HarmonyOS Sans 字体许可':'licenseHarmony','阿里巴巴普惠体 字体许可（免费商用）':'licenseAlibaba','OPPO Sans 字体许可（免费商用）':'licenseOppo','GPL v2 + 字体嵌入例外':'licenseWenQuanYi'};
    list.innerHTML=items.map(function(it){
    var license=licenseKeys[it[1]]?T(licenseKeys[it[1]]):it[1];
    return'<div class="license-item"><div class="license-info"><div class="license-name">'+C.escapeHtml(it[0])+'</div><div class="license-meta">'+C.escapeHtml(license)+'</div></div><button class="ghost-btn" type="button" data-url="'+C.escapeHtml(it[2])+'">'+T('project')+' ↗</button></div>';
    }).join('');
    list.addEventListener('click',function(e){
    var btn=e.target.closest('[data-url]');
    if(btn)B.openUrl(btn.dataset.url);
    });
    container.append(el);
    return{destroy:function(){}};
    }
    
    function renderGame(container){
    var el=document.createElement('div');
    el.className='page game-page';
    if(B.prepareGameStorage)B.prepareGameStorage();
    el.innerHTML='<iframe class="game-frame" src="./tools/game/embed.html?v=26.12.6.0" title="Fuey Dino"></iframe>';
    container.append(el);
    var frame=el.querySelector('.game-frame');
    frame.addEventListener('load',function(){setTimeout(function(){try{frame.contentWindow.focus()}catch(e){}if(Browser.syncGameFrames)Browser.syncGameFrames()},250)});
    return{destroy:function(){}};
    }
    
    function dataUrlParts(data){
    var m=String(data||'').match(/^data:([^;,]*)(;base64)?,(.*)$/);
    if(!m)return null;
    var mime=m[1]||'application/octet-stream';
    var bytes;
    if(m[2]){var bin=atob(m[3]);bytes=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i)}
    else bytes=new TextEncoder().encode(decodeURIComponent(m[3]));
    return{mime:mime,bytes:bytes};
    }
    function extFromMime(mime){
    var map={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif','image/svg+xml':'svg','font/ttf':'ttf','font/otf':'otf','font/woff':'woff','font/woff2':'woff2','application/font-woff':'woff','application/x-font-ttf':'ttf','text/javascript':'js','application/javascript':'js','application/json':'json'};
    return map[String(mime||'').toLowerCase()]||'bin';
    }
    function safeFileName(name){return String(name||'file').replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,60)||'file'}
    function sha256Hex(text){
    var bytes=new TextEncoder().encode(String(text));
    var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var l=bytes.length,bit=l*8;
    var total=Math.ceil((l+9)/64)*64;
    var buf=new Uint8Array(total);buf.set(bytes);buf[l]=0x80;
    var hi=Math.floor(bit/0x100000000),lo=bit>>>0;
    buf[total-8]=(hi>>>24)&255;buf[total-7]=(hi>>>16)&255;buf[total-6]=(hi>>>8)&255;buf[total-5]=hi&255;
    buf[total-4]=(lo>>>24)&255;buf[total-3]=(lo>>>16)&255;buf[total-2]=(lo>>>8)&255;buf[total-1]=lo&255;
    function rr(x,n){return(x>>>n)|(x<<(32-n))}
    for(var off=0;off<total;off+=64){
    var w=new Int32Array(64);
    for(var i=0;i<16;i++)w[i]=(buf[off+i*4]<<24)|(buf[off+i*4+1]<<16)|(buf[off+i*4+2]<<8)|buf[off+i*4+3];
    for(var i=16;i<64;i++){
    var s0=rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3);
    var s1=rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);
    w[i]=(w[i-16]+s0+w[i-7]+s1)|0;
    }
    var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for(var i=0;i<64;i++){
    var S1=rr(e,6)^rr(e,11)^rr(e,25);
    var ch=(e&f)^(~e&g);
    var t1=(h+S1+ch+K[i]+w[i])|0;
    var S0=rr(a,2)^rr(a,13)^rr(a,22);
    var maj=(a&b)^(a&c)^(b&c);
    var t2=(S0+maj)|0;
    h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
    }
    H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+c)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0;
    }
    return H.map(function(x){return(x>>>0).toString(16).padStart(8,'0')}).join('');
    }
    C.sha256Hex=sha256Hex;
    function bytesToDataUrl(bytes,mime){
    var bin='';
    for(var i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
    return'data:'+(mime||'application/octet-stream')+';base64,'+btoa(bin);
    }
    function openExportDialog(){
    var items=[
    {id:'settings',label:T('settings')},
    {id:'bookmarks',label:T('exportBookmarks')},
    {id:'shortcuts',label:T('exportShortcuts')},
    {id:'passwords',label:T('passwords')},
    {id:'ai',label:T('aiConfig')},
    {id:'chat',label:T('aiChat')},
    {id:'user',label:T('userConfig')},
    {id:'themes',label:T('customTheme')},
    {id:'fonts',label:T('font')},
    {id:'plugins',label:T('plugins')},
    {id:'history',label:T('history')},
    {id:'downloads',label:T('downloads')}
    ];
    var body=document.createElement('div');
    body.innerHTML='<div class="modal-field export-head"><span class="modal-field-label">'+T('exportChoose')+'</span><label class="export-all"><input type="checkbox" data-export-all checked><span>'+T('selectAll')+'</span></label></div><div class="export-list">'+items.map(function(it){
    return'<label class="export-item"><input type="checkbox" data-export-item="'+it.id+'" checked><span>'+C.escapeHtml(it.label)+'</span></label>';
    }).join('')+'</div>';
    var all=body.querySelector('[data-export-all]');
    all.addEventListener('change',function(){body.querySelectorAll('[data-export-item]').forEach(function(c){c.checked=all.checked})});
    body.addEventListener('change',function(e){if(e.target.closest('[data-export-item]')){var list=body.querySelectorAll('[data-export-item]');all.checked=Array.prototype.every.call(list,function(c){return c.checked})}});
    var modal=C.openModal({title:T('export'),body:body,confirmText:T('exportSelected'),onConfirm:function(){
    var picked={};body.querySelectorAll('[data-export-item]').forEach(function(c){if(c.checked)picked[c.dataset.exportItem]=true});
    if(!Object.keys(picked).length){C.toast(T('exportChoose'),'error');return false}
    if(!picked.user){C.toast(T('exportNeedUser'),'error');return false}
    C.saveActiveUserConfig();
    var files=[];
    var imageHashes={};
    function dedupeImages(list){
    var seen={};
    return (list||[]).filter(function(img){var k=String(img&&(img.url||img.file||img.name)||'');if(seen[k])return false;seen[k]=true;return true});
    }
    function addJson(name,obj){files.push({name:name,data:new TextEncoder().encode(JSON.stringify(obj,null,2))})}
    function fileFromData(prefix,name,data){
    var parts=dataUrlParts(data);
    if(!parts)return null;
    var ext=extFromMime(parts.mime);
    var hash='img-'+sha256Hex(String(data));
    if(imageHashes[hash])return imageHashes[hash];
    var path=prefix+'/'+hash+'.'+ext;
    imageHashes[hash]=path;
    files.push({name:path,data:parts.bytes});
    return path;
    }
    if(picked.settings){
    var st=JSON.parse(JSON.stringify(C.settingsStore.get()));
    (st.customBackgrounds||[]).forEach(function(bg){
    if(bg.data&&/^data:/.test(bg.data)){
    var path=fileFromData('images/backgrounds',bg.name||bg.id,bg.data);
    if(path){delete bg.data;bg.file=path}else{delete bg.data}
    }
    });
    if((st.customBackgrounds||[]).length)st.homeBackgroundCustom='';
    addJson('settings.json',st);
    }
    if(picked.bookmarks)addJson('bookmarks.json',C.bookmarksStore.get());
    if(picked.shortcuts)addJson('shortcuts.json',C.shortcutsStore.get());
    if(picked.passwords)addJson('passwords.json',{items:C.passwordsStore.get().items.map(function(p){return{id:p.id,domain:p.domain,username:p.username,cipher:p.cipher,createdAt:p.createdAt}})});
    if(picked.ai)addJson('ai.json',C.aiStore.get());
    if(picked.user){
    var userData=JSON.parse(JSON.stringify(C.userStore.get()));
    (userData.items||[]).forEach(function(u){
    var st=u.settings||{};
    (st.customBackgrounds||[]).forEach(function(bg){
    if(bg.data&&/^data:/.test(bg.data)){
    var path=fileFromData('images/backgrounds',bg.name||bg.id,bg.data);
    if(path){delete bg.data;bg.file=path}else{delete bg.data}
    }
    });
    (u.chat&&u.chat.messages||[]).forEach(function(m){
    if(m.image&&/^data:/.test(m.image)){
    var path=fileFromData('images/chats',m.id||C.uid(),m.image);
    if(path){delete m.image;m.imageFile=path}else{delete m.image}
    }
    if(m.images&&m.images.length){
    m.images=dedupeImages(m.images);
    m.images=m.images.map(function(img,i){
    if(img.url&&/^data:/.test(img.url)){var p=fileFromData('images/chats',(m.id||C.uid())+'-'+i,img.url);return{name:img.name||'',file:p}}
    return img;
    });
    }
    });
    (u.chatHistory&&u.chatHistory.items||[]).forEach(function(h){
    (h.messages||[]).forEach(function(m){
    if(m.image&&/^data:/.test(m.image)){
    var p2=fileFromData('images/chats',m.id||C.uid(),m.image);
    if(p2){delete m.image;m.imageFile=p2}else{delete m.image}
    }
    if(m.images&&m.images.length){
    m.images=dedupeImages(m.images);
    m.images=m.images.map(function(img,i){
    if(img.url&&/^data:/.test(img.url)){var p3=fileFromData('images/chats',(m.id||C.uid())+'-'+i,img.url);return{name:img.name||'',file:p3}}
    return img;
    });
    }
    });
    });
    });
    addJson('user.json',userData);
    }
    if(picked.chat){
    var convs=[];
    var curMsgs=C.chatStore.get().messages||[];
    if(curMsgs.length){var firstUser=curMsgs.find(function(m){return m.role==='user'});convs.push({id:'current',title:firstUser?String(firstUser.content).slice(0,40):T('newChat'),ts:Date.now(),messages:curMsgs})}
    convs=convs.concat(C.chatHistoryStore.get().items||[]);
    var table=[];var used={};
    convs.forEach(function(conv,ci){
    var hash=sha256Hex(String(conv.id||ci)+'|'+String(conv.title||'')+'|'+String(conv.ts||''));
    var base=hash;var n=1;while(used[base]){base=hash+'-'+n;n++}used[base]=true;
    var dir='chats/'+base;
    var msgs=(conv.messages||[]).map(function(m){
    if(m.image&&/^data:/.test(m.image)&&!(m.images&&m.images.length)){var path=fileFromData(dir+'/images','image-'+C.uid(),m.image);var copy=Object.assign({},m);delete copy.image;copy.imageFile=path;return copy}
    if(m.images&&m.images.length){
    var copy=Object.assign({},m);
    copy.images=dedupeImages(m.images).map(function(img,i){
    if(img.url&&/^data:/.test(img.url)){var p=fileFromData(dir+'/images',(m.id||'image')+'-'+i,img.url);return{name:img.name||'',file:p}}
    return img;
    });
    return copy;
    }
    return m;
    });
    files.push({name:dir+'/messages.json',data:new TextEncoder().encode(JSON.stringify({id:conv.id,title:conv.title,ts:conv.ts,messages:msgs},null,2))});
    table.push({id:conv.id||'',hash:base,title:conv.title||'',ts:conv.ts||0,file:dir+'/messages.json'});
    });
    addJson('chats/index.json',{items:table});
    }
    if(picked.themes){
    var ts=JSON.parse(JSON.stringify(C.customThemesStore.get()));
    (ts.items||[]).forEach(function(t){
    if(t.image&&/^data:/.test(t.image)){
    var path=fileFromData('images/themes',t.name||t.id,t.image);
    if(path){delete t.image;t.imageFile=path}else{delete t.image}
    }
    });
    addJson('custom-themes.json',ts);
    }
    if(picked.fonts){
    var fs=JSON.parse(JSON.stringify(C.customFontsStore.get()));
    (fs.items||[]).forEach(function(f){
    if(f.data&&/^data:/.test(f.data)){
    var path=fileFromData('fonts',f.name||f.id,f.data);
    if(path){delete f.data;f.file=path}
    }
    });
    addJson('custom-fonts.json',fs);
    }
    if(picked.history)addJson('history.json',C.historyStore.get());
    if(picked.downloads)addJson('downloads.json',C.downloadsStore.get());
    var jobs=[];
    var pluginMeta=[];
    if(picked.plugins){
    C.pluginsStore.get().items.forEach(function(p){
    var dir='plugins/'+safeFileName(p.name||p.id);
    pluginMeta.push({id:p.id,pluginId:p.pluginId,name:p.name,version:p.version,settings:p.settings,enabled:p.enabled,ts:p.ts,dir:dir});
    if(p.zip){
    try{
    var bin=atob(p.zip),bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    jobs.push(C.parseZip(bytes.buffer).then(function(entries){
    Object.keys(entries).forEach(function(key){files.push({name:dir+'/'+key,data:entries[key]})});
    }).catch(function(){}));
    }catch(e){}
    }else if(p.code){
    files.push({name:dir+'/index.js',data:new TextEncoder().encode(p.code)});
    }
    });
    }
    Promise.all(jobs).then(function(){
    if(picked.plugins)addJson('plugins.json',{items:pluginMeta});
    var seenNames={};
    files=files.filter(function(f){if(seenNames[f.name])return false;seenNames[f.name]=true;return true});
    var zipBytes=C.makeZip(files);
    var blob=new Blob([zipBytes],{type:'application/zip'});
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url;a.download='fuey-backup-'+Date.now()+'.zip';
    document.body.append(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url)},1000);
    modal.close();
    C.toast(T('exported'));
    });
    return false;
    }});
    }
    
    function exportData(){
    var u=C.getActiveUser();
    if(u&&u.passwordHash)C.askPassword(openExportDialog,u.passwordHash);
    else openExportDialog();
    }
    
    function importData(){
    var inp=document.createElement('input');
    inp.type='file';
    inp.accept='.zip';
    inp.onchange=function(){
    setTimeout(function(){if(inp.parentNode)inp.remove()},1000);
    var file=inp.files&&inp.files[0];
    if(!file)return;
    var rawBuffer=null;
    file.arrayBuffer().then(function(buf){rawBuffer=buf;return C.parseZip(buf)}).then(function(files){
    function readJson(name){if(!files[name])return null;try{return JSON.parse(new TextDecoder().decode(files[name]))}catch(e){return null}}
    function mimeFromPath(path){var ext=String(path||'').split('.').pop().toLowerCase();return{png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',ttf:'font/ttf',otf:'font/otf',woff:'font/woff',woff2:'font/woff2'}[ext]||'application/octet-stream'}
    var settings=readJson('settings.json');
    if(settings){
    (settings.customBackgrounds||[]).forEach(function(bg){
    if(bg.file&&files[bg.file]){bg.data=bytesToDataUrl(files[bg.file],mimeFromPath(bg.file));delete bg.file}
    });
    C.settingsStore.set(settings);
    }
    var bookmarks=readJson('bookmarks.json');if(bookmarks)C.bookmarksStore.set(bookmarks);
    var shortcuts=readJson('shortcuts.json');if(shortcuts)C.shortcutsStore.set(shortcuts);
    var passwords=readJson('passwords.json');if(passwords)C.passwordsStore.set(passwords);
    var chat=readJson('chat.json');if(chat)C.chatStore.set(chat);
    var chatHistory=readJson('chat-history.json');if(chatHistory)C.chatHistoryStore.set(chatHistory);
    var chatIndex=readJson('chats/index.json');
    if(chatIndex&&chatIndex.items){
    var convs=[];
    chatIndex.items.forEach(function(row){
    var data=readJson(row.file);
    if(!data)return;
    (data.messages||[]).forEach(function(m){
    if(m.imageFile&&files[m.imageFile]){m.image=bytesToDataUrl(files[m.imageFile],mimeFromPath(m.imageFile));delete m.imageFile}
    if(m.images&&m.images.length)m.images.forEach(function(img){if(img.file&&files[img.file]){img.url=bytesToDataUrl(files[img.file],mimeFromPath(img.file));delete img.file}});
    });
    convs.push({id:row.id||C.uid(),title:row.title||T('newChat'),ts:row.ts||Date.now(),messages:data.messages||[]});
    });
    if(convs.length){
    var currentConv=convs.shift();
    C.chatStore.set({messages:currentConv.messages});
    C.chatHistoryStore.set({items:convs});
    }
    }
    var ai=readJson('ai.json');if(ai)C.aiStore.set(ai);
    var user=readJson('user.json');
    if(user&&!user.items&&(user.name!==undefined||user.passwordHash!==undefined||user.requirePassword!==undefined)){
    var legacyId=C.uid();
    user={items:[{id:legacyId,name:user.name||'',passwordHash:user.passwordHash||'',requirePassword:!!user.requirePassword,securityLevel:user.securityLevel||'high',settings:user.settings||C.defaultSettings(),ai:user.ai||C.defaultAI(),chat:user.chat||{messages:[]},chatHistory:user.chatHistory||{items:[]}}],activeId:legacyId};
    }
    if(user){
    (user.items||[]).forEach(function(u){
    var st=u.settings||{};
    (st.customBackgrounds||[]).forEach(function(bg){
    if(bg.file&&files[bg.file]){bg.data=bytesToDataUrl(files[bg.file],mimeFromPath(bg.file));delete bg.file}
    });
    (u.chat&&u.chat.messages||[]).forEach(function(m){
    if(m.imageFile&&files[m.imageFile]){m.image=bytesToDataUrl(files[m.imageFile],mimeFromPath(m.imageFile));delete m.imageFile}
    if(m.images&&m.images.length)m.images.forEach(function(img){if(img.file&&files[img.file]){img.url=bytesToDataUrl(files[img.file],mimeFromPath(img.file));delete img.file}});
    });
    (u.chatHistory&&u.chatHistory.items||[]).forEach(function(h){
    (h.messages||[]).forEach(function(m){
    if(m.imageFile&&files[m.imageFile]){m.image=bytesToDataUrl(files[m.imageFile],mimeFromPath(m.imageFile));delete m.imageFile}
    if(m.images&&m.images.length)m.images.forEach(function(img){if(img.file&&files[img.file]){img.url=bytesToDataUrl(files[img.file],mimeFromPath(img.file));delete img.file}});
    });
    });
    });
    C.userStore.set(user);
    C.ensureUsers();
    var active=C.getActiveUser();
    if(active){
    var patch={};
    if(settings)patch.settings=JSON.parse(JSON.stringify(C.settingsStore.get()));
    if(ai)patch.ai=JSON.parse(JSON.stringify(C.aiStore.get()));
    if(chat||chatHistory||chatIndex){
    patch.chat=JSON.parse(JSON.stringify(C.chatStore.get()));
    patch.chatHistory=JSON.parse(JSON.stringify(C.chatHistoryStore.get()));
    }
    if(Object.keys(patch).length){
    C.userStore.set(function(s){return{items:s.items.map(function(x){return x.id===active.id?Object.assign({},x,patch):x})}});
    active=C.getActiveUser();
    }
    C.applyUserConfig(active);
    }
    }
    var history=readJson('history.json');if(history)C.historyStore.set(history);
    var downloads=readJson('downloads.json');if(downloads)C.downloadsStore.set(downloads);
    var themes=readJson('custom-themes.json');
    if(themes){
    (themes.items||[]).forEach(function(t){if(t.imageFile&&files[t.imageFile]){t.image=bytesToDataUrl(files[t.imageFile],mimeFromPath(t.imageFile));delete t.imageFile}});
    C.customThemesStore.set(themes);
    }
    var fonts=readJson('custom-fonts.json');
    if(fonts){
    (fonts.items||[]).forEach(function(f){if(f.file&&files[f.file]){f.data=bytesToDataUrl(files[f.file],mimeFromPath(f.file));delete f.file}});
    C.customFontsStore.set(fonts);
    }
    var plugins=readJson('plugins.json');
    if(plugins&&plugins.items){
    plugins.items.forEach(function(p){
    if(!p.dir)return;
    var idx=files[p.dir+'/index.js'];
    if(idx)p.code=new TextDecoder().decode(idx);
    });
    C.pluginsStore.set(plugins);
    }
    if(window.Core&&Core.installCustomFonts)Core.installCustomFonts();
    if(settings&&!user)C.saveActiveUserConfig();
    C.toast(T('imported'));
    setTimeout(function(){location.reload()},300);
    }).catch(function(err){C.toast((err&&err.message)||T('invalidZip'),'error')});
    };
    inp.click();
    }
    
    B.registerPage('/home',{titleKey:'newTab',icon:'home',render:renderHome});
    B.registerPage('/ai-settings',{titleKey:'aiSection',icon:'ai',render:renderAiSettings});
    B.registerPage('/passwords',{titleKey:'passwords',icon:'password',render:renderPasswords});
    B.registerPage('/bookmarks',{titleKey:'manageBookmarks',icon:'star',render:renderBookmarksManage});
    B.registerPage('/history',{titleKey:'history',icon:'history',render:renderHistory});
    B.registerPage('/downloads',{titleKey:'downloads',icon:'download',render:renderDownloads});
    B.registerPage('/about',{titleKey:'help',icon:'help',render:renderAbout});
    B.registerPage('/plugins',{titleKey:'plugins',icon:'plugin',render:renderPlugins});
    B.registerPage('/settings',{titleKey:'settings',icon:'settings',render:renderSettings});
    B.registerPage('/github',{titleKey:'githubSearcher',icon:'github',render:renderGithub});
    B.registerPage('/game',{titleKey:'offlineGame',icon:'game',render:renderGame});
    B.registerPage('/font-licenses',{titleKey:'fontLicenses',icon:'help',render:renderFontLicenses});
    })();


