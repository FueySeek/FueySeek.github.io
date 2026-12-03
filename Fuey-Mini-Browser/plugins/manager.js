(function(){
    'use strict';
    var registry={};
    var lastRegistered='';
    var dock=null;
    var settingsRenderers={};
    function ensureDock(){
    if(dock&&dock.parentNode)return dock;
    dock=document.createElement('div');
    dock.className='fuey-floating-dock';
    document.body.append(dock);
    return dock;
    }
    function dockAdd(el,options){
    if(!el)return null;
    options=options||{};
    var d=ensureDock();
    if(options.id)el.dataset.dockId=options.id;
    el.dataset.dockOrder=String(options.order||0);
    if(options.id){
    var old=d.querySelector('[data-dock-id="'+options.id+'"]');
    if(old&&old!==el)old.remove();
    }
    var order=parseInt(options.order,10)||0;
    var before=null;
    Array.prototype.some.call(d.children,function(child){
    if((parseInt(child.dataset.dockOrder,10)||0)>order){before=child;return true}
    return false;
    });
    d.insertBefore(el,before);
    d.style.setProperty('--dock-count',String(d.children.length));
    document.documentElement.style.setProperty('--dock-count',String(d.children.length));
    return el;
    }
    function dockAddButton(options){
    options=options||{};
    var button=document.createElement('button');
    button.type='button';
    button.className='fuey-dock-button';
    button.innerHTML=(options.icon||'')+'<span>'+String(options.label||'')+'</span>';
    if(options.title)button.title=options.title;
    button.addEventListener('click',function(e){if(options.onClick)options.onClick(e)});
    return dockAdd(button,options);
    }
    function dockRemove(el){
    if(el&&el.parentNode)el.remove();
    if(dock)dock.style.setProperty('--dock-count',String(d.children.length));
    document.documentElement.style.setProperty('--dock-count',String(dock?d.children.length:0));
    }
    function core(){return window.Core}
    function defs(){return core().BUILTIN_PLUGINS}
    function isEnabled(id){return !!(core().builtinPluginsStore.get().enabled||{})[id]}
    function setEnabled(id,on){
    core().builtinPluginsStore.set(function(s){
    var next=Object.assign({},s.enabled||{});
    if(on)next[id]=true;else delete next[id];
    return{enabled:next};
    });
    if(on)activate(id,true);else deactivate(id);
    }
    function register(id,api){registry[id]=api;lastRegistered=id;if(isEnabled(id)){try{api.activate(false)}catch(e){}}}
    function activate(id,manual){
    var api=registry[id];
    if(!api)return;
    try{api.activate(manual)}catch(e){}
    }
    function deactivate(id){
    var api=registry[id];
    if(!api)return;
    try{api.deactivate()}catch(e){}
    }
    function boot(){
    defs().forEach(function(d){if(isEnabled(d.id))activate(d.id)});
    }
    function registerSettings(id,fn){settingsRenderers[id]=fn}
    function getSettingsRenderer(id){return settingsRenderers[id]||null}
    function savePluginSettings(id,patch){
    var C=core();
    C.pluginsStore.set(function(s){return{items:s.items.map(function(x){return x.pluginId===id?Object.assign({},x,{settings:Object.assign({},x.settings||{},patch)}):x})}});
    }
    window.FueyPlugins={register:register,setEnabled:setEnabled,isEnabled:isEnabled,boot:boot,list:defs,lastRegistered:function(){return lastRegistered},resetLast:function(){lastRegistered=''},registerSettings:registerSettings,getSettingsRenderer:getSettingsRenderer,savePluginSettings:savePluginSettings};
    window.FueyDock={add:dockAdd,addButton:dockAddButton,remove:dockRemove};
    document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,350)});
    })();
