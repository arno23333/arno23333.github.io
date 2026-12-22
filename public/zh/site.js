(function(){
  var $=function(s,r){return (r||document).querySelectorAll(s)},d=document,root=d.documentElement;
  // 12-07：小哲 iPhone 微信里，固定背景的照片和浮现的照片出不来（Chrome 正常）。微信、夸克、UC、Instagram 这类 App 自带的浏览器里，
  // 不做固定背景和浮现动画，照片直接出；加 ?debug=1 在页面底下列出没出来的图和报错，给 iPhone 上自查用
  var errs=[];addEventListener('error',function(e){errs.push((e.message||'')+' '+((e.target&&(e.target.currentSrc||e.target.src))||''))},true);
  // 名单认不全，所以再加一条通用的：iPhone 上身份里没有 Safari 的、安卓上带 wv 或 Version/4.0 的，都是别的 App 里嵌的网页
  var ua=navigator.userAgent,inApp=/MicroMessenger|QQ\/|Quark|UCBrowser|UCWEB|Weibo|DingTalk|AlipayClient|Instagram|FBAN|FBAV|Line\/|Snapchat|TikTok|BytedanceWebview|aweme|XiaoHongShu|discover|baiduboxapp/i.test(ua)||(/iPhone|iPad|iPod/.test(ua)&&!/Safari\//.test(ua))||/; wv\)|Version\/4\.0 Chrome\//.test(ua),hasIO='IntersectionObserver' in window,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(inApp)root.classList.add('inapp');
  // 一个功能坏了只停它自己，不连累后面的菜单和表单
  function part(f){try{f()}catch(e){errs.push(String(e&&e.message||e))}}
  // 没有观察器的老浏览器：当作全都看得见，影片、背景图照样加载
  var IO=window.IntersectionObserver||function(cb){this.observe=function(el){cb([{isIntersecting:true,target:el,boundingClientRect:el.getBoundingClientRect()}])};this.unobserve=this.disconnect=function(){}};
  // 滚动浮现：页面默认全看得见。观察器第一次回话、说某块还在屏幕下面，才先把它藏起来（.wait），滚到再放出来；
  // 停下来 0.4 秒还没放出来的由 sweep 兜底。这样脚本没下来、报错、观察器不回话，都只是没有动画，不会空一片（2026-12-22 改，原来是默认全藏、等脚本来放）
  var hid=[];
  function show(el){el.classList.remove('wait');el.classList.add('in');var k=hid.indexOf(el);if(k>-1)hid.splice(k,1);if(io)io.unobserve(el)}
  function sweep(){hid.slice().forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight*.9)show(el)})}
  var io=hasIO&&!inApp&&!still?new IO(function(es){es.forEach(function(e){var el=e.target;
    if(e.isIntersecting)show(el);else if(!el.dataset.rv){el.dataset.rv='1';if(e.boundingClientRect.top>=innerHeight){el.classList.add('wait');hid.push(el)}}})},{threshold:.12}):null;
  if(io)$('.rv,.rvx,.sgrid figure').forEach(function(el){io.observe(el)});
  var swt;addEventListener('scroll',function(){clearTimeout(swt);if(hid.length)swt=setTimeout(sweep,400)},{passive:true});
  // 手机菜单：打开后焦点进菜单，关上回到原来的按钮，键盘和读屏不会掉到菜单后面去
  part(function(){var menu=d.querySelector('.menu'),mx=d.querySelector('.mx'),from=null;if(!menu)return;
    function setMenu(open){if(root.classList.contains('mo')===open)return;root.classList.toggle('mo',open);menu.setAttribute('aria-hidden',open?'false':'true');$('.mb').forEach(function(b){b.setAttribute('aria-expanded',open?'true':'false')});
      if(open){from=d.activeElement;if(mx)setTimeout(function(){mx.focus()},60)}else if(from&&from.focus)from.focus()}
    $('.mb').forEach(function(b){b.addEventListener('click',function(){setMenu(true)})});
    $('.mx,.menu a').forEach(function(b){b.addEventListener('click',function(){setMenu(false)})});
    menu.addEventListener('keydown',function(e){if(e.key==='Tab')trap(e,menu)});
    addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)})});
  // Tab 键在打开的层里转圈
  function trap(e,box){var f=[].filter.call($('a[href],button',box),function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}
  // 首屏轮播：第一张只在第一次打开时做开场。系统设了「减少动态」的不自动换；鼠标停在图上、键盘停在按钮上时先不换
  part(function(){$('[data-carousel]').forEach(function(c){
    var s=$('.slide',c),dt=$('.dots button',c),i=0,t=null,x0=null,hold=false;if(s.length<2)return;
    function pre(k){var im=s[(k+s.length)%s.length].querySelector('img[data-src]');if(im)load(im)}
    function go(n,user){s[i].classList.remove('on');dt[i].classList.remove('on');i=(n+s.length)%s.length;pre(i);pre(i+1);s[i].classList.remove('first');s[i].classList.add('on');dt[i].classList.add('on');if(user)auto()}
    function auto(){clearInterval(t);if(!still)t=setInterval(function(){if(!hold&&!d.hidden)go(i+1)},5200)}
    dt.forEach(function(b,k){b.addEventListener('click',function(){go(k,true)})});
    var p=c.querySelector('.prev'),n=c.querySelector('.next'),pic=c.querySelector('.p')||c;if(p)p.addEventListener('click',function(){go(i-1,true)});if(n)n.addEventListener('click',function(){go(i+1,true)});
    [['mouseenter',1],['mouseleave',0],['focusin',1],['focusout',0]].forEach(function(x){pic.addEventListener(x[0],function(){hold=!!x[1]})});
    c.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    c.addEventListener('touchend',function(e){hold=false;if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>44)go(i+(dx<0?1:-1),true)},{passive:true});
    function fill(){pre(1)}
    if(d.readyState==='complete')setTimeout(fill,1200);else addEventListener('load',function(){setTimeout(fill,1200)});
    setTimeout(auto,7000);
  })});
  function load(im){if(!im.dataset.src)return;im.srcset=im.dataset.srcset;im.src=im.dataset.src;im.removeAttribute('data-src')}
  // 固定背景：快滚到时才加载
  part(function(){var bo=!inApp?new IO(function(es){es.forEach(function(e){if(e.isIntersecting){$('img[data-src]',e.target).forEach(load);bo.unobserve(e.target)}})},{rootMargin:'900px 0px'}):null;
    $('.fxs').forEach(function(el){if(bo)bo.observe(el);else $('img[data-src]',el).forEach(load)})});
  // 客人说：一次一条，可左右切换，看得到时自动换（减少动态、鼠标停在上面、键盘停在里面时不自动换）
  part(function(){$('[data-reviews]').forEach(function(w){
    var q=$('blockquote',w),n=w.querySelector('.kwn'),i=0,t=null,vis=false,hold=false;if(q.length<2)return;
    function go(k){q[i].classList.remove('on');i=(k+q.length)%q.length;q[i].classList.add('on');if(n)n.textContent=(i+1)+' / '+q.length}
    function auto(){clearInterval(t);if(vis&&!still)t=setInterval(function(){if(!hold)go(i+1)},8000)}
    w.querySelector('.prev').addEventListener('click',function(){go(i-1);auto()});w.querySelector('.next').addEventListener('click',function(){go(i+1);auto()});
    [['mouseenter',1],['mouseleave',0],['focusin',1],['focusout',0]].forEach(function(x){w.addEventListener(x[0],function(){hold=!!x[1]})});
    new IO(function(es){vis=es[0].isIntersecting;auto()}).observe(w);
  })});
  // 影片：进入视口才加载和播放，离开就暂停
  // 关于页横幅两支影片形状差很多（电脑扁、手机方），按横幅实际的宽高比挑更接近的那支；没写比例的（首页）照旧按屏幕宽度
  function pick(v){var a=+v.dataset.arLg,b=+v.dataset.arSm,r=v.clientWidth/(v.clientHeight||1);
    if(a&&b)return Math.abs(Math.log(r/a))<=Math.abs(Math.log(r/b))?v.dataset.srcLg:v.dataset.srcSm;
    return matchMedia('(max-width:760px)').matches?v.dataset.srcSm:v.dataset.srcLg}
  // 客人开了省流量、网慢到 2G，或系统设了减少动态：只放封面图，不下影片（手机版一支 1.9 MB）
  var cn=navigator.connection||{},lean=still||cn.saveData||/2g/.test(cn.effectiveType||'');
  part(function(){$('.film video, .ahero video').forEach(function(v){
    var loaded=false,vo=new IO(function(es){es.forEach(function(e){
      if(e.isIntersecting){if(!loaded){if(v.dataset.poster)v.poster=v.dataset.poster;if(lean){vo.disconnect();return}v.src=pick(v);loaded=true}var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}
      else if(loaded)v.pause()})},{rootMargin:'200px 0px'});vo.observe(v)})});
  // 照片带离开视口暂停
  part(function(){var lp=new IO(function(es){es.forEach(function(e){var t=e.target.querySelector('.tr');if(t)t.classList.toggle('paused',!e.isIntersecting)})});
    $('.rib').forEach(function(el){lp.observe(el)})});
  // 作品页筛选（也支持 portfolio.html#婚礼）
  function filt(f){$('.chips button').forEach(function(x){x.classList.toggle('on',x.dataset.f===f);x.setAttribute('aria-pressed',x.dataset.f===f?'true':'false')});
    $('.cards.pf .card').forEach(function(c){c.classList.toggle('hide',f!=='all'&&c.dataset.kind!==f);show(c)})}
  part(function(){$('.chips button').forEach(function(b){b.addEventListener('click',function(){filt(b.dataset.f)})});
  if($('.chips').length&&location.hash){var h=decodeURIComponent(location.hash.slice(1));if(d.querySelector('.chips [data-f="'+h+'"]'))filt(h)}});
  // 咨询表单
  // 填到一半的内容存在客人自己的浏览器里（一天，发出去就删）：刷新、退出微信再进来、切换语言，都接着填；下拉框记第几项，因为各语言的选项文字不一样
  var FT={zh:['这项还没填','邮箱好像没写完整，再看一下'],en:['Please fill this in','This email address looks incomplete, please check it'],fr:['Merci de remplir ce champ','Cette adresse e-mail semble incomplète, merci de la vérifier'],de:['Bitte ausfüllen','Diese E-Mail-Adresse scheint unvollständig zu sein, bitte prüfen']}[(root.lang||'').slice(0,2)]||[];
  part(function(){$('form[data-inquiry]').forEach(function(form){
    var DK='ft-draft',map={portrait:['个人旅行肖像'],couple:['情侣拍摄'],proposal:['求婚拍摄'],wedding:['婚礼拍摄'],elopement:['Other','私奔 / 小型仪式']};
    if(form.dataset.types){try{map=JSON.parse(form.dataset.types)}catch(e){}}   // 其他语言的选项值写在表单上
    var fields=[].filter.call(form.elements,function(x){return x.id&&/^f-/.test(x.id)});
    function keep(){var o={},any=false;fields.forEach(function(x){var v=x.tagName==='SELECT'?x.selectedIndex:x.value;if(v){o[x.id]=v;any=true}});
      try{if(any)localStorage.setItem(DK,JSON.stringify({t:Date.now(),v:o}));else localStorage.removeItem(DK)}catch(e){}}
    function drop(){try{localStorage.removeItem(DK)}catch(e){}}
    function sync(sel){var box=d.getElementById(sel.dataset.other);if(!box)return;var on=sel.value==='Other',inp=box.querySelector('input');box.hidden=!on;inp.disabled=!on;inp.required=on}
    try{var dr=JSON.parse(localStorage.getItem(DK)||'null');
      if(dr&&Date.now()-dr.t<864e5)fields.forEach(function(x){var v=dr.v[x.id];if(v===undefined)return;if(x.tagName==='SELECT'){if(!x.selectedIndex&&x.options[v])x.selectedIndex=v}else if(!x.value)x.value=v});else drop()}catch(e){}
    $('select[data-other]',form).forEach(function(sel){sel.addEventListener('change',function(){sync(sel)});sync(sel)});
    var tp=(/[?&]type=([a-z]+)/.exec(location.search)||[])[1],st=form.querySelector('#f-type');
    if(tp&&map[tp]&&st){st.value=map[tp][0];sync(st);if(map[tp][1]){var o=d.getElementById('f-type-ot');if(o)o.value=map[tp][1]}}
    var kt;function later(){clearTimeout(kt);kt=setTimeout(keep,300)}
    form.addEventListener('input',later);form.addEventListener('change',later);addEventListener('pagehide',function(){if(kt){clearTimeout(kt);keep()}});
    var today=new Date(),iso=new Date(today.getTime()-today.getTimezoneOffset()*6e4).toISOString().slice(0,10),far=(today.getFullYear()+5)+'-12-31';
    var d1=form.querySelector('#f-date'),d2=form.querySelector('#f-date2');
    // 每一项底下自己的提示（四种语言）：浏览器自带的提示用的是手机系统语言，而且微信、夸克这类 App 里常常根本不弹，客人点了发送没反应
    function note(el,t){var s=el.parentNode.querySelector('.fe');if(!s){if(!t)return;s=d.createElement('small');s.className='fe';s.id=el.id+'-e';s.setAttribute('role','alert');el.parentNode.appendChild(s)}
      s.textContent=t||'';if(t){el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',s.id)}else{el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')}}
    // 日期：不能早于今天，结束日期不能早于拍摄日期。iPhone 的日期滚轮不认 min，选错了这里清掉并在框下面说明。
    // 电脑上用键盘敲年份时，2027 会先经过 0002、0020、0202，这几下不算选错（原来敲第一位就被清空，键盘根本填不进日期）
    function chk(e){var typing=e&&e.type==='change';function low(x,lo){return x.value&&x.value<lo&&!(typing&&x.value<'1900')}
      if(d1){if(low(d1,iso)){d1.value='';note(d1,form.dataset.past)}else if(d1.value>=iso)note(d1,'');if(d2)d2.min=d1.value>iso?d1.value:iso}
      if(d2){var lo=(d1&&d1.value>iso&&d1.value)||iso;if(low(d2,lo)){d2.value='';note(d2,lo>iso?form.dataset.order:form.dataset.past)}else if(d2.value>=lo)note(d2,'')}}
    [d1,d2].forEach(function(x){if(x){x.min=iso;x.max=far;x.addEventListener('change',chk);x.addEventListener('blur',chk)}});chk();
    function bad(x){if(x.disabled||!x.willValidate)return'';var v=x.validity;if(v.valueMissing||(x.required&&!x.value.replace(/\s/g,'')))return FT[0];if(v.typeMismatch||(x.type==='email'&&x.value&&!/^\S+@\S+\.\S{2,}$/.test(x.value.trim())))return FT[1];return v.valid?'':x.validationMessage}
    if(FT.length)form.noValidate=true;
    fields.forEach(function(x){x.addEventListener('input',function(){if(x.getAttribute('aria-invalid')&&bad(x)!==FT[0])note(x,'')});if(x.tagName==='SELECT')x.addEventListener('change',function(){if(!bad(x))note(x,'')})});
    var msg=form.querySelector('.msg'),btn=form.querySelector('button[type=submit]'),busy=false;
    form.addEventListener('submit',function(e){e.preventDefault();if(busy)return;chk();
      if(FT.length){var first=null;fields.forEach(function(x){var t=bad(x);if(t){note(x,t);first=first||x}});if(first){first.focus({preventScroll:true});first.parentNode.scrollIntoView({block:'center'});return}}
      busy=true;msg.classList.remove('err');msg.textContent=msg.dataset.sending;btn.disabled=true;
      // 网不通时别一直转：25 秒没回音就当没发出去，内容都还在
      var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},25000);
      // 对方明说收到（success）才算发出去；回来的是别的网页（防机器人验证之类）也当没发出去
      fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:ac?ac.signal:undefined}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||!j.success)throw 0})})
      .then(function(){clearTimeout(kt);kt=0;drop();form.reset();$('select[data-other]',form).forEach(sync);$('.fe',form).forEach(function(s){s.textContent=''});msg.textContent=msg.dataset.ok;if(window.gtag)gtag('event','generate_lead',{lead_source:'contact_form'})})
      .catch(function(){msg.textContent=msg.dataset.err;msg.classList.add('err')})
      .then(function(){clearTimeout(tm);busy=false;btn.disabled=false;msg.focus&&msg.focus()})});
  })});

  // 价格从高往下减到起价（首页影片上的价格、报价页的起价）。元素里的文字始终是真价格，往下减的数字只画在 site.css 的 [data-roll]::after 上：
  // 以前是直接改文字，没滚到的地方一直停在三倍价，谷歌和 AI 收走的就是三倍价（2026-12-22 改）
  var easeOut=function(t){return 1-Math.pow(1-t,3)};
  function fmt(el,v){var n=+el.dataset.count;return (el.dataset.pre||'')+(n>999?v.toLocaleString('en-US').replace(/,/g,el.dataset.sep||','):v)+(el.dataset.post||'')}
  part(function(){var co=new IO(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,n=+el.dataset.count,from=Math.min(n*3,Math.pow(10,String(n).length)-1),t0=null,dur=1500;
    function f(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/dur);if(k<1){el.dataset.roll=fmt(el,Math.round(from-(from-n)*easeOut(k)));requestAnimationFrame(f)}else el.removeAttribute('data-roll')}requestAnimationFrame(f)})},{threshold:.6});
    if(!still)$('[data-count]').forEach(function(el){co.observe(el)})});
  // 常见问题标题：逐字打出来。整句一直在页面里，还没打到的字只是先透明（读屏、谷歌、截图任何时候读到的都是整句）
  part(function(){$('[data-type]').forEach(function(h){
    if(root.classList.contains('seen')||still)return;
    var full=h.innerHTML,ns=[].filter.call(h.childNodes,function(n){return n.nodeType===3&&n.data.trim()}),len=0,i=0,car=d.createElement('span');car.className='caret';
    ns=ns.map(function(n){var a=d.createElement('span'),b=d.createElement('span'),t=n.data;b.className='nt';b.textContent=t;h.insertBefore(a,n);h.insertBefore(b,n);h.removeChild(n);len+=t.length;return{a:a,b:b,t:t,o:len-t.length}});
    if(!ns.length)return;h.insertBefore(car,ns[0].b);
    setTimeout(function step(){i++;ns.forEach(function(x){var k=Math.max(0,Math.min(x.t.length,i-x.o));x.a.textContent=x.t.slice(0,k);x.b.textContent=x.t.slice(k);if(i>x.o&&i<=x.o+x.t.length)h.insertBefore(car,x.b)});
      if(i<len)setTimeout(step,95);else setTimeout(function(){h.innerHTML=full},1600)},900)})});
  // 常见问题：展开收起有高度过渡
  part(function(){$('details.js-acc').forEach(function(dt){var sm=dt.querySelector('summary'),an=dt.querySelector('.ans'),mine=false;
    sm.addEventListener('click',function(e){e.preventDefault();mine=true;
      if(dt.open){an.style.height=an.scrollHeight+'px';dt.classList.remove('op');requestAnimationFrame(function(){requestAnimationFrame(function(){an.style.height='0px'})});
        setTimeout(function(){dt.open=false;an.style.height='';mine=false},560)}
      else{dt.open=true;an.style.height='0px';requestAnimationFrame(function(){dt.classList.add('op');an.style.height=an.scrollHeight+'px'});setTimeout(function(){if(dt.open)an.style.height='auto';mine=false},580)}});
    // 不是点开的（浏览器页内查找、谷歌摘要直接跳到某句、打印时全展开）：直接整段显出来
    dt.addEventListener('toggle',function(){if(dt.open&&!mine){dt.classList.add('op');an.style.height='auto'}})})});
  // 打印前把答案全展开，打完收回原样
  part(function(){var opened=[];addEventListener('beforeprint',function(){opened=[].filter.call($('details'),function(x){return !x.open});opened.forEach(function(x){x.open=true})});
    addEventListener('afterprint',function(){opened.forEach(function(x){x.open=false;x.classList.remove('op')});opened=[]})});
  // 常见问题：分类导航跟着滚动高亮
  part(function(){var fqs=$('.fq'),fnl=$('.faqn a[href^="#"]');
  if(fqs.length&&fnl.length){var fo=new IO(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.id;fnl.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id)})}})},{rootMargin:'-35% 0px -55% 0px'});fqs.forEach(function(x){fo.observe(x)})}});
  // 流程：时间线跟着滚动画出来
  var stp=d.querySelector('.steps'),stl=stp&&stp.querySelector('.line i'),sli=stp?$('li',stp):[];
  function steps(){if(!stp)return;var r=stp.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height));stl.style.height=(k*100)+'%';
    sli.forEach(function(li){li.classList.toggle('lit',li.getBoundingClientRect().top<innerHeight*.62)})}

  // 微信：点一下复制微信号。真复制到了才说已复制，App 里不让复制时把号码亮出来给他照着加（原来不管成没成都说已复制）
  function old(v){var t=d.createElement('textarea'),r=false;t.value=v;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;left:0;opacity:0';d.body.appendChild(t);t.select();t.setSelectionRange(0,v.length);try{r=d.execCommand('copy')}catch(e){}d.body.removeChild(t);return r}
  part(function(){$('[data-copy]').forEach(function(b){var tip=b.getAttribute('data-tip'),tm;b.addEventListener('click',function(){var v=b.dataset.copy;
    function say(t){clearTimeout(tm);b.setAttribute('data-tip',t);b.classList.add('on');tm=setTimeout(function(){b.classList.remove('on');b.setAttribute('data-tip',tip)},2600)}
    function ok(){say((b.dataset.done||'已复制微信号 ')+v)}function no(){say(v)}
    function second(){if(old(v))ok();else no()}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(ok,second);else second()})})});
  // 整组页和单张墙：点开看大图，可左右切换；键盘停在照片上按回车也能开，关上回到那张。大图按这块屏幕要多大就取多大（原来手机上也取最大那张）
  part(function(){var all=$('.sgrid figure,.wall figure'),figs=[];if(!all.length)return;
    var LB={en:['Previous','Next','Close','View photo '],fr:['Précédente','Suivante','Fermer','Voir la photo '],de:['Zurück','Weiter','Schließen','Foto ansehen ']}[(root.lang||'').slice(0,2)]||['上一张','下一张','关闭','看大图 '],lb=d.createElement('div'),li=0,lx=null,back=null;
    lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',LB[3].trim());
    lb.innerHTML='<img alt="" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"><button type="button" class="arr prev" aria-label="'+LB[0]+'"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="arr next" aria-label="'+LB[1]+'"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button><button type="button" class="x" aria-label="'+LB[2]+'"></button><p class="n"></p>';
    d.body.appendChild(lb);var im=lb.querySelector('img'),nn=lb.querySelector('.n'),xb=lb.querySelector('.x');
    function put(to,i){var s=figs[(i+figs.length)%figs.length].querySelector('img'),w=+s.getAttribute('width')||1,h=+s.getAttribute('height')||1;
      to.sizes=Math.ceil(Math.min(innerWidth*(innerWidth<=760?.83:.92),innerHeight*(innerWidth<=760?.8:.88)*w/h))+'px';to.srcset=s.getAttribute('srcset')||'';to.src=s.getAttribute('src')||s.src}
    function open(i){var was=lb.classList.contains('on');li=(i+figs.length)%figs.length;put(im,li);im.alt=figs[li].querySelector('img').alt||'';nn.textContent=(li+1)+' / '+figs.length;lb.classList.add('on');root.classList.add('lock');
      if(!was){back=d.activeElement;setTimeout(function(){xb.focus()},60)}im.onload=function(){if(figs.length>1)put(new Image(),li+1)}}
    function close(){lb.classList.remove('on');root.classList.remove('lock');if(back&&back.focus)back.focus()}
    [].forEach.call(all,function(f,k){function go(){figs=[].filter.call(all,function(x){return x.offsetParent!==null});open(figs.indexOf(f))}
      f.tabIndex=0;f.setAttribute('role','button');var a=f.querySelector('img').alt;f.setAttribute('aria-label',LB[3]+(a||k+1));
      f.addEventListener('click',go);f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
    lb.querySelector('.prev').addEventListener('click',function(e){e.stopPropagation();open(li-1)});lb.querySelector('.next').addEventListener('click',function(e){e.stopPropagation();open(li+1)});
    xb.addEventListener('click',close);lb.addEventListener('click',function(e){if(e.target===lb)close()});
    addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')open(li-1);else if(e.key==='ArrowRight')open(li+1);else if(e.key==='Tab')trap(e,lb)});
    lb.addEventListener('touchstart',function(e){lx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(lx===null)return;var dx=e.changedTouches[0].clientX-lx;lx=null;if(Math.abs(dx)>44)open(li+(dx<0?1:-1))},{passive:true})});
  // 电脑上首屏左半边是米色、右半边是照片：菜单里落在米色上的字换成深色，不然白字看不见（笔记本宽度、英法德最明显）
  part(function(){var bar=d.querySelector('.bar.over'),t=d.querySelector('.hero .t,.phero .t'),links=bar?$('nav a:not(.cta)',bar):[];if(!t||!links.length)return;
    function ink(){var x=t.getBoundingClientRect().right,half=x<innerWidth-2;[].forEach.call(links,function(a){var r=a.getBoundingClientRect();a.classList.toggle('ink',half&&r.width>0&&r.left<x-6)})}
    ink();addEventListener('load',ink);addEventListener('resize',ink)});
  // 顶部导航、进度线、轻微视差
  var fx=d.querySelector('.fx'),prog=d.querySelector('.prog'),tp=d.querySelector('.totop'),par=$('.trio figure'),last=0,dir='down',top0=false,tick=false,wide=matchMedia('(min-width:761px)');
  // 第五轮：四张竖图不再做视差（高低不齐的原因）；导航往上滚就出现，鼠标移到顶部也出现；滚过一屏多出现回到顶部
  if(tp)tp.addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:'smooth'})});
  addEventListener('mousemove',function(e){var h=e.clientY<(fx&&fx.classList.contains('on')?fx.offsetHeight+16:56);if(h!==top0){top0=h;if(!tick){tick=true;requestAnimationFrame(run)}}},{passive:true});
  function run(){var y=scrollY,h=root.scrollHeight-innerHeight;
    if(prog)prog.style.width=(h>0?y/h*100:0)+'%';
    var dy=y-last;if(Math.abs(dy)>6){dir=dy<0?'up':'down';last=y}
    if(fx)fx.classList.toggle('on',y>innerHeight*.6&&(dir==='up'||(top0&&wide.matches))&&!root.classList.contains('mo'));
    if(tp)tp.classList.toggle('on',y>innerHeight*1.2);
    if(wide.matches)par.forEach(function(el,k){var r=el.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*(k%2?-24:24)).toFixed(1)+'px)'});
    steps();tick=false}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(run)}},{passive:true});run();
  if(/[?&]debug=1/.test(location.search))addEventListener('load',function(){setTimeout(function(){
    var im=[].slice.call(d.images),bad=im.filter(function(i){return i.getAttribute('src')&&i.complete&&!i.naturalWidth}),wait=im.filter(function(i){return !i.getAttribute('src')||!i.complete});
    var fx=d.querySelector('.fxbg'),box=d.createElement('div');
    box.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#fff;color:#000;font:12px/1.5 monospace;padding:10px;max-height:50vh;overflow:auto;border:2px solid #c00;white-space:pre-wrap;word-break:break-all';
    box.textContent='自检 '+new Date().toLocaleTimeString()+'\n'+navigator.userAgent+'\nApp 内浏览器：'+(inApp?'是':'否')+'　固定背景：'+(fx?getComputedStyle(fx).position:'无')+'\n图片 '+im.length+' 张：坏的 '+bad.length+'，还没加载 '+wait.length+'\n'+bad.map(function(i){return '坏 '+(i.currentSrc||i.src)}).join('\n')+'\n报错：'+(errs.join('\n')||'无');
    d.body.appendChild(box)},4000)});})();

// 第四轮：页面加载完后提前取底部大图，滚到底不再空着
window.addEventListener('load',function(){setTimeout(function(){
  [].forEach.call(document.querySelectorAll('.end img[loading="lazy"]'),function(i){i.loading='eager'})
},700)});

document.querySelectorAll('.ahero video').forEach(function(v){v.addEventListener('playing',function(){v.classList.add('on')})});
