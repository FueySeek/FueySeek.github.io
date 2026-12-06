(function(){
    'use strict';
    var C=window.Core;
    var STYLE_ID='fuey-work-cards-style';
    var WIDGET_ID='work-cards';
    var BGS=['aurora','ocean','dusk','forest','ember','midnight'];
    var root=null;
    var stackEl=null;
    var railEl=null;
    var ticker=null;
    var unsub=null;
    var homeUnsub=null;
    var resizeTimer=null;
    var hoverTimer=null;
    var lastWheel=0;
    var swipe=null;
    var reposition=null;
    var dial=null;
    var gridOverlay=null;
    var gridCells=[];
    var firedAlarms={};
    var alarmAudio=null;
    var alarmModal=null;

    function makeId(){return'wc'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
    function esc(value){return C.escapeHtml(value==null?'':String(value))}
    function clone(value){return JSON.parse(JSON.stringify(value))}
    function clamp(value,min,max){return Math.max(min,Math.min(max,value))}
    function pad(value){return(value<10?'0':'')+value}

    function normalizeAlarm(alarm){
    alarm=alarm||{};
    return{
    enabled:!!alarm.enabled,
    time:/^\d{2}:\d{2}$/.test(String(alarm.time||''))?alarm.time:'09:00',
    label:typeof alarm.label==='string'?alarm.label:''
    };
    }

    function normalizeStep(step){
    step=step||{};
    return{id:step.id||makeId(),text:typeof step.text==='string'?step.text:'',done:!!step.done};
    }

    function normalizeCard(card){
    card=card||{};
    return{
    id:card.id||makeId(),
    title:typeof card.title==='string'?card.title:C.t('wcNewCardTitle'),
    note:typeof card.note==='string'?card.note:'',
    steps:Array.isArray(card.steps)?card.steps.map(normalizeStep):[],
    showTime:card.showTime!==false,
    timeMode:card.timeMode==='clock'?'clock':'digital',
    bg:BGS.indexOf(card.bg)>=0?card.bg:'aurora',
    image:typeof card.image==='string'?card.image:'',
    alarm:normalizeAlarm(card.alarm),
    createdAt:Number(card.createdAt)||Date.now()
    };
    }

    function normalizePosition(position){
    if(!position||typeof position!=='object')return null;
    var x=Number(position.x);
    var y=Number(position.y);
    if(!isFinite(x)||!isFinite(y))return null;
    return{x:clamp(x,0,1),y:clamp(y,0,1)};
    }

    function normalizeState(raw){
    if(!raw||!Array.isArray(raw.items))return null;
    var items=raw.items.map(normalizeCard);
    var activeId=raw.activeId||'';
    if(items.length&&!items.some(function(card){return card.id===activeId}))activeId=items[0].id;
    if(!items.length)activeId='';
    return{items:items,activeId:activeId,position:normalizePosition(raw.position)};
    }

    function makeDefaultCard(kind){
    var second=kind===1;
    return normalizeCard({
    id:makeId(),
    title:C.t(second?'wcSampleTitle2':'wcSampleTitle1'),
    note:C.t(second?'wcSampleNote2':'wcSampleNote1'),
    steps:second?
    [{id:makeId(),text:C.t('wcSampleStep3'),done:false},{id:makeId(),text:C.t('wcSampleStep4'),done:false}]:
    [{id:makeId(),text:C.t('wcSampleStep1'),done:false},{id:makeId(),text:C.t('wcSampleStep2'),done:false}],
    showTime:true,
    timeMode:second?'clock':'digital',
    bg:second?'ocean':'aurora',
    image:'',
    alarm:{enabled:false,time:'09:00',label:''},
    createdAt:Date.now()
    });
    }

    function defaultCards(){return[makeDefaultCard(0),makeDefaultCard(1)]}

    function readState(){
    var state=normalizeState(C.settingsStore.get().workCards);
    if(state)return state;
    var cards=defaultCards();
    var next={items:cards,activeId:cards[0].id,position:null};
    C.settingsStore.set({workCards:next});
    return next;
    }

    function writeState(state){
    var next=normalizeState(state)||{items:[],activeId:'',position:null};
    C.settingsStore.set({workCards:next});
    return next;
    }

    function activeCard(state){
    if(!state.items.length)return null;
    var card=state.items.find(function(item){return item.id===state.activeId});
    return card||state.items[0];
    }

    function bgClass(card){return'wc-bg-'+(BGS.indexOf(card.bg)>=0?card.bg:'aurora')}
    function isDesktop(){return!!(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches&&window.innerWidth>=900)}

    function chevronUp(){
    return'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"/></svg>';
    }

    function chevronDown(){
    return'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
    }

    function bellIcon(){
    return'<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>';
    }

    function clockTicks(){
    var html='';
    for(var i=0;i<12;i++)html+='<line class="wc-clock-tick" x1="50" y1="7" x2="50" y2="12" transform="rotate('+(i*30)+' 50 50)"/>';
    return html;
    }

    function timeMarkup(card){
    if(!card.showTime)return'';
    if(card.timeMode==='clock'){
    return'<div class="wc-clock-wrap" data-wc-time="clock"><svg class="wc-clock" viewBox="0 0 100 100" aria-hidden="true">'+
    '<circle class="wc-clock-face" cx="50" cy="50" r="46"/>'+clockTicks()+
    '<line class="wc-clock-hand wc-clock-hour" data-wc-hour x1="50" y1="50" x2="50" y2="28"/>'+
    '<line class="wc-clock-hand wc-clock-minute" data-wc-minute x1="50" y1="50" x2="50" y2="18"/>'+
    '<line class="wc-clock-hand wc-clock-second" data-wc-second x1="50" y1="50" x2="50" y2="14"/>'+
    '<circle class="wc-clock-dot" cx="50" cy="50" r="3"/></svg></div>';
    }
    return'<div class="wc-digital" data-wc-time="digital"><span class="wc-digital-time"><span data-wc-hm>--:--</span><span class="wc-digital-sec" data-wc-sec>--</span></span><span class="wc-digital-date" data-wc-date></span></div>';
    }

    function stepsMarkup(card,interactive){
    if(!card.steps.length)return'<div class="wc-no-steps">'+esc(C.t('wcStepEmpty'))+'</div>';
    var visible=card.steps.slice(0,3).map(function(step){
    var tag=interactive?'button':'span';
    var attr=interactive?' type="button" data-wc-step="'+esc(step.id)+'"':'';
    return'<'+tag+' class="wc-step'+(step.done?' is-done':'')+'"'+attr+'>'+
    '<span class="wc-step-check">'+(step.done?C.ICONS.check:'')+'</span>'+
    '<span class="wc-step-text">'+esc(step.text||C.t('wcStepPlaceholder'))+'</span>'+
    '</'+tag+'>';
    }).join('');
    if(card.steps.length>3)visible+='<div class="wc-more">+'+(card.steps.length-3)+'</div>';
    return visible;
    }

    function cardInner(card,total,index,interactive){
    var done=card.steps.filter(function(step){return step.done}).length;
    var progress=card.steps.length?'<span class="wc-progress">'+esc(C.t('wcProgress',{done:done,total:card.steps.length}))+'</span>':'<span class="wc-progress"></span>';
    var alarm=card.alarm&&card.alarm.enabled?'<span class="wc-alarm">'+bellIcon()+esc(card.alarm.time)+'</span>':'';
    return'<div class="wc-card-bg"></div><div class="wc-card-shade"></div><div class="wc-content">'+
    '<div class="wc-top"><div class="wc-meta"><span class="wc-kicker">'+esc(C.t('wcCardCount',{current:index+1,total:total}))+'</span>'+alarm+'</div>'+
    (interactive?'<div class="wc-tools">'+
    '<button class="wc-icon-btn" type="button" data-wc-action="add" title="'+esc(C.t('wcPlusTitle'))+'" aria-label="'+esc(C.t('wcPlusTitle'))+'">'+C.ICONS.plus+'</button>'+
    '<button class="wc-icon-btn" type="button" data-wc-action="edit" title="'+esc(C.t('wcEditCard'))+'" aria-label="'+esc(C.t('wcEditCard'))+'">'+C.ICONS.edit+'</button>'+
    '</div>':'')+'</div>'+
    '<h3 class="wc-title">'+esc(card.title)+'</h3>'+
    (card.note?'<p class="wc-note">'+esc(card.note)+'</p>':'')+
    '<div class="wc-main"><div class="wc-steps">'+stepsMarkup(card,interactive)+'</div>'+timeMarkup(card)+'</div>'+
    '<div class="wc-foot">'+progress+(interactive?'<span class="wc-swipe-hint">'+C.ICONS.back+'<span>'+esc(C.t('wcSwipeHint'))+'</span></span>':'')+'</div>'+
    '</div>';
    }

    function nextMarkup(card,total,index){
    return'<article class="wc-card wc-card--next '+bgClass(card)+'" data-wc-card-id="'+esc(card.id)+'" aria-hidden="true">'+cardInner(card,total,index,false)+'</article>';
    }

    function emptyMarkup(){
    return'<div class="wc-empty-card"><div class="wc-empty-icon">'+C.ICONS.plusBig+'</div>'+
    '<strong>'+esc(C.t('wcEmpty'))+'</strong><p>'+esc(C.t('wcEmptyHint'))+'</p>'+
    '<button class="wc-empty-add" type="button" data-wc-action="add">'+C.ICONS.plus+'<span>'+esc(C.t('wcAddCard'))+'</span></button></div>';
    }

    function applyBackgrounds(state){
    if(!root)return;
    stackEl.querySelectorAll('[data-wc-card-id]').forEach(function(node){
    var card=state.items.find(function(item){return item.id===node.dataset.wcCardId});
    if(!card||!card.image)return;
    var layer=node.querySelector('.wc-card-bg');
    if(layer){
    layer.style.backgroundImage='url("'+card.image.replace(/"/g,'%22')+'")';
    layer.classList.add('wc-card-bg--image');
    }
    });
    }

    function updateTime(){
    if(!root)return;
    var now=new Date();
    root.querySelectorAll('[data-wc-time]').forEach(function(node){
    if(node.dataset.wcTime==='digital'){
    var hm=node.querySelector('[data-wc-hm]');
    var sec=node.querySelector('[data-wc-sec]');
    var date=node.querySelector('[data-wc-date]');
    if(hm)hm.textContent=pad(now.getHours())+':'+pad(now.getMinutes());
    if(sec)sec.textContent=pad(now.getSeconds());
    if(date){
    try{date.textContent=now.toLocaleDateString(undefined,{month:'short',day:'numeric',weekday:'short'})}
    catch(e){date.textContent=now.getMonth()+1+'/'+now.getDate()}
    }
    }else{
    var h=now.getHours()%12;
    var m=now.getMinutes();
    var s=now.getSeconds();
    var hour=node.querySelector('[data-wc-hour]');
    var minute=node.querySelector('[data-wc-minute]');
    var second=node.querySelector('[data-wc-second]');
    if(hour)hour.style.transform='rotate('+((h*30)+(m*0.5))+'deg)';
    if(minute)minute.style.transform='rotate('+(m*6+(s*0.1))+'deg)';
    if(second)second.style.transform='rotate('+(s*6)+'deg)';
    }
    });
    }

    function ringAlarm(card){
    var label=card.alarm&&card.alarm.label?card.alarm.label:card.title;
    var body=document.createElement('div');
    body.className='wc-alarm-modal';
    body.innerHTML='<div class="wc-alarm-modal-time">'+bellIcon()+esc(card.alarm.time)+'</div>'+
    '<div class="wc-alarm-modal-title">'+esc(card.title)+'</div>'+
    '<p>'+esc(label)+'</p>';
    try{
    var AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(AudioCtx){
    if(!alarmAudio||alarmAudio.state==='closed')alarmAudio=new AudioCtx();
    if(alarmAudio.state==='suspended'&&alarmAudio.resume)alarmAudio.resume();
    var start=alarmAudio.currentTime;
    for(var i=0;i<3;i++){
    var osc=alarmAudio.createOscillator();
    var gain=alarmAudio.createGain();
    osc.type='sine';
    osc.frequency.value=880;
    gain.gain.setValueAtTime(0,start+i*0.24);
    gain.gain.linearRampToValueAtTime(.18,start+i*0.24+0.03);
    gain.gain.exponentialRampToValueAtTime(.001,start+i*0.24+0.18);
    osc.connect(gain);
    gain.connect(alarmAudio.destination);
    osc.start(start+i*0.24);
    osc.stop(start+i*0.24+0.2);
    }
    }
    }catch(e){}
    try{
    if(window.Notification&&Notification.permission==='granted')new Notification(C.t('wcAlarmTitle'),{body:label});
    }catch(e){}
    alarmModal=C.openModal({title:C.t('wcAlarmTitle'),body:body,confirmText:C.t('wcAlarmDismiss'),cancelText:'',onConfirm:function(){alarmModal=null;return true}});
    }

    function checkAlarms(){
    var now=new Date();
    var hh=pad(now.getHours())+':'+pad(now.getMinutes());
    var day=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate());
    var state=readState();
    state.items.forEach(function(card){
    if(!card.alarm||!card.alarm.enabled||card.alarm.time!==hh)return;
    var key=day+'|'+card.id+'|'+card.alarm.time;
    if(firedAlarms[key])return;
    firedAlarms[key]=true;
    ringAlarm(card);
    });
    }

    function tick(){
    updateTime();
    checkAlarms();
    }

    function switchCard(delta){
    var state=readState();
    if(state.items.length<2)return;
    var index=state.items.findIndex(function(item){return item.id===state.activeId});
    if(index<0)index=0;
    state.activeId=state.items[(index+delta+state.items.length)%state.items.length].id;
    writeState(state);
    }

    function toggleStep(id){
    var state=readState();
    var card=activeCard(state);
    if(!card)return;
    card.steps=card.steps.map(function(step){return step.id===id?Object.assign({},step,{done:!step.done}):step});
    writeState(state);
    }

    function viewportRect(){
    var vp=document.querySelector('#viewport');
    var r=vp?vp.getBoundingClientRect():null;
    if(!r||r.width<80||r.height<80)return{left:0,top:0,right:window.innerWidth,bottom:window.innerHeight,width:window.innerWidth,height:window.innerHeight};
    return{left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};
    }

    function protectedRects(){
    var list=[];
    var selector='#tabs-bar,#toolbar,#bookmarks,.fuey-floating-dock,.home-logo-img,.home-logo,.search-row,.shortcuts,.home-tools,.home-game,.home-game-panel,.home-game-live,.home-game-body';
    document.querySelectorAll(selector).forEach(function(node){
    if(root&&root.contains(node))return;
    var r=node.getBoundingClientRect();
    if(r.width<3||r.height<3)return;
    list.push({left:r.left-9,top:r.top-9,right:r.right+9,bottom:r.bottom+9});
    });
    return list;
    }

    function overlapArea(a,b){
    var w=Math.min(a.right,b.right)-Math.max(a.left,b.left);
    var h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
    return w>0&&h>0?w*h:0;
    }

    function buildGrid(){
    var vp=viewportRect();
    var cardW=root&&root.offsetWidth?root.offsetWidth:340;
    var cardH=root&&root.offsetHeight?root.offsetHeight:254;
    var gap=12;
    var left=vp.left+12;
    var top=vp.top+12;
    var right=vp.right-12;
    var bottom=vp.bottom-12;
    if(isDesktop()&&left<60&&right-left>=cardW+26)left=60;
    var availW=Math.max(cardW,right-left);
    var availH=Math.max(cardH,bottom-top);
    var cols=Math.max(1,Math.round((availW+gap)/(cardW+gap)));
    var rows=Math.max(1,Math.round((availH+gap)/(cardH+gap)));
    if(cols>1&&((availW-(cols-1)*gap)/cols)<cardW*.9)cols--;
    if(rows>1&&((availH-(rows-1)*gap)/rows)<cardH*.9)rows--;
    var cellW=(availW-(cols-1)*gap)/cols;
    var cellH=(availH-(rows-1)*gap)/rows;
    var slots=[];
    for(var row=0;row<rows;row++){
    for(var col=0;col<cols;col++){
    var x=left+col*(cellW+gap)+(cellW-cardW)/2;
    var y=top+row*(cellH+gap)+(cellH-cardH)/2;
    x=clamp(x,vp.left+4,Math.max(vp.left+4,vp.right-cardW-4));
    y=clamp(y,vp.top+4,Math.max(vp.top+4,vp.bottom-cardH-4));
    slots.push({left:x,top:y,width:cardW,height:cardH,centerX:x+cardW/2,centerY:y+cardH/2,rect:{left:x,top:y,right:x+cardW,bottom:y+cardH}});
    }
    }
    return{viewport:vp,left:left,top:top,right:right,bottom:bottom,cols:cols,rows:rows,cellW:cellW,cellH:cellH,gap:gap,cardW:cardW,cardH:cardH,slots:slots};
    }

    function chooseSlot(grid,desired){
    var protectedList=protectedRects();
    var best=null;
    var bestScore=Infinity;
    grid.slots.forEach(function(slot){
    var overlap=0;
    protectedList.forEach(function(rect){overlap+=overlapArea(slot.rect,rect)});
    var dx=slot.centerX-desired.x;
    var dy=slot.centerY-desired.y;
    var score=(overlap>0?100000000+overlap*1000:0)+(dx*dx+dy*dy);
    if(score<bestScore){bestScore=score;best=slot}
    });
    return best||grid.slots[0];
    }

    function savePosition(grid,slot){
    var state=readState();
    var vp=grid.viewport;
    state.position={
    x:clamp((slot.left+grid.cardW/2-vp.left)/Math.max(1,vp.width),0,1),
    y:clamp((slot.top+grid.cardH/2-vp.top)/Math.max(1,vp.height),0,1)
    };
    writeState(state);
    }

    function applySlot(slot){
    if(!root||!slot)return;
    root.style.left=Math.round(slot.left)+'px';
    root.style.top=Math.round(slot.top)+'px';
    root.style.right='auto';
    root.style.bottom='auto';
    }

    function applyPosition(state){
    if(!root||reposition)return;
    if(!isDesktop()){
    root.classList.remove('is-desktop','is-hovered');
    root.style.left='';
    root.style.top='';
    root.style.right='';
    root.style.bottom='';
    root.classList.add('is-positioned');
    hideGrid();
    return;
    }
    root.classList.add('is-desktop');
    var vp=viewportRect();
    var grid=buildGrid();
    var pos=state&&state.position?state.position:{x:.9,y:.86};
    var desired={x:vp.left+pos.x*vp.width,y:vp.top+pos.y*vp.height};
    var slot=chooseSlot(grid,desired);
    applySlot(slot);
    root.classList.add('is-positioned');
    }

    function hideGrid(){
    if(gridOverlay&&gridOverlay.parentNode)gridOverlay.remove();
    gridOverlay=null;
    gridCells=[];
    }

    function showGrid(){
    hideGrid();
    if(!isDesktop()||!root)return;
    var grid=buildGrid();
    var protectedList=protectedRects();
    gridOverlay=document.createElement('div');
    gridOverlay.className='wc-grid-overlay';
    grid.slots.forEach(function(slot){
    var cell=document.createElement('div');
    cell.className='wc-grid-cell';
    cell.style.left=slot.left+'px';
    cell.style.top=slot.top+'px';
    cell.style.width=grid.cardW+'px';
    cell.style.height=grid.cardH+'px';
    var overlap=0;
    protectedList.forEach(function(rect){overlap+=overlapArea(slot.rect,rect)});
    cell.classList.add(overlap>0?'is-blocked':'is-free');
    gridOverlay.append(cell);
    gridCells.push({node:cell,slot:slot,blocked:overlap>0});
    });
    document.body.append(gridOverlay);
    }

    function updateGridTarget(x,y){
    if(!gridCells.length)return;
    var best=null;
    var bestDist=Infinity;
    gridCells.forEach(function(cell){
    if(cell.blocked)return;
    var dx=cell.slot.centerX-x;
    var dy=cell.slot.centerY-y;
    var distance=dx*dx+dy*dy;
    if(distance<bestDist){bestDist=distance;best=cell}
    });
    gridCells.forEach(function(cell){cell.node.classList.toggle('is-target',cell===best)});
    }

    function startReposition(event){
    cancelHoverHide();
    var rect=root.getBoundingClientRect();
    reposition={id:event.pointerId,startX:event.clientX,startY:event.clientY,left:rect.left,top:rect.top,moved:false};
    root.classList.add('is-hovered');
    try{root.setPointerCapture(event.pointerId)}catch(e){}
    }

    function moveReposition(event){
    if(!reposition||event.pointerId!==reposition.id)return;
    var dx=event.clientX-reposition.startX;
    var dy=event.clientY-reposition.startY;
    if(!reposition.moved&&Math.abs(dx)+Math.abs(dy)<5)return;
    if(!reposition.moved){
    root.classList.add('is-repositioning');
    showGrid();
    }
    reposition.moved=true;
    var left=clamp(reposition.left+dx,0,Math.max(0,window.innerWidth-root.offsetWidth));
    var top=clamp(reposition.top+dy,0,Math.max(0,window.innerHeight-root.offsetHeight));
    root.style.left=left+'px';
    root.style.top=top+'px';
    root.style.right='auto';
    root.style.bottom='auto';
    updateGridTarget(left+root.offsetWidth/2,top+root.offsetHeight/2);
    }

    function endReposition(){
    if(!reposition)return;
    var moved=reposition.moved;
    reposition=null;
    root.classList.remove('is-repositioning');
    if(moved){
    var grid=buildGrid();
    var rect=root.getBoundingClientRect();
    var desired={x:rect.left+rect.width/2,y:rect.top+rect.height/2};
    var slot=chooseSlot(grid,desired);
    applySlot(slot);
    savePosition(grid,slot);
    }
    hideGrid();
    if(!root.matches(':hover'))scheduleHoverHide();
    }

    function startSwipe(event){
    var wrap=stackEl.querySelector('.wc-active-wrap');
    if(!wrap)return;
    swipe={id:event.pointerId,start:event.clientY,dy:0,wrap:wrap};
    wrap.classList.add('is-dragging');
    try{root.setPointerCapture(event.pointerId)}catch(e){}
    }

    function moveSwipe(event){
    if(!swipe||event.pointerId!==swipe.id)return;
    var dy=event.clientY-swipe.start;
    swipe.dy=dy;
    if(dy>0){
    swipe.wrap.style.transform='translateY('+Math.min(88,dy)+'px)';
    swipe.wrap.style.opacity=String(Math.max(.55,1-dy/220));
    }
    }

    function endSwipe(){
    if(!swipe)return;
    var drag=swipe;
    swipe=null;
    drag.wrap.classList.remove('is-dragging');
    if(drag.dy>52){
    drag.wrap.style.transform='translateY(130px)';
    drag.wrap.style.opacity='0';
    setTimeout(function(){if(root)switchCard(1)},150);
    }else{
    drag.wrap.style.transform='';
    drag.wrap.style.opacity='';
    }
    }

    function handleRootDown(event){
    if(event.target.closest('.wc-rail'))return;
    if(event.target.closest('button,a,input,textarea'))return;
    if(!stackEl.querySelector('.wc-active-wrap'))return;
    if(isDesktop()&&event.pointerType==='mouse'){
    event.preventDefault();
    startReposition(event);
    }else if(event.pointerType!=='mouse'){
    event.preventDefault();
    startSwipe(event);
    }
    }

    function handleRootMove(event){
    if(reposition)moveReposition(event);
    else if(swipe)moveSwipe(event);
    }

    function handleRootUp(event){
    if(reposition&&event.pointerId===reposition.id){endReposition();return}
    if(swipe&&event.pointerId===swipe.id)endSwipe();
    }

    function cancelHoverHide(){
    if(hoverTimer){clearTimeout(hoverTimer);hoverTimer=null}
    }

    function scheduleHoverHide(){
    cancelHoverHide();
    hoverTimer=setTimeout(function(){
    hoverTimer=null;
    if(root&&!reposition&&!dial)root.classList.remove('is-hovered');
    },480);
    }

    function handleRootEnter(event){
    if(event.pointerType==='mouse'&&isDesktop()&&root){
    cancelHoverHide();
    root.classList.add('is-hovered');
    }
    }

    function handleRootLeave(event){
    if(!root||reposition||dial)return;
    scheduleHoverHide();
    }

    function handleWheel(event){
    if(!isDesktop()||!root||reposition||dial)return;
    if(!event.target||!event.target.closest('.wc-stack'))return;
    if(Math.abs(event.deltaY)<2)return;
    event.preventDefault();
    if(Date.now()-lastWheel<320)return;
    lastWheel=Date.now();
    switchCard(event.deltaY>0?1:-1);
    }

    function handleRootClick(event){
    var prev=event.target.closest('[data-wc-prev]');
    if(prev){event.preventDefault();event.stopPropagation();switchCard(-1);return}
    var next=event.target.closest('[data-wc-next]');
    if(next){event.preventDefault();event.stopPropagation();switchCard(1);return}
    var action=event.target.closest('[data-wc-action]');
    if(action){
    event.preventDefault();
    event.stopPropagation();
    if(action.dataset.wcAction==='add')openPlus();
    else openSettings();
    return;
    }
    var step=event.target.closest('[data-wc-step]');
    if(step){event.preventDefault();toggleStep(step.dataset.wcStep)}
    }

    function startDial(event){
    if(!isDesktop())return;
    event.preventDefault();
    event.stopPropagation();
    cancelHoverHide();
    dial={id:event.pointerId,lastY:event.clientY,moved:false};
    root.classList.add('is-dialing');
    try{event.currentTarget.setPointerCapture(event.pointerId)}catch(e){}
    }

    function moveDial(event){
    if(!dial||event.pointerId!==dial.id)return;
    var delta=dial.lastY-event.clientY;
    if(Math.abs(delta)>=34){
    dial.moved=true;
    switchCard(delta>0?-1:1);
    dial.lastY=event.clientY;
    }
    }

    function endDial(event){
    if(!dial||event.pointerId!==dial.id)return;
    var moved=dial.moved;
    dial=null;
    if(root)root.classList.remove('is-dialing');
    if(!moved)switchCard(1);
    if(root&&!root.matches(':hover'))scheduleHoverHide();
    }

    function handleResize(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(function(){if(root)applyPosition(readState())},140);
    }

    function render(){
    if(!root||!stackEl)return;
    var state=readState();
    var card=activeCard(state);
    if(!card){
    root.classList.add('is-empty');
    root.classList.remove('is-single');
    stackEl.innerHTML=emptyMarkup();
    applyPosition(state);
    return;
    }
    root.classList.remove('is-empty');
    root.classList.toggle('is-single',state.items.length<2);
    var index=state.items.findIndex(function(item){return item.id===card.id});
    if(index<0)index=0;
    var next=state.items.length>1?state.items[(index+1)%state.items.length]:null;
    var nextIndex=next?(index+1)%state.items.length:index;
    stackEl.innerHTML=(next?nextMarkup(next,state.items.length,nextIndex):'')+
    '<div class="wc-active-wrap"><article class="wc-card wc-card--active '+bgClass(card)+'" data-wc-card-id="'+esc(card.id)+'">'+cardInner(card,state.items.length,index,true)+'</article></div>';
    applyBackgrounds(state);
    updateTime();
    applyPosition(state);
    }

    function syncSteps(box,draft){
    box.querySelectorAll('[data-wc-step-input]').forEach(function(input,index){
    if(draft.steps[index])draft.steps[index].text=input.value;
    });
    }

    function renderSteps(box,draft){
    if(!draft.steps.length){
    box.innerHTML='<p class="wc-muted">'+esc(C.t('wcStepEmpty'))+'</p>';
    return;
    }
    box.innerHTML=draft.steps.map(function(step,index){
    return'<div class="wc-step-row"><input class="input" data-wc-step-input value="'+esc(step.text)+'" maxlength="80" placeholder="'+esc(C.t('wcStepPlaceholder'))+'"><button class="wc-row-del" type="button" data-wc-remove-step="'+index+'" title="'+esc(C.t('delete'))+'" aria-label="'+esc(C.t('delete'))+'">'+C.ICONS.trash+'</button></div>';
    }).join('');
    }

    function openPlus(){
    var state=readState();
    var card=activeCard(state);
    if(!card){openCardEditor(null);return}
    var draft=clone(card);
    var body=document.createElement('div');
    body.className='wc-panel';
    body.innerHTML='<section class="wc-panel-section"><h4>'+esc(C.t('wcWorkflow'))+'</h4><p>'+esc(C.t('wcWorkflowHint'))+'</p>'+
    '<div class="wc-edit-steps" data-wc-steps></div>'+
    '<div class="wc-panel-actions"><button class="btn" type="button" data-wc-add-step>'+C.ICONS.plus+'<span>'+esc(C.t('wcAddStep'))+'</span></button></div></section>'+
    '<section class="wc-panel-section"><h4>'+esc(C.t('wcBackground'))+'</h4><p>'+esc(C.t('wcBackgroundHint'))+'</p>'+
    '<div class="wc-bg-preview" data-wc-preview></div>'+
    '<div class="wc-bg-grid">'+BGS.map(function(id){return'<button class="wc-bg-swatch wc-bg-'+id+'" type="button" data-wc-bg="'+id+'" aria-label="'+id+'"></button>'}).join('')+'</div>'+
    '<div class="wc-panel-actions"><button class="btn" type="button" data-wc-upload>'+esc(C.t('wcUploadImage'))+'</button><button class="btn" type="button" data-wc-clear-bg>'+esc(C.t('wcClearBackground'))+'</button></div>'+
    '<input type="file" accept="image/*" data-wc-file hidden></section>'+
    '<section class="wc-panel-section"><h4>'+esc(C.t('wcAddCard'))+'</h4><p>'+esc(C.t('wcAddCardHint'))+'</p>'+
    '<div class="wc-panel-actions"><button class="btn btn--primary" type="button" data-wc-new-card>'+C.ICONS.plus+'<span>'+esc(C.t('wcAddCard'))+'</span></button></div></section>';
    var stepsBox=body.querySelector('[data-wc-steps]');
    var preview=body.querySelector('[data-wc-preview]');
    var fileInput=body.querySelector('[data-wc-file]');

    function updatePreview(){
    preview.className='wc-bg-preview wc-bg-'+(draft.image?'none':draft.bg);
    preview.style.backgroundImage=draft.image?'url("'+draft.image.replace(/"/g,'%22')+'")':'';
    body.querySelectorAll('[data-wc-bg]').forEach(function(button){
    button.classList.toggle('is-active',!draft.image&&button.dataset.wcBg===draft.bg);
    });
    }

    function commit(){
    syncSteps(stepsBox,draft);
    draft.steps=draft.steps.filter(function(step){return String(step.text||'').trim()});
    var current=readState();
    var index=current.items.findIndex(function(item){return item.id===draft.id});
    if(index>=0)current.items[index]=normalizeCard(draft);
    writeState(current);
    }

    stepsBox.addEventListener('click',function(event){
    var button=event.target.closest('[data-wc-remove-step]');
    if(!button)return;
    syncSteps(stepsBox,draft);
    draft.steps.splice(parseInt(button.dataset.wcRemoveStep,10),1);
    renderSteps(stepsBox,draft);
    });
    body.querySelector('[data-wc-add-step]').addEventListener('click',function(){
    syncSteps(stepsBox,draft);
    draft.steps.push({id:makeId(),text:'',done:false});
    renderSteps(stepsBox,draft);
    var inputs=stepsBox.querySelectorAll('[data-wc-step-input]');
    if(inputs.length)inputs[inputs.length-1].focus();
    });
    body.querySelectorAll('[data-wc-bg]').forEach(function(button){
    button.addEventListener('click',function(){
    draft.bg=button.dataset.wcBg;
    draft.image='';
    updatePreview();
    });
    });
    body.querySelector('[data-wc-upload]').addEventListener('click',function(){fileInput.click()});
    body.querySelector('[data-wc-clear-bg]').addEventListener('click',function(){
    draft.image='';
    updatePreview();
    });
    fileInput.addEventListener('change',function(){
    var file=fileInput.files&&fileInput.files[0];
    if(!file)return;
    if(file.size>8*1024*1024){C.toast(C.t('wcImageTooLarge'),'error');fileInput.value='';return}
    C.compressImage(file,1280,.82).then(function(data){
    draft.image=data;
    updatePreview();
    fileInput.value='';
    },function(){
    C.toast(C.t('wcUploadFail'),'error');
    fileInput.value='';
    });
    });
    renderSteps(stepsBox,draft);
    updatePreview();
    var modal=C.openModal({title:C.t('wcPlusTitle'),body:body,confirmText:C.t('save'),onConfirm:function(){commit();return true}});
    body.querySelector('[data-wc-new-card]').addEventListener('click',function(){
    commit();
    modal.close();
    setTimeout(function(){openCardEditor(null)},180);
    });
    }

    function openCardEditor(card){
    var item=card?clone(card):makeDefaultCard(0);
    if(!card)item.title=C.t('wcNewCardTitle');
    var body=document.createElement('div');
    body.className='wc-editor';
    body.innerHTML='<label class="wc-editor-field"><span>'+esc(C.t('wcTitle'))+'</span><input class="input" data-wc-title maxlength="48" value="'+esc(item.title)+'" placeholder="'+esc(C.t('wcTitlePlaceholder'))+'"></label>'+
    '<label class="wc-editor-field"><span>'+esc(C.t('wcNote'))+'</span><textarea class="input" data-wc-note rows="3" maxlength="180" placeholder="'+esc(C.t('wcNotePlaceholder'))+'">'+esc(item.note)+'</textarea></label>'+
    '<section class="wc-panel-section"><h4>'+esc(C.t('wcStyle'))+'</h4>'+
    '<label class="wc-check-row"><input type="checkbox" data-wc-show-time '+(item.showTime?'checked':'')+'><span>'+esc(C.t('wcShowTime'))+'</span></label>'+
    '<div class="wc-time-field" data-wc-time-field><span>'+esc(C.t('wcTimeMode'))+'</span><div data-wc-time-slot></div></div></section>'+
    '<section class="wc-panel-section"><h4>'+esc(C.t('wcAlarm'))+'</h4>'+
    '<label class="wc-check-row"><input type="checkbox" data-wc-alarm-enabled '+(item.alarm.enabled?'checked':'')+'><span>'+esc(C.t('wcAlarmEnable'))+'</span></label>'+
    '<div class="wc-alarm-fields" data-wc-alarm-fields><label class="wc-editor-field"><span>'+esc(C.t('wcAlarmTime'))+'</span><input class="input" type="time" data-wc-alarm-time value="'+esc(item.alarm.time)+'"></label>'+
    '<label class="wc-editor-field"><span>'+esc(C.t('wcAlarmLabel'))+'</span><input class="input" data-wc-alarm-label maxlength="60" value="'+esc(item.alarm.label)+'" placeholder="'+esc(C.t('wcAlarmLabelPlaceholder'))+'"></label></div></section>'+
    '<div class="wc-editor-actions">'+
    (card?'<button class="wc-reset-btn" type="button" data-wc-reset>'+C.ICONS.refresh+'<span>'+esc(C.t('wcReset'))+'</span></button>':'')+
    (card?'<button class="wc-delete-btn" type="button" data-wc-delete>'+C.ICONS.trash+'<span>'+esc(C.t('wcDeleteCard'))+'</span></button>':'')+
    '</div>';
    var titleInput=body.querySelector('[data-wc-title]');
    var noteInput=body.querySelector('[data-wc-note]');
    var showInput=body.querySelector('[data-wc-show-time]');
    var timeField=body.querySelector('[data-wc-time-field]');
    var timeSlot=body.querySelector('[data-wc-time-slot]');
    var alarmEnabled=body.querySelector('[data-wc-alarm-enabled]');
    var alarmFields=body.querySelector('[data-wc-alarm-fields]');
    var alarmTime=body.querySelector('[data-wc-alarm-time]');
    var alarmLabel=body.querySelector('[data-wc-alarm-label]');
    var timeSelect=C.createSelect({
    value:item.timeMode,
    items:[{value:'digital',label:C.t('wcTimeDigital')},{value:'clock',label:C.t('wcTimeClock')}],
    width:'100%',
    zIndex:1600,
    onChange:function(value){item.timeMode=value}
    });
    timeSlot.append(timeSelect.el);
    function syncTimeField(){timeField.style.display=showInput.checked?'':'none'}
    function syncAlarmFields(){alarmFields.style.display=alarmEnabled.checked?'':'none'}
    showInput.addEventListener('change',syncTimeField);
    alarmEnabled.addEventListener('change',syncAlarmFields);
    syncTimeField();
    syncAlarmFields();
    var modal=C.openModal({title:card?C.t('wcEditCard'):C.t('wcAddCard'),body:body,confirmText:C.t('save'),onConfirm:function(){
    var current=readState();
    item.title=titleInput.value.trim()||C.t('wcNewCardTitle');
    item.note=noteInput.value.trim();
    item.showTime=showInput.checked;
    item.timeMode=timeSelect.getValue();
    item.alarm={enabled:alarmEnabled.checked,time:alarmTime.value||'09:00',label:alarmLabel.value.trim()};
    item=normalizeCard(item);
    if(card){
    current.items=current.items.map(function(existing){return existing.id===item.id?item:existing});
    }else{
    current.items=current.items.concat([item]);
    }
    current.activeId=item.id;
    writeState(current);
    C.toast(C.t('wcSaved'));
    }});
    var deleteButton=body.querySelector('[data-wc-delete]');
    if(deleteButton){
    deleteButton.addEventListener('click',function(){
    C.confirmDialog(C.t('wcDeleteConfirm'),function(){
    var current=readState();
    current.items=current.items.filter(function(existing){return existing.id!==item.id});
    if(current.activeId===item.id)current.activeId=current.items[0]?current.items[0].id:'';
    writeState(current);
    modal.close();
    C.toast(C.t('wcDeleted'));
    },{danger:true,title:C.t('wcDeleteCard'),confirmText:C.t('delete')});
    });
    }
    var resetButton=body.querySelector('[data-wc-reset]');
    if(resetButton){
    resetButton.addEventListener('click',function(){
    C.confirmDialog(C.t('wcResetConfirm'),function(){
    var current=readState();
    var fresh=makeDefaultCard(0);
    fresh.id=item.id;
    fresh.createdAt=item.createdAt;
    current.items=current.items.map(function(existing){return existing.id===item.id?fresh:existing});
    current.activeId=fresh.id;
    writeState(current);
    modal.close();
    C.toast(C.t('wcRestored'));
    },{danger:true,title:C.t('wcReset'),confirmText:C.t('wcReset')});
    });
    }
    }

    function openSettings(){
    var state=readState();
    openCardEditor(activeCard(state));
    }

    function ensureStyle(){
    if(document.getElementById(STYLE_ID))return;
    var style=document.createElement('style');
    style.id=STYLE_ID;
    style.textContent=`
@property --wc-angle{syntax:"<angle>";initial-value:0deg;inherits:false}
.wc-root{position:absolute;right:max(20px,env(safe-area-inset-right));bottom:calc(22px + env(safe-area-inset-bottom));width:min(340px,calc(100vw - 32px));pointer-events:none;z-index:1;font-family:var(--font-family);opacity:0;transition:opacity .16s ease}
.wc-root.is-positioned{opacity:1}
.wc-stack{position:relative;height:254px;pointer-events:auto;touch-action:none;user-select:none}
.wc-root.is-empty .wc-stack{height:224px}
.wc-card{position:absolute;left:0;right:0;bottom:22px;height:224px;border-radius:20px;overflow:hidden;box-shadow:0 24px 48px rgba(0,0,0,.34),0 6px 18px rgba(0,0,0,.22)}
.wc-card--next{bottom:2px;height:220px;transform:scale(.955);transform-origin:50% 100%;opacity:.78;filter:saturate(.82);z-index:1;pointer-events:none}
.wc-active-wrap{position:absolute;left:0;right:0;bottom:22px;height:228px;padding:2px;border-radius:22px;z-index:3;isolation:isolate;transition:transform .18s ease,opacity .18s ease;will-change:transform;background:conic-gradient(from var(--wc-angle),#ff5f6d,#ffc371,#47e5bc,#4facfe,#b06ab3,#ff5f6d);animation:wc-angle-spin 6s linear infinite;box-shadow:0 0 0 1px rgba(255,255,255,.1),0 0 24px rgba(255,95,109,.2),0 0 44px rgba(79,172,254,.16)}
.wc-root.is-repositioning .wc-active-wrap{box-shadow:0 0 0 1px rgba(255,255,255,.28),0 0 30px rgba(255,95,109,.42),0 0 58px rgba(79,172,254,.32)}
.wc-active-wrap.is-dragging{transition:none}
.wc-card--active{position:relative;z-index:1;width:100%;height:100%;border-radius:20px;overflow:hidden}
.wc-card-bg{position:absolute;inset:0;background-size:cover;background-position:center;transform:scale(1.02)}
.wc-card-bg--image{filter:saturate(.96)}
.wc-card-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,12,24,.08),rgba(8,12,24,.3) 38%,rgba(8,12,24,.78))}
.wc-content{position:relative;z-index:1;height:100%;padding:15px 16px 11px;display:flex;flex-direction:column;color:#fff;text-shadow:0 1px 12px rgba(0,0,0,.28)}
.wc-top{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:28px}
.wc-meta{display:flex;align-items:center;gap:6px;min-width:0}
.wc-kicker{font-size:calc(10px * var(--font-scale));letter-spacing:.03em;color:rgba(255,255,255,.68);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wc-alarm{display:inline-flex;align-items:center;gap:3px;height:19px;padding:0 6px;border:1px solid rgba(255,255,255,.22);border-radius:999px;background:rgba(255,255,255,.13);color:rgba(255,255,255,.9);font-size:calc(9.5px * var(--font-scale));white-space:nowrap;flex:none}
.wc-alarm svg{width:10px;height:10px}
.wc-tools{display:flex;gap:6px;flex:none}
.wc-icon-btn{width:28px;height:28px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.24);border-radius:9px;background:rgba(255,255,255,.14);color:#fff;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background .15s ease,border-color .15s ease,transform .15s ease}
.wc-icon-btn:hover{background:rgba(255,255,255,.24);border-color:rgba(255,255,255,.5);transform:translateY(-1px)}
.wc-icon-btn svg{width:14px;height:14px}
.wc-title{margin-top:7px;font-size:calc(18px * var(--font-scale));line-height:1.22;font-weight:650;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wc-note{margin-top:4px;font-size:calc(11.5px * var(--font-scale));line-height:1.45;color:rgba(255,255,255,.72);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wc-main{display:flex;align-items:flex-end;gap:10px;flex:1;min-height:0;margin-top:8px}
.wc-steps{flex:1;min-width:0;display:grid;gap:2px;align-content:start;max-height:78px;overflow:hidden}
.wc-step{display:flex;align-items:center;gap:7px;min-height:23px;text-align:left;color:rgba(255,255,255,.92);font-size:calc(11.5px * var(--font-scale));line-height:1.25;border-radius:6px}
button.wc-step:hover{background:rgba(255,255,255,.08)}
.wc-step-check{width:14px;height:14px;flex:none;display:grid;place-items:center;border:1.5px solid rgba(255,255,255,.48);border-radius:50%;font-size:9px}
.wc-step-check svg{width:9px;height:9px}
.wc-step.is-done .wc-step-check{background:#fff;border-color:#fff;color:#1a2235}
.wc-step.is-done .wc-step-text{text-decoration:line-through;opacity:.56}
.wc-step-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wc-more{font-size:calc(10px * var(--font-scale));color:rgba(255,255,255,.52);padding-left:21px}
.wc-no-steps{font-size:calc(10.5px * var(--font-scale));color:rgba(255,255,255,.55);line-height:1.5}
.wc-digital{width:96px;flex:none;display:grid;gap:1px;text-align:right;justify-items:end;padding-bottom:2px}
.wc-digital-time{display:flex;align-items:flex-start;gap:3px;font-variant-numeric:tabular-nums;line-height:1}
.wc-digital-time>[data-wc-hm]{font-size:calc(27px * var(--font-scale));font-weight:650;letter-spacing:-.04em}
.wc-digital-sec{font-size:calc(12px * var(--font-scale));font-weight:500;color:rgba(255,255,255,.6);padding-top:2px}
.wc-digital-date{font-size:calc(9.5px * var(--font-scale));color:rgba(255,255,255,.6);white-space:nowrap}
.wc-clock-wrap{width:78px;height:78px;flex:none;padding-bottom:1px}
.wc-clock{width:100%;height:100%;overflow:visible}
.wc-clock-face{fill:rgba(10,16,30,.22);stroke:rgba(255,255,255,.34);stroke-width:1.4}
.wc-clock-tick{stroke:rgba(255,255,255,.55);stroke-width:1.3;stroke-linecap:round}
.wc-clock-hand{stroke:#fff;stroke-linecap:round;transform-box:view-box;transform-origin:50px 50px;will-change:transform}
.wc-clock-hour{stroke-width:3.6}
.wc-clock-minute{stroke-width:2.2}
.wc-clock-second{stroke:#ffb3c1;stroke-width:1.1}
.wc-clock-dot{fill:#fff}
.wc-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;color:rgba(255,255,255,.58);font-size:calc(9.5px * var(--font-scale));white-space:nowrap;overflow:hidden}
.wc-progress{overflow:hidden;text-overflow:ellipsis}
.wc-swipe-hint{display:inline-flex;align-items:center;gap:4px;flex:none;color:rgba(255,255,255,.5);max-width:58%}
.wc-swipe-hint svg{width:11px;height:11px;flex:none;transform:rotate(-90deg)}
.wc-swipe-hint span{overflow:hidden;text-overflow:ellipsis}
.wc-hover-bridge{position:absolute;right:100%;top:50%;width:60px;height:160px;transform:translateY(-50%);clip-path:polygon(100% 50%,0 0,0 100%);z-index:7;pointer-events:none;background:transparent}
.wc-root.is-desktop.is-hovered .wc-hover-bridge,.wc-root.is-desktop.is-repositioning .wc-hover-bridge,.wc-root.is-desktop.is-dialing .wc-hover-bridge{pointer-events:auto}
.wc-rail{position:absolute;left:-46px;top:50%;transform:translateY(-50%);display:none;flex-direction:column;gap:8px;z-index:8;pointer-events:auto}
.wc-root.is-desktop.is-hovered .wc-rail,.wc-root.is-desktop.is-repositioning .wc-rail,.wc-root.is-desktop.is-dialing .wc-rail{display:flex}
.wc-root.is-single .wc-rail{display:none!important}
.wc-rail-btn,.wc-dial{width:32px;border:1px solid rgba(255,255,255,.26);background:rgba(20,24,38,.58);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.25);transition:background .15s ease,border-color .15s ease,transform .15s ease}
.wc-rail-btn{height:32px;display:grid;place-items:center;border-radius:10px}
.wc-rail-btn:hover{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.5);transform:translateX(-2px)}
.wc-rail-btn svg{width:15px;height:15px}
.wc-dial{height:32px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:50%;cursor:grab;touch-action:none}
.wc-dial:active{cursor:grabbing}
.wc-dial span{width:11px;height:1.5px;border-radius:999px;background:rgba(255,255,255,.72);pointer-events:none}
.wc-dial:hover{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.5)}
.wc-empty-card{position:relative;height:224px;pointer-events:auto;padding:14px 16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;color:#fff;border:1px solid rgba(255,255,255,.26);border-radius:20px;background:linear-gradient(145deg,rgba(24,32,58,.96),rgba(12,18,32,.98));box-shadow:0 24px 48px rgba(0,0,0,.32);text-align:center}
.wc-empty-icon{width:44px;height:44px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.24);border-radius:14px;background:rgba(255,255,255,.1);color:rgba(255,255,255,.78)}
.wc-empty-card>strong{font-size:calc(14px * var(--font-scale));font-weight:600;margin-top:3px}
.wc-empty-card>p{font-size:calc(10.5px * var(--font-scale));line-height:1.5;color:rgba(255,255,255,.58);max-width:230px}
.wc-empty-add{display:inline-flex;align-items:center;gap:6px;height:31px;margin-top:5px;padding:0 12px;border:1px solid rgba(255,255,255,.3);border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font-size:calc(11px * var(--font-scale))}
.wc-empty-add:hover{background:rgba(255,255,255,.24)}
.wc-empty-add svg{width:13px;height:13px}
.wc-bg-aurora .wc-card-bg,.wc-bg-aurora.wc-bg-preview,.wc-bg-swatch.wc-bg-aurora{background-image:linear-gradient(135deg,#0f2027,#2c5364 38%,#7b2ff7 72%,#f107a3)}
.wc-bg-ocean .wc-card-bg,.wc-bg-ocean.wc-bg-preview,.wc-bg-swatch.wc-bg-ocean{background-image:linear-gradient(135deg,#021b2d,#075e6e 42%,#0b9a8c 72%,#36d1dc)}
.wc-bg-dusk .wc-card-bg,.wc-bg-dusk.wc-bg-preview,.wc-bg-swatch.wc-bg-dusk{background-image:linear-gradient(135deg,#1b1035,#3b2a76 42%,#7b4fb5 72%,#c56cd6)}
.wc-bg-forest .wc-card-bg,.wc-bg-forest.wc-bg-preview,.wc-bg-swatch.wc-bg-forest{background-image:linear-gradient(135deg,#071b13,#124b34 42%,#2d7a4f 72%,#86b36a)}
.wc-bg-ember .wc-card-bg,.wc-bg-ember.wc-bg-preview,.wc-bg-swatch.wc-bg-ember{background-image:linear-gradient(135deg,#2a0b0b,#6b1f1f 42%,#b33a1f 72%,#e8a33d)}
.wc-bg-midnight .wc-card-bg,.wc-bg-midnight.wc-bg-preview,.wc-bg-swatch.wc-bg-midnight{background-image:linear-gradient(135deg,#05070f,#131d38 42%,#263b63 72%,#4d6b9e)}
.wc-grid-overlay{position:fixed;inset:0;z-index:45;pointer-events:none;background:rgba(0,0,0,.05)}
.wc-grid-cell{position:absolute;border:1px dashed rgba(255,255,255,.32);border-radius:18px;background:rgba(255,255,255,.035);transition:border-color .12s ease,background .12s ease,box-shadow .12s ease}
.wc-grid-cell.is-blocked{border-color:rgba(255,90,90,.34);background:rgba(255,90,90,.035)}
.wc-grid-cell.is-target{border-color:#6cd4ff;background:rgba(96,190,255,.14);box-shadow:0 0 0 2px rgba(108,212,255,.26)}
.wc-panel{display:grid;gap:14px}
.wc-panel-section{padding:13px 14px;border:1px solid var(--border);border-radius:13px;background:var(--bg-elev)}
.wc-panel-section h4{font-size:calc(13px * var(--font-scale));font-weight:600;color:var(--text)}
.wc-panel-section p{margin-top:4px;font-size:calc(11.5px * var(--font-scale));line-height:1.55;color:var(--text-dim)}
.wc-panel-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.wc-panel-actions .btn{height:34px;padding:0 12px;font-size:calc(11.5px * var(--font-scale));gap:5px}
.wc-panel-actions .btn svg{width:13px;height:13px}
.wc-edit-steps{display:grid;gap:6px;margin-top:10px}
.wc-step-row{display:flex;align-items:center;gap:6px}
.wc-step-row .input{flex:1;min-width:0;height:34px;font-size:calc(12px * var(--font-scale))}
.wc-row-del{width:34px;height:34px;flex:none;display:grid;place-items:center;border:1px solid var(--border);border-radius:8px;color:var(--text-faint)}
.wc-row-del:hover{color:var(--danger);border-color:var(--danger)}
.wc-row-del svg{width:13px;height:13px}
.wc-muted{font-size:calc(11.5px * var(--font-scale));color:var(--text-faint);line-height:1.5}
.wc-bg-preview{height:78px;margin-top:10px;border:1px solid var(--border);border-radius:10px;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.wc-bg-grid{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}
.wc-bg-swatch{width:46px;height:36px;border:2px solid transparent;border-radius:9px;background-size:cover;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);transition:border-color .15s ease,transform .15s ease}
.wc-bg-swatch:hover{transform:translateY(-1px)}
.wc-bg-swatch.is-active{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft)}
.wc-editor{display:grid;gap:14px}
.wc-editor-field{display:grid;gap:7px}
.wc-editor-field>span{font-size:calc(12.5px * var(--font-scale));color:var(--text-dim);font-weight:500}
.wc-editor textarea.input{min-height:76px;resize:vertical}
.wc-check-row{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:calc(12.5px * var(--font-scale));color:var(--text)}
.wc-check-row input{width:16px;height:16px;accent-color:var(--accent)}
.wc-time-field{display:grid;gap:7px;margin-top:11px}
.wc-time-field>span{font-size:calc(12px * var(--font-scale));color:var(--text-dim)}
.wc-time-field .select{width:100%}
.wc-alarm-fields{display:grid;gap:12px;margin-top:12px}
.wc-editor-actions{display:grid;gap:8px}
.wc-reset-btn,.wc-delete-btn{display:flex;align-items:center;justify-content:center;gap:7px;height:40px;border-radius:10px;font-size:calc(12.5px * var(--font-scale))}
.wc-reset-btn{border:1px solid var(--border);background:var(--bg-elev);color:var(--text-dim)}
.wc-reset-btn:hover{color:var(--accent);border-color:var(--accent)}
.wc-reset-btn svg{width:14px;height:14px}
.wc-delete-btn{border:1px solid color-mix(in srgb,var(--danger) 40%,var(--border));background:color-mix(in srgb,var(--danger) 8%,transparent);color:var(--danger)}
.wc-delete-btn:hover{background:color-mix(in srgb,var(--danger) 15%,transparent)}
.wc-delete-btn svg{width:14px;height:14px}
.wc-alarm-modal{display:grid;gap:8px;text-align:center;padding:4px 0}
.wc-alarm-modal-time{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:calc(30px * var(--font-scale));font-weight:650;color:var(--accent);font-variant-numeric:tabular-nums}
.wc-alarm-modal-time svg{width:20px;height:20px}
.wc-alarm-modal-title{font-size:calc(15px * var(--font-scale));font-weight:600;color:var(--text)}
.wc-alarm-modal p{font-size:calc(12.5px * var(--font-scale));line-height:1.6;color:var(--text-dim);user-select:text}
@keyframes wc-angle-spin{to{--wc-angle:360deg}}
@media (max-width:899px),(hover:none){
.wc-root{left:50%;right:auto;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));width:min(340px,calc(100vw - 20px))}
.wc-root.is-empty .wc-stack{height:214px}
.wc-stack{height:246px}
.wc-card{height:214px;bottom:20px}
.wc-card--next{height:210px;bottom:2px}
.wc-active-wrap{height:218px;bottom:22px}
.wc-content{padding:14px 14px 10px}
.wc-title{font-size:calc(16.5px * var(--font-scale))}
.wc-empty-card{height:214px}
.wc-digital-time>[data-wc-hm]{font-size:calc(24px * var(--font-scale))}
.wc-clock-wrap{width:70px;height:70px}
.wc-rail{display:none!important}
}
@media (prefers-reduced-motion:reduce){
.wc-active-wrap{animation:none}
.wc-active-wrap{transition:none}
}
`;
    document.head.append(style);
    }

    function buildRail(){
    railEl=document.createElement('div');
    railEl.className='wc-rail';
    railEl.innerHTML='<button class="wc-rail-btn" type="button" data-wc-prev title="'+esc(C.t('wcPrev'))+'" aria-label="'+esc(C.t('wcPrev'))+'">'+chevronUp()+'</button>'+
    '<button class="wc-dial" type="button" data-wc-dial title="'+esc(C.t('wcQuickSwitch'))+'" aria-label="'+esc(C.t('wcQuickSwitch'))+'"><span></span><span></span><span></span></button>'+
    '<button class="wc-rail-btn" type="button" data-wc-next title="'+esc(C.t('wcNext'))+'" aria-label="'+esc(C.t('wcNext'))+'">'+chevronDown()+'</button>';
    var dialBtn=railEl.querySelector('[data-wc-dial]');
    dialBtn.addEventListener('pointerdown',startDial);
    dialBtn.addEventListener('pointermove',moveDial);
    dialBtn.addEventListener('pointerup',endDial);
    dialBtn.addEventListener('pointercancel',endDial);
    dialBtn.addEventListener('click',function(event){event.preventDefault();event.stopPropagation()});
    railEl.addEventListener('pointerenter',function(){
    cancelHoverHide();
    if(root)root.classList.add('is-hovered');
    });
    railEl.addEventListener('pointerleave',function(){
    if(!reposition&&!dial)scheduleHoverHide();
    });
    return railEl;
    }

    function ensureRoot(){
    if(root)return root;
    root=document.createElement('div');
    root.className='wc-root';
    stackEl=document.createElement('div');
    stackEl.className='wc-stack';
    var bridge=document.createElement('div');
    bridge.className='wc-hover-bridge';
    bridge.setAttribute('aria-hidden','true');
    root.append(stackEl,buildRail(),bridge);
    root.addEventListener('click',handleRootClick);
    root.addEventListener('pointerdown',handleRootDown);
    root.addEventListener('pointermove',handleRootMove);
    root.addEventListener('pointerup',handleRootUp);
    root.addEventListener('pointercancel',handleRootUp);
    root.addEventListener('pointerenter',handleRootEnter);
    root.addEventListener('pointerleave',handleRootLeave);
    root.addEventListener('wheel',handleWheel,{passive:false});
    return root;
    }

    function activate(){
    if(!C)return;
    ensureStyle();
    ensureRoot();
    root.setAttribute('aria-label',C.t('pluginWorkCards'));
    if(!unsub){
    readState();
    unsub=C.settingsStore.subscribe(function(){render()});
    }
    if(!homeUnsub&&window.FueyHome&&window.FueyHome.onChange)homeUnsub=window.FueyHome.onChange(function(visible){if(visible)setTimeout(function(){if(root)applyPosition(readState())},0)});
    window.addEventListener('resize',handleResize);
    if(window.FueyHome)window.FueyHome.add(WIDGET_ID,root,{order:20});
    else if(root.parentNode!==document.body)document.body.append(root);
    if(!ticker)ticker=setInterval(tick,1000);
    render();
    }

    function deactivate(){
    if(unsub){unsub();unsub=null}
    if(homeUnsub){homeUnsub();homeUnsub=null}
    if(ticker){clearInterval(ticker);ticker=null}
    clearTimeout(resizeTimer);
    cancelHoverHide();
    window.removeEventListener('resize',handleResize);
    if(alarmModal){try{alarmModal.close()}catch(e){}alarmModal=null}
    try{if(alarmAudio&&alarmAudio.close)alarmAudio.close()}catch(e){}
    alarmAudio=null;
    hideGrid();
    swipe=null;
    reposition=null;
    dial=null;
    if(window.FueyHome&&window.FueyHome.has(WIDGET_ID))window.FueyHome.remove(WIDGET_ID);
    if(root&&root.parentNode)root.remove();
    root=null;
    stackEl=null;
    railEl=null;
    var style=document.getElementById(STYLE_ID);
    if(style)style.remove();
    }

    window.FueyWorkCards={openSettings:openSettings,openPlus:openPlus};
    window.FueyPlugins.register('work-cards',{activate:activate,deactivate:deactivate});
    })();
