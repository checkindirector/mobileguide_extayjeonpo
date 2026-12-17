(() => {
  'use strict';
  const D=window.EXTAY, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const languages=['ko','en','ja','zh','tw'];
  const guideMediaUrl=file=>file.startsWith('assets/diagrams/')?`${file}?v=20261113-pine1`:file;
  let language='ko';try{const saved=localStorage.getItem('extayjeonpo-language');if(languages.includes(saved))language=saved;}catch{}
  let route='home',category='',localCategory='all',query='',applianceId='',applianceSpaceId='',lightboxItems=[],lightboxIndex=0,toastTimer,deviceResizeObserver;
  const scrolls=new Map();
  let selectedCourse=null;
  let courseCardTop=0;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const t=v=>typeof v==='object'&&v!==null?(v[language]??v.en??v.ko??''):String(v??'');
  const tr=k=>t(D.ui[k]);
  const text=v=>esc(t(v)),lines=v=>text(v).replace(/\n/g,'<br>');
  const L=D.L;
  const img=(id,attrs='')=>{
    const [width,height]=D.photoSizes[id]||[];
    const dimensions=width&&!/\bwidth=/.test(attrs)?`width="${width}" height="${height}"`:'';
    return `<img src="assets/images/photo-${String(id).padStart(2,'0')}.webp" alt="${text(D.captions[id]||'EXTAY JEONPO')}" decoding="async" ${dimensions} ${attrs}>`;
  };

  const N=q=>'https://map.naver.com/p/search/'+encodeURIComponent(q);
  const G=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
  const ext=(url,label,cls='text-link')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">↗</span></a>`;
  const link=(r,label,cls='text-link')=>`<a class="${cls}" href="#${r}">${label}<span aria-hidden="true">↗</span></a>`;
  const paths={
    airport:'<path d="M10 9V4a2 2 0 0 1 4 0v5l8 5v2l-8-2v4l2 2v1l-4-1-4 1v-1l2-2v-4l-8 2v-2Z"/>',
    checkout:'<path d="M11 3H3v18h8M8 12h13m-4-4 4 4-4 4"/>',
    luggage:'<rect x="5" y="6" width="14" height="14" rx="2"/><path d="M9 6V2h6v4M9 10v6m6-6v6M8 20v2m8-2v2"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',gallery:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 16 6-6 5 5 3-3 4 4"/><circle cx="16" cy="8" r="1"/>',guide:'<path d="M3 4h7l2 2 2-2h7v16h-7l-2 2-2-2H3Z"/><path d="M12 6v16M6 8h3M15 8h3M6 12h3M15 12h3"/>',nearby:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',book:'<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 2v6M16 2v6M8 14h3M13 17h3"/>',checkin:'<path d="M13 3h8v18h-8M3 12h13m-4-4 4 4-4 4"/>',wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8 16a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',transport:'<rect x="5" y="2" width="14" height="17" rx="4"/><path d="M5 10h14M9 19l-3 3M15 19l3 3"/><path d="M8 15h1M15 15h1"/>',appliances:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',rules:'<path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6Z"/><path d="m8 12 3 3 5-6"/>',laundry:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="14" r="5"/><path d="M4 7h16M7 4h2"/>',tours:'<path d="m3 4 6-2 6 3 6-2v17l-6 2-6-3-6 2Z"/><path d="M9 2v17M15 5v17"/>'};
  const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]||paths.guide}</svg>`;
  const stats=()=>`<dl class="stats">${[['10','guests'],['2','bedrooms'],['4','queenBeds'],['2','bathrooms']].map(([n,k])=>`<div><dt>${tr(k)}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
  const footer=()=>`<footer class="footer"><small>© ${new Date().getFullYear()} EXTAY JEONPO<br>YOUR STAY, YOUR MOMENT.</small></footer>`;
  const heading=(label,title,lead='')=>`<div class="page-heading"><p class="eyebrow">${label}</p><h1>${lines(title)}</h1>${lead?`<p class="lead">${text(lead)}</p>`:''}</div>`;
  const mapButtons=(q=D.address)=>`<div class="button-row">${ext(N(q),tr('naver'),'outline-button')}${ext(G(q),tr('google'),'outline-button')}</div>`;
  const guideRows=()=>['airport','transport','checkin','wifi','appliances'].map((r,i)=>`<a href="#${r}" class="guide-row"><span class="row-number">0${i+1}</span>${icon(r)}<span class="guide-row-copy"><strong>${tr(r)}</strong><small>${text(D.menuDescriptions[r])}</small></span><span aria-hidden="true">↗</span></a>`).join('');
  const visualSets={};
  function playBrandIntro(){
    const root=document.documentElement,intro=$('#brandIntro');
    if(!intro||!root.classList.contains('brand-intro-pending')){intro?.remove();return;}
    const reduced=matchMedia('(prefers-reduced-motion: reduce)'),logo=$('img',intro);
    let leaveTimer,removeTimer,finished=false;
    const finish=()=>{
      if(finished)return;finished=true;clearTimeout(leaveTimer);clearTimeout(removeTimer);
      const active=root.classList.contains('brand-intro-pending');
      root.classList.remove('brand-intro-pending','brand-intro-revealing');intro.remove();
      intro.removeEventListener('transitionend',onFadeEnd);
      reduced.removeEventListener('change',onMotionChange);window.removeEventListener('hashchange',finish);
      if(active)document.dispatchEvent(new Event('extay:intro-complete'));
    };
    const onFadeEnd=event=>{
      if(event.target===intro&&event.propertyName==='opacity')finish();
    };
    const onMotionChange=event=>{if(event.matches)finish();};
    const start=()=>{
      if(finished)return;
      if(reduced.matches||!root.classList.contains('brand-intro-pending')){finish();return;}
      intro.classList.add('is-running');
      try{sessionStorage.setItem('extay-jeonpo-brand-intro-v2','1');}catch{}
      leaveTimer=setTimeout(()=>{
        root.classList.add('brand-intro-revealing');
        intro.classList.add('is-leaving');
        removeTimer=setTimeout(finish,1440);
      },2000);
    };
    intro.addEventListener('transitionend',onFadeEnd);
    reduced.addEventListener('change',onMotionChange);window.addEventListener('hashchange',finish,{once:true});
    if(logo.complete){if(logo.naturalWidth)start();else finish();}
    else{logo.addEventListener('load',start,{once:true});logo.addEventListener('error',finish,{once:true});}
  }
  const walkingDirectionMarks=[
    {height:1333.3333,start:[555,875],line:'M555 875 L555 1050',head:'M525 1014 L555 1050 L585 1014'},
    {height:1333.3333,start:[690,1220],line:'M690 1220 L650 1000 L610 810',head:'M586 851 L610 810 L640 844'},
    {height:750,start:[350,700],line:'M350 700 L225 647 L110 592 L35 565',head:'M75 561 L35 565 L49 603'},
    {height:1333.3333,start:[545,1110],line:'M545 1110 L500 960 Q490 915 450 885 L363 792',head:'M368 836 L363 792 L412 799'}
  ];
  function walkingDirections(index){
    const mark=walkingDirectionMarks[index];if(!mark)return '';
    return `<svg class="walking-directions" viewBox="0 0 1000 ${mark.height}" fill="none" aria-hidden="true" focusable="false"><path class="walking-route-halo" d="${mark.line} ${mark.head}"/><path class="walking-route-line" d="${mark.line} ${mark.head}"/><circle class="walking-route-number" cx="${mark.start[0]}" cy="${mark.start[1]}" r="42"/><text class="walking-route-number-text" x="${mark.start[0]}" y="${mark.start[1]+14}" text-anchor="middle">${String(index+1).padStart(2,'0')}</text></svg>`;
  }
  function entranceHighlight(){
    return '<svg class="entrance-highlight" viewBox="0 0 1350 1800" fill="none" aria-hidden="true" focusable="false"><circle class="entrance-ring-halo" cx="635" cy="1492" r="150"/><circle class="entrance-ring" cx="635" cy="1492" r="150"/></svg>';
  }
  let expandedTrack;
  function deviceCarousel(c,slides){
    const key=c.id,multiple=slides.length>1;
    visualSets[key]={title:c.title,slides};
    const turn=(by,label)=>`<button type="button" data-guide-shift="${by}" aria-label="${tr(label)}">${chevron(by<0)}</button>`;
    const hint=multiple?L('좌우로 넘기거나 눌러서 확대하세요.','Swipe or tap to enlarge.','左右にスワイプ、タップで拡大。','左右滑动，点击放大。','左右滑動，點按放大。'):L('눌러서 확대하세요.','Tap to enlarge.','タップで拡大。','点击放大。','點按放大。');
    return `<div class="manual-gallery device-visual" role="group" aria-label="${text(c.title)}">
      <div class="manual-track" data-device-track="${key}">
        ${slides.map((slide,i)=>`<button type="button" class="manual-image device-media-button"${slide.view?.frame?` style="--plate-ratio:300 / ${slide.view.frame[3]}"`:''} data-device-media="${key}:${i}" tabindex="${i?-1:0}" aria-label="${text(slide.view?.alt||slide.title)} · ${tr('zoomIn')}">
          ${guideImage(slide,slide.view)}
          <span class="manual-zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg></span>
        </button>`).join('')}
      </div>
      <div class="manual-switch">${multiple?turn(-1,'guidePrevious'):''}<div aria-live="polite" aria-atomic="true"><span data-guide-page></span><strong></strong></div>${multiple?turn(1,'guideNext'):''}</div>
    </div><p class="manual-hint">${text(hint)}</p>`;
  }
  function syncDeviceCarousel(track){
    if(!track.isConnected||!track.clientWidth)return;
    const slides=visualSets[track.dataset.deviceTrack].slides;
    const index=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/track.clientWidth)));
    if(track.dataset.active===String(index))return;
    track.dataset.active=String(index);
    const root=track.closest('.device-visual'),slide=slides[index];
    const kind=slide.manual?L('공식 도해','Manual','公式図','官方图示','官方圖示'):
      slide.illustration?L('일러스트','Illustration','イラスト','示意图','示意圖'):
      slide.manufacturer||slide.source?L('제조사 자료','Manufacturer','メーカー資料','厂商资料','廠商資料'):
      L('숙소 사진','On site','現地写真','实拍','實拍');
    $('[data-guide-page]',root).textContent=slides.length>1?`${t(kind)} · ${index+1} / ${slides.length}`:'';
    $('.manual-switch strong',root).textContent=t(slide.title===D.ui.guidePhoto?visualSets[track.dataset.deviceTrack].title:slide.title);
    [...track.children].forEach((button,i)=>button.tabIndex=i===index?0:-1);
  }
  function moveDeviceCarousel(root,index,instant=false){
    const track=$('[data-device-track]',root),n=track.children.length;
    const next=(index+n)%n;
    track.scrollTo({left:next*track.clientWidth,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    if(instant)syncDeviceCarousel(track);
  }
  function bindDeviceDrag(track){
    if(!window.PointerEvent)return;
    const root=track.closest('.device-visual');
    let start=null,skipClick=false,lastSwipe=-Infinity,tapTimer;
    track.classList.add('supports-drag');
    function finish(event,cancelled){
      if(!start||event.pointerId!==start.id)return;
      const drag=start;
      start=null;
      if(!drag.horizontal){
        // A touch immediately after a swipe can arrive without a browser click.
        const tap=!cancelled&&event.pointerType==='touch'&&event.timeStamp-lastSwipe<500&&
          Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<7;
        const button=tap&&event.target.closest('[data-device-media]');
        if(button)tapTimer=setTimeout(()=>{
          if(button.isConnected&&!$('dialog[open]'))button.click();
        },100);
        return;
      }
      if(track.hasPointerCapture(event.pointerId))track.releasePointerCapture(event.pointerId);
      const dx=event.clientX-drag.x,threshold=Math.min(38,track.clientWidth*.12);
      const step=!cancelled&&Math.abs(dx)>=threshold?-Math.sign(dx):0;
      if(step)lastSwipe=event.timeStamp;
      moveDeviceCarousel(root,drag.index+step);
      track.classList.remove('is-dragging');
    }
    track.addEventListener('pointerdown',event=>{
      clearTimeout(tapTimer);
      if(!event.isPrimary){
        if(start)finish({pointerId:start.id,clientX:start.x},true);
        skipClick=true;
        return;
      }
      if(event.button!==0)return;
      skipClick=false;
      start={id:event.pointerId,x:event.clientX,y:event.clientY,left:track.scrollLeft,index:Number(track.dataset.active||0),horizontal:false};
    });
    track.addEventListener('pointermove',event=>{
      if(!start||event.pointerId!==start.id)return;
      if(event.pointerType==='mouse'&&event.buttons===0){finish(event,true);return;}
      const dx=event.clientX-start.x,dy=event.clientY-start.y;
      if(!start.horizontal){
        if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
        skipClick=true;
        if(Math.abs(dy)>=Math.abs(dx)){start=null;return;}
        start.horizontal=true;
        track.classList.add('is-dragging');
        track.setPointerCapture(event.pointerId);
      }
      track.scrollLeft=start.left-dx;
    });
    track.addEventListener('pointerup',event=>finish(event,false));
    track.addEventListener('pointercancel',event=>finish(event,true));
    track.addEventListener('lostpointercapture',event=>{if(event.target===track)finish(event,true)});
    track.addEventListener('dragstart',event=>event.preventDefault());
    track.addEventListener('click',event=>{
      clearTimeout(tapTimer);
      if(skipClick&&event.detail!==0){event.preventDefault();event.stopPropagation();}
    },true);
  }
  function bindDeviceCarousels(){
    deviceResizeObserver?.disconnect();
    deviceResizeObserver=new ResizeObserver(entries=>entries.forEach(({target})=>{
      if(target.isConnected)moveDeviceCarousel(target.closest('.manual-gallery'),Number(target.dataset.active||0),true);
    }));
    $$('[data-device-track]').forEach(track=>{
      const root=track.closest('.manual-gallery');
      track.addEventListener('scroll',()=>syncDeviceCarousel(track),{passive:true});
      track.addEventListener('keydown',e=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
        e.preventDefault();
        const n=track.children.length;
        const next=e.key==='Home'?0:e.key==='End'?n-1:(Number(track.dataset.active||0)+(e.key==='ArrowRight'?1:-1)+n)%n;
        track.children[next].focus({preventScroll:true});moveDeviceCarousel(root,next);
      });
      if(track.children.length>1)bindDeviceDrag(track);
      syncDeviceCarousel(track);
      deviceResizeObserver.observe(track);
    });
  }
  $('#lightbox').addEventListener('close',()=>{
    const origin=expandedTrack,next=lightboxIndex;
    expandedTrack=null;
    if(!origin?.isConnected)return;
    const restore=()=>{
      if(!origin.isConnected||$('#lightbox').open)return;
      moveDeviceCarousel(origin.closest('.manual-gallery'),next,true);
      origin.children[next]?.focus({preventScroll:true});
    };
    restore();requestAnimationFrame(restore);
  });

  const homePhotoSets={
    hero:[9,1,8].map(id=>({id}))
  };
  const homePhotoIndices={hero:0};
  let homePhotoObserver;
  const homeHeroAutoDelay=1680;
  let homeHeroAutoComplete=false,disposeHomeHeroAutoplay=()=>{};
  function homePhotoCarousel(key){
    const items=homePhotoSets[key],active=homePhotoIndices[key];
    const label=L('익스테이 전포 공간 사진','EXTAY JEONPO space photographs','EXTAY JEONPOの空間写真','EXTAY JEONPO空间照片','EXTAY JEONPO空間照片');
    const carouselLabel=L('사진 캐러셀','Photo carousel','写真カルーセル','照片轮播','照片輪播');
    const slideLabel=L('사진','Photograph','写真','照片','照片');
    const selectLabel=L('사진 선택','Choose a photograph','写真を選択','选择照片','選擇照片');
    return `<div class="home-photo-carousel hero-photo" data-home-carousel="${key}" role="region" aria-roledescription="${text(carouselLabel)}" aria-label="${text(label)}">
      <div class="home-photo-track" data-home-track tabindex="0" role="group" aria-label="${text(L('좌우로 넘기거나 방향키로 사진을 바꿔보세요','Swipe or use the arrow keys to change photographs','スワイプまたは矢印キーで写真を切り替えます','左右滑动或使用方向键切换照片','左右滑動或使用方向鍵切換照片'))}">
        ${items.map((item,i)=>`<figure class="home-photo-slide" role="group" aria-roledescription="${text(slideLabel)}" aria-label="${i+1} / ${items.length}" ${i!==active?'inert aria-hidden="true"':''}>
          <button class="photo-button" type="button" data-home-photo="${key}:${i}" aria-label="${text(D.captions[item.id])} · ${tr('zoomIn')}">${img(item.id,i===active?'fetchpriority="high" loading="eager"':'loading="eager"')}<span class="photo-open" aria-hidden="true">↗</span></button>

        </figure>`).join('')}
      </div>
      <div class="home-carousel-controls">
        <button class="carousel-arrow" type="button" data-home-shift="-1" aria-label="${tr('previous')}" ${active===0?'disabled':''}>←</button>
        <div class="home-carousel-position"><span data-home-count role="status" aria-live="polite" aria-atomic="true">${String(active+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}</span><div class="home-carousel-dots" role="group" aria-label="${text(selectLabel)}">${items.map((item,i)=>`<button type="button" data-home-index="${i}" aria-label="${text(slideLabel)} ${i+1} · ${text(D.captions[item.id])}" aria-current="${i===active}"><span aria-hidden="true"></span></button>`).join('')}</div></div>
        <button class="carousel-arrow" type="button" data-home-shift="1" aria-label="${tr('next')}" ${active===items.length-1?'disabled':''}>→</button>
      </div>
    </div>`;
  }
  function fitHomePhotoTrack(track){
    const root=track.closest('[data-home-carousel]'),index=homePhotoIndices[root.dataset.homeCarousel];
    const current=track.children[index];
    if(track.clientWidth&&current?.offsetHeight)track.style.height=Math.ceil(current.getBoundingClientRect().height)+'px';
  }
  function syncHomePhotoCarousel(track){
    const root=track.closest('[data-home-carousel]'),key=root.dataset.homeCarousel;
    const index=Math.max(0,Math.min(track.children.length-1,Math.round(track.scrollLeft/Math.max(1,track.getBoundingClientRect().width))));
    homePhotoIndices[key]=index;if(key==='hero')document.body.dataset.hero=String(index);
    if(track.dataset.active!==String(index)){
      if(track.contains(document.activeElement)&&document.activeElement!==track&&!track.children[index].contains(document.activeElement))track.focus({preventScroll:true});
      track.dataset.active=String(index);
      [...track.children].forEach((figure,i)=>{figure.inert=i!==index;figure.setAttribute('aria-hidden',String(i!==index));});
      $('[data-home-count]',root).textContent=`${String(index+1).padStart(2,'0')} / ${String(track.children.length).padStart(2,'0')}`;
      $('[data-home-shift="-1"]',root).disabled=index===0;
      $('[data-home-shift="1"]',root).disabled=index===track.children.length-1;
      $$('[data-home-index]',root).forEach((button,i)=>button.setAttribute('aria-current',String(i===index)));
    }
    fitHomePhotoTrack(track);
  }
  function moveHomePhotoCarousel(root,index){
    const track=$('[data-home-track]',root),next=Math.max(0,Math.min(track.children.length-1,index));
    track.scrollTo({left:track.children[next].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  function bindHomeHeroAutoplay(root){
    disposeHomeHeroAutoplay();disposeHomeHeroAutoplay=()=>{};
    if(!root||homeHeroAutoComplete||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const track=$('[data-home-track]',root),last=homePhotoSets.hero.length-1,events=new AbortController();
    let timer=0,visible=false,disposed=false,visibilityObserver;
    const clear=()=>{clearTimeout(timer);timer=0;};
    const stop=()=>{homeHeroAutoComplete=true;clear();};
    const canPlay=()=>!disposed&&!homeHeroAutoComplete&&visible&&!document.hidden&&!$('dialog[open]')&&!document.documentElement.classList.contains('brand-intro-pending');
    const schedule=()=>{
      clear();if(!canPlay())return;
      if(homePhotoIndices.hero>=last){stop();return;}
      if($$('img',track).some(image=>!image.complete||!image.naturalWidth))return;
      timer=setTimeout(()=>{
        timer=0;if(!canPlay())return;
        const next=homePhotoIndices.hero+1;
        moveHomePhotoCarousel(root,next);
        if(next>=last)stop();else schedule();
      },homeHeroAutoDelay);
    };
    // One pass, like Another House: 1 → 2 → 3, then leave manual navigation in charge.
    root.addEventListener('pointerdown',stop,{passive:true,signal:events.signal});
    root.addEventListener('focusin',stop,{signal:events.signal});
    root.addEventListener('keydown',stop,{signal:events.signal});
    root.addEventListener('wheel',event=>{if(event.deltaX||event.shiftKey)stop();},{passive:true,signal:events.signal});
    root.addEventListener('load',schedule,{capture:true,signal:events.signal});
    document.addEventListener('visibilitychange',schedule,{signal:events.signal});
    document.addEventListener('extay:intro-complete',schedule,{signal:events.signal});
    document.addEventListener('close',schedule,{capture:true,signal:events.signal});
    if('IntersectionObserver' in window){
      visibilityObserver=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.35;schedule();},{threshold:[0,.35]});
      visibilityObserver.observe(root);
    }else{visible=true;schedule();}
    disposeHomeHeroAutoplay=()=>{disposed=true;clear();events.abort();visibilityObserver?.disconnect();};
  }
  function bindHomePhotoCarousels(){
    homePhotoObserver?.disconnect();
    const roots=$$('[data-home-carousel]');bindHomeHeroAutoplay(roots.find(root=>root.dataset.homeCarousel==='hero'));if(!roots.length)return;
    homePhotoObserver=new ResizeObserver(entries=>{for(const {target} of entries){const track=target.matches('[data-home-track]')?target:target.closest('[data-home-track]');if(!track)continue;
      if(target===track&&track.dataset.width!==String(track.clientWidth)){
        track.dataset.width=String(track.clientWidth);
        track.scrollLeft=track.children[homePhotoIndices[track.closest('[data-home-carousel]').dataset.homeCarousel]].offsetLeft;
      }
      fitHomePhotoTrack(track);
    }});
    roots.forEach(root=>{
      const track=$('[data-home-track]',root),key=root.dataset.homeCarousel;
      track.scrollLeft=track.children[homePhotoIndices[key]].offsetLeft;
      track.dataset.width=String(track.clientWidth);syncHomePhotoCarousel(track);
      let frame;track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>syncHomePhotoCarousel(track));},{passive:true});
      track.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const current=homePhotoIndices[key];moveHomePhotoCarousel(root,event.key==='Home'?0:event.key==='End'?track.children.length-1:current+(event.key==='ArrowRight'?1:-1));});
      homePhotoObserver.observe(track);[...track.children].forEach(figure=>homePhotoObserver.observe(figure));
    });
  }

  const commonQuestions=[
    ['checkin','checkIn'],['luggage',L('짐 보관','Luggage','荷物預かり','行李寄存','行李寄存')],['wifi','wifi'],
    ['transport','transport'],['airport','airport'],['checkout','checkOut']
  ];
  function concierge(){
    const title=L('무엇을 도와드릴까요?','How can we help?','何かお探しですか？','需要什么帮助？','需要什麼協助？');
    const placeholder=L('주차, 에어컨, 입실 시간 등','Parking, AC, check-in…','駐車場、エアコン、チェックインなど','停车、空调、入住时间等','停車、空調、入住時間等');
    return `<section id="concierge" class="concierge-hub" aria-labelledby="concierge-heading">
      <div class="concierge-brand"><p class="eyebrow">EXTAY CONCIERGE</p><span>JEONPO · BUSAN</span></div>
      <h2 id="concierge-heading">${text(title)}</h2>
      <form role="search" class="concierge-search">
        <input type="search" name="topic" required autocomplete="off" enterkeyhint="search" aria-label="${text(title)}" placeholder="${text(placeholder)}">
        <button type="submit" aria-label="${text(L('검색','Search','検索','搜索','搜尋'))}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V3m-7 7 7-7 7 7"/></svg></button>
      </form>
      <div id="concierge-answer" aria-live="polite"></div>
      <div class="concierge-links"><h3>${text(L('자주 찾는 안내','Quick guides','よく使う案内','常用指南','常用指南'))}</h3>
        <a href="#guide">${text(L('전체 안내','All guides','すべての案内','全部指南','全部指南'))} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="concierge-shortcuts">${commonQuestions.map(([key,label])=>`<button type="button" aria-controls="concierge-answer" aria-expanded="false" data-topic="${key}">${icon(key)}<span>${typeof label==='string'?tr(label):text(label)}</span></button>`).join('')}</div>
    </section>`;
  }
  // Answers come from the published guide in the guest's chosen language.
  function stayTopics(){
    const [capacity,parking,,,cooking,booking]=D.faqs;
    const [arrival,bags,departure]=D.guides.checkin.cards;
    const timeInfo=card=>t(card.title)+' · '+t(card.text);
    const guides=D.menuDescriptions;
    const items=[
      ['luggage','checkin',bags.text,'짐 보관 짐보관 캐리어 짐운반 수하물 가방 짐맡 체크인전짐 체크아웃후짐 luggage baggage bags 荷物 行李'],
      ['wifi','wifi',D.guides.wifi.cards[0].text,'와이파이 인터넷 wifi network ネット 网络 網路'],
      ['parking','transport',parking.a,'주차 주차장 계단 엘리베이터 몇층 parking elevator stairs 駐車 階段 停车 停車 电梯 電梯',parking.q],
      ['airport','airport',D.airport.options.map(option=>t(option.title)+' · '+t(option.time)).join('\n'),'김해 공항 리무진 airport 空港 机场 機場'],
      ['transport','transport',D.ui.address,'주소 도보 찾아오 길찾기 위치 입구 부산역 부전역 지하철 교통 지도 directions station address subway 駅 住所 地图 地圖 地址 地铁 捷運'],
      ['checkout','checkin',timeInfo(departure),'체크아웃 퇴실 연장 checkout departure チェックアウト 退房'],
      ['checkin','checkin',timeInfo(arrival),'체크인 입실 도어락 출입 비밀번호 checkin arrival doorcode チェックイン 入住'],
      ['capacity','gallery',capacity.a,'인원 몇명 정원 침구 침대 욕실 몇인 몇분까지 guests beds bedrooms capacity 人数 ベッド 人數 床',capacity.q],
      ['cooking','rules',cooking.a,'취사 요리 조리 고기 바베큐 cooking kitchen 調理 料理 做饭 做飯',cooking.q],
      ['booking','booking',booking.a,'예약 가격 금액 비용 호스트 문의 요금 airbnb booking price reservation 予約 料金 预订 預訂 价格 價格',D.ui.book],
      ['appliances','appliances',guides.appliances,'가전 시설 리모컨 냉방 appliances 家電 电器 電器'],
      ['laundry','laundry',D.guides.laundry.lead,'세탁 건조기 laundry dryer 洗濯 洗衣',D.ui.laundry],
      ['waste','waste',D.guides.laundry.cards[2].text,'쓰레기 분리수거 분리배출 recycling waste trash ゴミ 垃圾',applianceSpace('waste').title],
      ['rules','rules',guides.rules,'이용안내 규칙 수칙 반려동물 금연 흡연 소음 테라스 pets smoking rules noise 喫煙 禁煙 宠物 寵物'],
      ['nearby','nearby',guides.nearby,'맛집 카페 식당 맛있는 restaurant cafe food グルメ カフェ 餐厅 美食 咖啡馆 咖啡館'],
      ['tours','tours',guides.tours,'관광 명소 여행 추천코스 볼거리 sights tours attractions 観光 景点 景點'],
      ['gallery','gallery',guides.gallery,'공간 사진 거실 테라스사진 photos gallery 写真 照片']
    ];
    const labels=Object.fromEntries(commonQuestions);
    const synonyms={
      'living-ac':'거실에어컨 에어컨 에어콘 aircon airconditioning エアコン 空调 空調',
      'bedroom-ac':'침실에어컨 침실에어콘 bedroomac 寝室エアコン 卧室空调 臥室空調',
      floor:'난방 보일러 heating 暖房 暖气 暖氣',fan:'실링팬 선풍기 조명 fan',tv:'거실tv 티비 텔레비전 tv',
      'mobile-tv':'침실tv 이동식tv',coffee:'커피 네스프레소 coffee コーヒー 咖啡',hob:'인덕션 쿡탑 stove',
      microwave:'전자렌지 microwave',water:'정수기 purifier',kettle:'전기포트 주전자 kettle','hot-water':'온수 샤워 hotwater お湯 热水 熱水'
    };
    for(const card of D.guides.appliances.cards){
      items.push([card.id,'appliances/'+card.id,card.text||card.steps[0],synonyms[card.id],card.title]);
    }
    return items.map(([key,to,answer,terms,title])=>({
      key,to,answer,terms,title:title||(typeof labels[key]==='object'?labels[key]:D.ui[labels[key]||key])
    }));
  }
  const normalizeTerm=value=>value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  function matchTopic(topics,value){
    const query=normalizeTerm(value);
    if(!query)return;
    if(query==='ac')return topics.find(topic=>topic.key==='living-ac');
    let best,score=0;
    for(const topic of topics){
      const terms=[t(topic.title),...(topic.terms||'').split(' ')];
      for(const term of terms){
        const word=normalizeTerm(term);
        if(!word)continue;
        const rank=query===word?100:word.length>1&&query.includes(word)?word.length:0;
        if(rank>score){best=topic;score=rank;}
      }
    }
    return best;
  }
  function bindConcierge(){
    const hub=$('#concierge');
    if(!hub)return;
    const form=$('form',hub),input=$('input',form),result=$('#concierge-answer');
    const buttons=$$('[data-topic]',hub);
    function reset(){
      result.replaceChildren();
      buttons.forEach(button=>button.setAttribute('aria-expanded','false'));
    }
    function topicsNow(){
      const topics=stayTopics(),events=window.extayEvents?.schedule()||[];
      if(events.length)topics.push({
        key:'events',to:'localEvents',title:eventTitle,answer:events.map(e=>t(e.title)).join(' · '),
        terms:'행사 축제 이벤트 마켓 공연 festival events 祭り イベント 活动 活動 '+events.map(e=>normalizeTerm(t(e.title))).join(' ')
      });
      return topics;
    }
    function answer(topic){
      reset();
      input.blur();
      buttons.find(button=>button.dataset.topic===topic?.key)?.setAttribute('aria-expanded','true');
      const title=topic?.title||L('다른 단어로 검색해 보세요.','Try a different keyword.','別の言葉で検索してください。','请尝试其他关键词。','請嘗試其他關鍵字。');
      const destination=topic?.to||'guide';
      const label=destination==='localEvents'?text(eventTitle):destination==='waste'?text(applianceSpace('waste').title):destination==='booking'?tr('book'):destination.startsWith('appliances/')?text(L('사용법 보기','How to use','使い方を見る','查看用法','查看用法')):tr(destination);
      result.innerHTML=`<div class="concierge-result">
        <h3>${text(title)}</h3><button type="button" aria-label="${tr('close')}">×</button>
        ${topic?.answer?`<p>${lines(topic.answer)}</p>`:''}
        ${topic?.key==='wifi'?`<p class="concierge-networks">${D.wifiNetworks.map(n=>esc(n.name)).join(' · ')}</p>`:''}
        ${link(destination,label)}
      </div>`;
      $('button',result).onclick=()=>{reset();input.value='';};
      if(result.getBoundingClientRect().bottom>innerHeight-$('.bottom-nav').offsetHeight||form.getBoundingClientRect().top<$('.topbar').offsetHeight){
        const room=innerHeight-$('.topbar').offsetHeight-$('.bottom-nav').offsetHeight;
        const target=result.getBoundingClientRect().bottom-hub.getBoundingClientRect().top<room?hub:form;
        target.scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    input.oninput=reset;
    form.onsubmit=e=>{e.preventDefault();answer(matchTopic(topicsNow(),input.value));};
    buttons.forEach(button=>button.onclick=()=>{
      input.value='';
      if(button.getAttribute('aria-expanded')==='true')reset();
      else answer(topicsNow().find(topic=>topic.key===button.dataset.topic));
    });
  }
  function showHomePanel(id){
    const panel=document.getElementById(id);
    panel.focus({preventScroll:true});
    window.scrollTo({top:window.scrollY+panel.getBoundingClientRect().top-$('.topbar').offsetHeight,behavior:'instant'});
  }
  const eventTitle=L('지금 부산에서','What’s on in Busan','釜山のイベント','釜山热门活动','釜山熱門活動');
  const eventSketches={
    haeundae:`<circle cx="104" cy="24" r="18" fill="#ffe0c8" stroke="none"/>
      <path d="M9 53h121M14 53V29h12v24M16 29l4-12 4 12M28 53V20l5-8 5 8v33m3 0V32h9v21M19 36v9m14-24v20M107 53l4-26h8l4 26M108 27h14v-6h-14zM106 21l9-7 9 7M111 34h8m-9 6h10" fill="#fff8ef"/>
      <path d="M53 42h51l-12 12H64Z" fill="#ffc29a"/>
      <path d="M77 8v34m-3-28L57 38h17Zm6 1 20 23H80Z" fill="#fff8ef"/>
      <path d="m77 8 11 3-11 3z" fill="#d94b00"/>
      <path d="M5 59q10-5 20 0t20 0 20 0 20 0 20 0 20 0h11M17 67h21m9 3h40m6-4h24m6 5h7M50 10v10m-5-5h10M131 30v10m-5-5h10"/> `,
    gwangbok:`<circle cx="78" cy="29" r="21" fill="#ffe0c8" stroke="none"/>
      <path d="M6 66h130M17 71h36m28 0h46M10 66V33h30v33m60 0V32h31v34M9 33l7-10h20l6 10m56-1 5-10h23l7 10M15 66V51h11v15m80-15h18v10h-18zM18 39v6m7-6v6m7-6v6m77-6v6m7-6v6m7-6v6"/>
      <path d="M6 6Q26 33 62 12M80 12q29 19 56-6M15 14v5m23-1v5m60-6v5m26-8v5"/>
      <path d="M68 57h7v9h-7zM71 12 56 32h7L46 46h10L40 59h62L87 46h9L79 32h7Z" fill="#fff8ef"/>
      <path d="M71 3l2 5 6 1-5 4 1 5-4-3-5 3 1-5-4-4 6-1Z" fill="#ffc29a"/>
      <path d="M61 28q11 6 20 0M55 42q16 7 32 0M49 53q25 8 44 0"/>
      <g fill="#d94b00" stroke="none"><circle cx="65" cy="30" r="2.1"/><circle cx="78" cy="43" r="2.1"/><circle cx="60" cy="56" r="2.1"/><circle cx="85" cy="55" r="2.1"/></g>`,
    village:`<circle cx="99" cy="27" r="20" fill="#ffe0c8" stroke="none"/>
      <path d="M5 67h132M20 71h42m14 0h42M13 65V36h46v29M10 36l8-15h36l8 15z" fill="#fff8ef"/>
      <path d="M10 36v3q4 7 9 0 4 7 9 0 4 7 8 0 4 7 8 0 4 7 9 0 4 7 9 0v-3zM13 54h46v4H13z" fill="#ffc29a"/>
      <path d="M19 36l5-15m4 15 2-15m6 15V21m8 15-2-15m11 15-5-15M20 44v9m32-9v9m-27 11v-6m11 6v-6m11 6v-6M29 54v-6h7v6m4 0v-8h5v8M9 8q27 14 59 1"/>
      <path d="M17 12v5m10-2v4m10-3v3m10-4v4m10-6v4M89 66v-8h6v8"/>
      <path d="M92 15 77 34h8L70 47h9L63 60h58l-16-13h9L99 34h8z" fill="#fff8ef"/>
      <path d="M92 4l2 5 6 .5-5 4 1 6-4-3-5 3 1-6-5-4 7-.5z" fill="#ffc29a"/>
      <path d="M81 29q7 4 20 0M76 42q17 7 32 0M72 53q24 8 41-1M123 17v10m-5-5h10m-2 14v6m-3-3h6"/>
      <g fill="#d94b00" stroke="none"><circle cx="91" cy="31" r="2.4"/><circle cx="82" cy="44" r="2.4"/><circle cx="100" cy="45" r="2.4"/><circle cx="93" cy="56" r="2.4"/></g>`,
    oncheon:`<circle cx="101" cy="24" r="18" fill="#ffe0c8" stroke="none"/>
      <path d="M7 49h130M14 48v-8h111v8m-99-8V25h7v15m71 0V25h7v15M11 29q35-24 60-4t61 0M20 24v9m17-16v8m14-8v11m16-6v9m19 2v5m14-3v4m21-7v6"/>
      <path d="M10 54q11-3 22 0t22 0 22 0 22 0 22 0 17-1M22 60h21m58 1h13m-43 8h13M53 52V41a16 16 0 0 1 32 0v11M47 50V40a22 22 0 0 1 44 0v10" fill="#fff8ef"/>
      <path d="M67 47c3 8 9 11 14 9 2-4 6-4 9-3-2 2-1 5 0 8-4 0-8 0-9-2-10 6-24 6-27-3-2-6 5-11 13-9Z" fill="#ffc29a"/>
      <path d="M62 43q0-7-6-6m7 6q0-8 6-7m42-24h11m-5-6v12M13 11h9m-5-4v8"/><circle cx="60" cy="53" r="1.2" fill="currentColor"/>`,
    yongdusan:`<circle cx="93" cy="26" r="21" fill="#ffe0c8" stroke="none"/>
      <path d="M9 67h124M22 71h92M38 67V31h7v36m51 0V31h7v36M24 32q10 1 20-17h53q9 15 21 17Q69 38 24 32Z" fill="#fff8ef"/>
      <path d="M31 20q19-3 25-10h29q11 8 24 10-39 5-78 0Z" fill="#ffc29a"/>
      <path d="M70 4v6M46 39h49M71 39v4m-25-16h50M61 48q1-6 10-6t10 6l4 13H57z" fill="#ffc29a"/>
      <path d="M60 52h22m-23 5h24M15 14v12m-6-6h12M116 4v12m-6-6h12m4 28v14m-7-7h14M18 48v9m-5-5h10"/> `
  };
  function localEventsSection(){
    return `<section class="local-events" id="localEvents" aria-labelledby="localEventsTitle" tabindex="-1" hidden>
      <header class="events-heading">
        <div><p class="eyebrow" lang="en">WHAT’S ON</p><h2 id="localEventsTitle">${text(eventTitle)}</h2></div>
        <div class="events-nav">
          <button type="button" data-event-step="-1">${chevron(true)}</button>
          <span class="events-count" aria-live="polite" aria-atomic="true"></span>
          <button type="button" data-event-step="1">${chevron()}</button>
        </div>
      </header>
      <div class="events-deck"></div>
    </section>`;
  }
  let lastEventId;
  function renderLocalEvents(){
    const section=$('#localEvents');
    if(!section)return;
    const cards=window.extayEvents?.schedule()||[];
    const version=language+cards.map(e=>e.id+e.date+'/'+e.offset+'/'+e.sessions[0].open).join(',');
    if(section.dataset.version===version)return;
    section.dataset.version=version;
    const deck=$('.events-deck',section);
    section.hidden=!cards.length;
    if(!cards.length){
      deck.replaceChildren();
      lastEventId=null;
      return;
    }
    const phrase=(...words)=>words[languages.indexOf(language)];
    const nav = $('.events-nav',section);
    nav.hidden = cards.length < 2;
    const [prev, next] = $$('button',nav);
    prev.setAttribute('aria-label',phrase('이전 행사','Previous event','前のイベント','上一个活动','上一個活動'));
    next.setAttribute('aria-label',phrase('다음 행사','Next event','次のイベント','下一个活动','下一個活動'));
    const directions = phrase('숙소에서 길찾기','Directions from EXTAY','宿からのルート','从住宿出发','從住宿出發');
    const details = phrase('공식 안내','Event details','公式案内','官方详情','官方詳情');
    const free = phrase('무료','Free','無料','免费','免費');
    const localDate = (date, year) => new Intl.DateTimeFormat(
      {ko:'ko-KR',en:'en-GB',ja:'ja-JP',zh:'zh-CN',tw:'zh-TW'}[language],
      {timeZone:'UTC',year:year?'numeric':undefined,month:language==='en'?'short':'numeric',day:'numeric'}
    ).format(new Date(date+'T00:00Z'));

    deck.innerHTML = cards.map(event => {
      const {id, title, category, venue, note, date, offset, sessions, start, end, url} = event;
      const when = offset === 0 ? phrase('오늘','Today','本日','今天','今天')
        : offset === 1 ? phrase('내일','Tomorrow','明日','明天','明天')
        : phrase('진행 중','Now open','開催中','进行中','進行中');
      const nextDay = phrase('다음 날','next day','翌日','次日','翌日');
      const times = sessions.map(({open,close,closeDate,note:show},index) => {
        const closing = '<time datetime="' + closeDate + 'T' + close + '+09:00">' + close + '</time>';
        if (offset < 0) {
          const until = phrase('{time}까지','until {time}','{time}まで','至 {time}','至 {time}');
          return when + ' · ' + until.replace('{time}',closing);
        }
        const label = index ? esc(t(show)) : when;
        const overnight = closeDate !== date ? nextDay + ' ' : '';
        return label + ' <time datetime="' + date + 'T' + open + '+09:00">' + open + '</time>–' + overnight + closing;
      }).join('<br>');
      const route=naverDirections(stayPoint(),`${event.coordinates},${encodeURIComponent(event.destination)},,`);
      const name = esc(t(title));
      const yearsDiffer = start.slice(0,4) !== end.slice(0,4);
      return `<article class="event-card" data-event="${id}" aria-labelledby="event-${id}">
        <header>
          <svg class="event-art" viewBox="0 0 142 76" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${eventSketches[id]}</svg>
          <p class="event-type"><span>${event.fee ? esc(t(event.fee)) : free}</span> ${esc(t(category))}</p>
          <h3 id="event-${id}">${name}</h3>
        </header>
        <p class="event-venue">${esc(t(venue))} · ${esc(t(note))}</p>
        <div class="event-hours">
          <p>${icon('book')}<span><time datetime="${start}">${localDate(start,yearsDiffer || language!=='en')}</time> – <time datetime="${end}">${localDate(end,yearsDiffer || language==='en')}</time></span></p>
          <p><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg><span>${times}</span></p>
        </div>
        <div class="event-links">
          <a href="${esc(route)}" target="_blank" rel="noopener noreferrer" aria-label="${directions} · ${name}">${icon('nearby')}${directions}</a>
          <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${details} · ${name}">${details}<span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
    }).join('');

    const items = Array.from(deck.children);
    let current = -1;
    function select(index) {
      if (index === current || !items[index]) return;
      current = index;
      $('.events-count',nav).textContent = (index+1)+' / '+items.length;
      items.forEach((item, i) => {
        item.setAttribute('aria-current',String(i === index));
        item.inert = i !== index;
      });
      lastEventId=cards[index].id;
    }
    function go(index) {
      const target = (index+items.length)%items.length;
      deck.scrollTo({left:target*deck.clientWidth,behavior:'instant'});
      select(target);
    }
    prev.onclick = () => go(current-1);
    next.onclick = () => go(current+1);
    deck.onscroll = () => {
      if (deck.isConnected && deck.clientWidth) select(Math.round(deck.scrollLeft/deck.clientWidth));
    };
    go(Math.max(0, cards.findIndex(card => card.id === lastEventId)));
  }

  // Recheck the next opening when a guest returns to a tab or leaves it open overnight.
  window.addEventListener('pageshow',renderLocalEvents);
  document.addEventListener('visibilitychange',() => {
    if (!document.hidden) renderLocalEvents();
  });
  setInterval(() => {
    if (!document.hidden) renderLocalEvents();
  }, 60000);

  function showHomeSection(){
    if(location.hash==='#localEvents'&&$('#localEvents:not([hidden])'))showHomePanel('localEvents');
    if(location.hash==='#booking'||location.hash==='#before-booking')showHomePanel(location.hash.slice(1));
  }

  function home(){
    const quick=[['checkin','checkIn','16:00'],['checkin','checkOut','11:00'],['transport','transport',text(L('부전역 도보 5–8분','Bujeon · 5–8 min walk','釜田駅 徒歩5–8分','釜田站步行5–8分钟','釜田站步行5–8分鐘'))],['wifi','wifi','5G · 2.4G']];
    const localTeaser=(destination,place,label)=>{const photo=D.localPhotos[place.id];return `<a class="atelier-local-card" href="#${destination}"><img src="${esc(photo.file)}" width="${photo.width}" height="${photo.height}" alt="${text(place.title)}" loading="lazy" decoding="async"><small>${label}</small><span>${tr(destination)}<i aria-hidden="true">↗</i></span></a>`;};
    const roomPhoto=(id,number,wide=false)=>`<a href="#gallery"${wide?' class="atelier-room-wide"':''} aria-label="${text(D.captions[id])}">${img(id,'loading="lazy"')}<span aria-hidden="true">${String(number).padStart(2,'0')}</span></a>`;
    return `
    <section class="cover atelier-cover" aria-label="${text(L('익스테이 전포의 첫 장면','Your first look at EXTAY JEONPO','EXTAY JEONPOの最初の風景','EXTAY JEONPO的第一印象','EXTAY JEONPO的第一印象'))}">
      ${homePhotoCarousel('hero')}
      <div class="cover-title"><p class="cover-location">BUSAN · PRIVATE STAY</p><h1 aria-label="${language==='ko'?'익스테이 전포 | EXTAY JEONPO':'EXTAY JEONPO'}"><img class="cover-logo" src="assets/images/extay-logo-white.svg?v=20261113-logo1" width="518" height="155" alt="EXTAY"><span>JEONPO</span></h1><p class="cover-tagline">${text(L('부산 전포, 함께 머무는 우리만의 집.','Your private place, together in Jeonpo.','釜山・全浦、みんなで過ごす私たちの家。','釜山田浦，与旅伴共享的私人空间。','釜山田浦，與旅伴共享的私人空間。'))}</p></div>
      <button type="button" class="cover-scroll" data-cover-scroll aria-label="${text(L('아래 안내 보기','Scroll to the stay guide','下の滞在案内を見る','查看下方入住指南','查看下方入住指南'))}">SCROLL<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
    </section>
    ${concierge()}
    ${localEventsSection()}
    <section class="essentials section" id="stay-essentials"><div class="section-heading"><div><p class="eyebrow">STAY ESSENTIALS</p><h2>${text(L('숙소 정보 한눈에 보기','Your stay at a glance','宿泊情報をひと目で','住宿信息一览','住宿資訊一覽'))}</h2></div></div><div class="essential-grid">${quick.map(([r,k,v])=>`<a href="#${r}">${icon(k==='checkOut'?'checkout':r)}<span>${tr(k)}</span><strong>${v}</strong><i aria-hidden="true">↗</i></a>`).join('')}</div><a href="#transport" class="arrival-note"><strong>${tr('stairs')} · ${tr('noParking')}</strong><span>${text(D.home.floorBody)}</span><span aria-hidden="true">↗</span></a></section>
    <section class="intro section" id="introduction"><p class="eyebrow">THE JEONPO STAY</p><h2>${lines(L('부산 전포의 풍경을,\n우리만의 속도로.','A view of Jeonpo.\nA pace of your own.','釜山・全浦の風景を、\n自分たちのペースで。','以自己的节奏，\n看釜山田浦的风景。','以自己的節奏，\n看釜山田浦的風景。'))}</h2><div class="intro-copy"><p>${text(D.home.introBody)}</p></div></section>
    <section class="atelier-spaces section"><div class="section-heading"><div><p class="eyebrow">ROOMS & LITTLE DETAILS</p><h2>${text(L('거실부터 테라스까지.','From living room to terrace.','リビングからテラスまで。','从客厅到露台。','從客廳到露台。'))}</h2></div></div>${roomPhoto(3,1,true)}<div class="atelier-room-pair">${roomPhoto(6,2)}${roomPhoto(25,3)}</div>${roomPhoto(22,4,true)}<div class="atelier-room-pair">${roomPhoto(16,5)}${roomPhoto(29,6)}</div>${link('gallery',tr('viewAll'),'outline-button atelier-view-all')}</section>
    <section class="atelier-local section"><p class="eyebrow">OUT IN JEONPO</p><h2>${text(L('골목의 커피, 부산의 바다.','Coffee in the lanes. Sea air in Busan.','路地のコーヒー、釜山の海。','巷里的咖啡，釜山的海。','巷裡的咖啡，釜山的海。'))}</h2><p>${text(L('가까운 전포의 맛집부터 부산의 풍경까지, 오늘의 동선을 골라보세요.','Find your next stop, from nearby Jeonpo cafés to the sights of Busan.','全浦のグルメから釜山の風景まで、今日の行き先を。','从田浦附近的餐厅咖啡馆到釜山风景，选择今天的去处。','從田浦附近的餐廳咖啡館到釜山風景，選擇今天的去處。'))}</p><div class="atelier-local-grid">${localTeaser('nearby',D.dining[0],'FOOD & CAFÉS')}${localTeaser('tours',D.sights.find(x=>x.id==='sea'),'BUSAN & BEYOND')}</div></section>
    ${D.renderBookingQuestions(language)}
    <section class="booking-section section" id="booking" tabindex="-1" aria-labelledby="booking-title">
      <div class="booking-heading"><p class="eyebrow">YOUR NEXT STAY</p>
        <a href="#before-booking">${text(L('예약 전 질문','Booking FAQ','予約前の質問','预订常见问题','預訂常見問題'))} <span aria-hidden="true">↑</span></a>
      </div>
      <h2 id="booking-title">${tr('bookingTitle')}</h2>
      ${stats()}
      <div class="stay-access"><span>${tr('stairs')}</span><span>${tr('noParking')}</span></div>
      <p>${tr('bookingBody')}</p>
      <p class="stay-message">${tr('askBody')}</p>
      ${ext(D.bookingUrl,tr('bookingCta'),'primary-button')}
    </section>${footer()}`;
  }
  // Curated mixed spreads: broad room views alternate with intimate details.
  const galleryEditorialBands=[[[1],[]],[[25],[29]],[[9],[]],[[16],[30,13]],[[22],[]],[[7,19],[5]],[[3],[]],[[27],[6]],[[18],[]],[[23],[12,14]],[[8],[]],[[4],[24]],[[10],[]],[[15],[11,31]],[[26],[2]],[[20],[32,34]],[[21],[]],[[28],[33]],[[17],[35]]];
  const galleryPhotoOrder=galleryEditorialBands.flat(2);
  const galleryItems=()=>category==='all'?galleryPhotoOrder.map(id=>D.gallery.find(photo=>photo.id===id)):D.gallery.filter(photo=>photo.category===category);
  function galleryPhotos(items){
    const bands=[],gap=8,layouts=[];
    if(category==='all'){
      const indices=new Map(items.map((photo,index)=>[photo.id,index]));
      layouts.push(...galleryEditorialBands.map(columns=>columns.map(ids=>ids.map(id=>indices.get(id)))));
    }else{
      for(let base=0;base<items.length;base+=10){
        for(const pattern of [[[0],[]],[[1],[2]],[[3],[4]],[[5],[]],[[6],[7]],[[8],[9]]])layouts.push(pattern.map(offsets=>offsets.map(offset=>base+offset)));
      }
    }
    const heightRatio=index=>{const [width,height]=D.photoSizes[items[index].id];return height/width;};
    for(const layout of layouts){
        const columns=layout.map(indices=>indices.filter(index=>index<items.length));
        const paired=columns.every(column=>column.length),rows=Math.max(...columns.map(column=>column.length));
        if(!rows)continue;
        // Balance the two natural-height columns, including their internal gaps.
        const sums=columns.map(column=>column.reduce((sum,index)=>sum+heightRatio(index),0));
        const share=sums[1]/(sums[0]+sums[1]);
        const bias=(columns[1].length-columns[0].length)*gap/(sums[0]+sums[1]);
        const placements=columns.flatMap((column,columnIndex)=>column.map((index,rowIndex)=>({index,column:columnIndex+1,row:rowIndex+1,span:rows===2&&column.length===1?2:1})));
        const photos=placements.sort((a,b)=>a.index-b.index).map(({index,column,row,span})=>{
          const photo=items[index],[width,height]=D.photoSizes[photo.id],number=String(index+1).padStart(2,'0');
          return `<button type="button" class="gallery-item photo-button" data-photo="${photo.id}" style="--photo-ratio:${width}/${height};grid-column:${paired?column:1};grid-row:${row}/span ${span}" aria-label="${number} · ${text(D.captions[photo.id])} · ${tr('zoomIn')}">${img(photo.id,'loading="lazy"')}<span class="gallery-number" aria-hidden="true">${number}</span></button>`;
        }).join('');
        bands.push(`<div class="gallery-band${paired?'':' single'}" style="--gallery-left-share:${share.toFixed(10)};--gallery-left-bias:${bias.toFixed(6)}px">${photos}</div>`);
    }
    return bands.join('');
  }
  function galleryIntroduction(){
    const title=L('한 식탁에 모이는 저녁','An evening around the table','食卓を囲む夕暮れ','围坐一桌的傍晚','圍坐一桌的傍晚');
    const story=L(
      '통창 너머 전포에 하나둘 불이 켜지면, 오늘 걸었던 골목 이야기가 식탁 위로 이어집니다. 거실부터 테라스까지 한 층을 오롯이 한 팀만 사용합니다.',
      'As the lights come on across Jeonpo, gather around the oak table and trade stories about the streets you explored. From the living room to the terrace, the whole floor is yours.',
      '大きな窓の向こうに全浦の明かりが灯る頃、食卓を囲んで今日歩いた路地の話を。リビングからテラスまで、ワンフロアを一組だけでお使いいただけます。',
      '落地窗外，田浦的灯火渐次亮起。围坐在餐桌旁，聊聊今天走过的小巷。从客厅到露台，整层空间只属于你们。',
      '落地窗外，田浦的燈火漸次亮起。圍坐在餐桌旁，聊聊今天走過的小巷。從客廳到露臺，整層空間只屬於你們。'
    );
    const rows=[
      [L('침실 2개','2 bedrooms','寝室2室','2间卧室','2間臥室'),L('방마다 퀸 베드 2개 · 총 4개','2 queen beds per room · 4 in all','各室クイーンベッド2台・計4台','每间2张大床，共4张','每間2張雙人床，共4張')],
      [L('욕실 2개','2 bathrooms','浴室2室','2间浴室','2間浴室'),L('각각 세면대와 샤워 공간','A sink and shower in each','各室に洗面台とシャワー','均有洗手台和淋浴区','均有洗手台和淋浴區')],
      [L('생활 공간','Living areas','居住スペース','起居空间','起居空間'),L('거실·다이닝, 주방, 테라스','Living and dining room, kitchen, terrace','リビング・ダイニング、キッチン、テラス','客厅、餐厅、厨房、露台','客廳、餐廳、廚房、露臺')]
    ];
    const bedding=L('9~10인 이용 시 침구 구성은 예약 전에 호스트에게 확인해 주세요.','For 9 or 10 guests, please confirm bedding with the host before booking.','9〜10名の場合は、ご予約前に寝具の構成をホストにご確認ください。','9至10人入住时，请在预订前向房东确认寝具安排。','9至10人入住時，請在預訂前向房東確認寢具安排。');
    return `<header class="gallery-reference-head"><p>SPACE GALLERY</p><h1>${tr('gallery')}</h1></header>
      <section class="stay-story" aria-labelledby="story-title">
        <div class="story-byline" lang="en"><span>STAY STORY</span><span>EXTAY JEONPO · BUSAN</span></div>
        <h2 id="story-title">${text(title)}</h2>
        <p class="gallery-lead">${text(story)}</p>
      </section>
      <table class="gallery-facts">
        <caption><span>${text(L('객실 구성','Room layout','客室の構成','客房布局','客房配置'))}</span><strong>${text(L('한 팀 단독 · 최대 10인','Up to 10 guests','1組貸切・最大10名','整层独享 · 最多10人','整層獨享 · 最多10人'))}</strong></caption>
        <tbody>${rows.map(([name,detail])=>`<tr><th scope="row">${text(name)}</th><td>${text(detail)}</td></tr>`).join('')}</tbody>
      </table>
      <p class="gallery-bedding">${text(bedding)}</p>`;
  }
  const roomAlbums=[
    ['living',1,'M6 17V9q0-4 4-4h12q4 0 4 4v8M9 17v-2a3.5 3.5 0 0 0-7 0v7q0 3 3 3h22q3 0 3-3v-7a3.5 3.5 0 0 0-7 0v2ZM6 25v3m20-3v3'],
    ['bedroom1',15,'M4 17V9q0-3 3-3h18q3 0 3 3v8M7 17v-4q0-2 2-2h4q3 0 3 3v3m0-3q0-3 3-3h4q2 0 2 2v4M5 17h22q3 0 3 3v4H2v-4q0-3 3-3ZM5 24v3m22-3v3'],
    ['bedroom2',22,'M4 18v-7q0-3 3-3h10M7 18v-3q0-2 2-2h4q3 0 3 3v2m0-2q0-3 3-3h1M5 18h22q3 0 3 3v3H2v-3q0-3 3-3ZM5 24v3m22-3v3M25 2q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Z'],
    ['kitchen',10,'M4 9h24v19H4zM4 15h24M9 12h1m5 0h1m5 0h1M9 19h14v5H9zM8 6h5m6 0h5'],
    ['terrace',29,'M2 13 16 4l14 9H2ZM16 4v23m-5 0h10M3 18l2 5h6M5 23v4m6-4v4M29 18l-2 5h-6m6 0v4m-6-4v4'],
    ['bath',30,'M4 24V8a5 5 0 0 1 5-5h7a4 4 0 0 1 4 4v2m-7 7a7 7 0 0 1 14 0H13Zm2 4-1 2m6-2v2m5-2 1 2m-12 3-1 2m7-2v2m6-2 1 2']
  ];
  const chevron=(left=false)=>`<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${left?'m15 6-6 6 6 6':'m9 6 6 6-6 6'}"/></svg>`;
  const albumTitle=id=>id==='all'?L('전체 사진','All photos','すべての写真','全部照片','全部相片'):D.ui[id];
  function gallery(){
    if(!category){
      const cards=roomAlbums.map(([id,cover,d])=>`<a class="room-choice" id="album-${id}" href="#gallery/${id}" data-room="${id}">
        ${img(cover,'loading="lazy" aria-hidden="true"')}
        <svg class="room-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg>
        <span><strong>${text(albumTitle(id))}</strong></span>${chevron()}</a>`).join('');
      return `<section class="gallery-section section">${galleryIntroduction()}
        <section id="roomDirectory" aria-labelledby="room-list-title">
          <div class="album-heading"><h2 id="room-list-title">${text(L('공간별 사진','By space','空間別の写真','按空间浏览','依空間瀏覽'))}</h2>
          <a href="#gallery/all" id="album-all" data-room="all">${text(albumTitle('all'))} (${D.gallery.length}) ${chevron()}</a></div>
          <div class="room-grid">${cards}</div>
        </section></section>${footer()}`;
    }
    const items=galleryItems();
    const hint=items.length>1?L('사진을 누르면 확대됩니다. 좌우로 밀어 다른 사진을 보세요.','Tap a photo to enlarge it. Swipe left or right to browse.','写真をタップして拡大し、左右にスワイプしてご覧ください。','点按照片放大，左右滑动切换照片。','點按相片放大，左右滑動切換相片。'):L('사진을 누르면 확대됩니다.','Tap the photo to enlarge it.','写真をタップして拡大できます。','点按照片放大。','點按相片放大。');
    return `<section class="gallery-section section">
      <header class="gallery-reference-head"><p>SPACE GALLERY</p><h1>${text(albumTitle(category))}</h1></header>
      <a href="#gallery" class="room-back">${chevron(true)}${text(L('목록으로','All albums','一覧へ','返回列表','返回列表'))}</a>
      <p class="album-hint">${items.length>1?'<span aria-hidden="true" class="guide-swipe-hand">swipe</span>':''}${text(hint)}</p>
      <div class="gallery-grid natural-photos">${galleryPhotos(items)}</div></section>${footer()}`;
  }
  function guideIndex(){return `${heading('YOUR STAY, MADE EASY',D.ui.guide,D.ui.infoBody)}<section class="guide-index section"><div class="guide-rows">${guideRows()}</div><div class="guide-message">${icon('checkin')}<p>${tr('message')}</p></div></section>${footer()}`;}
  const airportOpenGuides=new Set();
  const airportDirections=['arrival','departure'];
  let airportDirection='';
  const groupList=[
    {id:'climate',art:'climate',title:L('냉방·난방','Heating & cooling','冷暖房','冷暖空调','冷暖空調'),ids:['living-ac','bedroom-ac','floor','fan']},
    {id:'tv',art:'tv',title:L('객실 TV','TVs','テレビ','电视','電視'),ids:['tv','mobile-tv']},
    {id:'bathroom',art:'facilities',title:L('욕실 온수','Hot water','浴室のお湯','浴室热水','浴室熱水'),ids:['hot-water']},
    {id:'kitchen',art:'kitchen',title:L('주방 가전','Kitchen','キッチン家電','厨房电器','廚房電器'),ids:['hob','microwave','coffee','water','kettle']},
    {id:'laundry',art:'laundry',title:D.ui.laundry,ids:['washer','dryer']},
    {id:'waste',art:'trash',title:L('분리배출','Waste & recycling','ごみの分別','垃圾分类','垃圾分類'),ids:[]}
  ];
  const deviceCards=[...D.guides.appliances.cards,...D.guides.laundry.cards.filter(c=>c.id)];
  const applianceCard=id=>deviceCards.find(card=>card.id===id);
  const applianceSpace=id=>groupList.find(group=>group.id===id);
  const groupURL=(group,device)=>'#appliances/'+group.id+(device&&device!==group.ids[0]?'/'+device:'');
  function pageKey(){
    if(route==='gallery'&&category)return 'gallery/'+category;
    if(route==='appliances'&&applianceSpaceId)return groupURL(applianceSpace(applianceSpaceId),applianceId).slice(1);
    if(route==='airport'&&airportDirection)return route+'/'+airportDirection;
    return route;
  }
  function resolvePage(hash){
    const [base,entry,device,...extra]=hash.split('/');
    const page={route:'home',space:'',id:'',album:'',direction:''};
    if(base==='gallery'){
      const valid=entry==='all'||roomAlbums.some(([key])=>key===entry);
      return {...page,route:base,album:valid&&!device?entry:''};
    }
    if(base==='airport')return {...page,route:base,direction:!device&&airportDirections.includes(entry)?entry:''};
    // Previously shared links to single appliances, laundry and waste stay valid.
    if(['appliances','laundry','waste'].includes(base)){
      const key=base==='appliances'?entry:base;
      const requested=base==='appliances'?device:entry;
      const group=applianceSpace(key)||groupList.find(x=>x.ids.includes(key))||
        (key==='living'?groupList.find(x=>x.ids.includes(requested))||applianceSpace('climate'):null);
      if(!group||extra.length)return {...page,route:'appliances'};
      const selected=group.ids.includes(requested)?requested:group.ids.includes(key)?key:group.ids[0];
      return {...page,route:'appliances',space:group.id,id:selected||''};
    }
    if(['home','guide','transport','nearby','tours','wifi','checkin','rules'].includes(base))page.route=base;
    return page;
  }
  function applyPage(page){
    route=page.route;applianceId=page.id;applianceSpaceId=page.space;category=page.album;airportDirection=page.direction;
  }
  function controlMarkers(marks){
    const arrows=[],labels=[];
    for(const [step,key,x,y,tips,above] of marks){
      const label=t(D.controlWords[key]);
      for(const [tx,ty] of tips){
        const angle=Math.atan2(ty-y,tx-x)*180/Math.PI;
        const length=Math.hypot(tx-x,ty-y),neck=length-7;
        const base=step?0:Math.min(neck,11*length/Math.abs(ty-y),Math.max(17,label.length*4.5)*length/Math.abs(tx-x));
        // Keep the tip anchored to the edge of the button in both viewers.
        arrows.push(`<path class="control-arrow" transform="translate(${x} ${y}) rotate(${angle})"
          d="M${base} -.8 H${neck} V-3.4 L${length} 0 L${neck} 3.4 V.8 H${base} Z"/>`);
      }
      const ly=step?(above?-19:19):0;
      labels.push(`<g class="control-marker" transform="translate(${x} ${y})">
        ${step?`<circle r="9"/><text class="control-number" dy=".35em">${step}</text>`:''}
        <text class="control-word" y="${ly}" dy=".34em">${esc(label)}</text>
      </g>`);
    }
    return `<g aria-hidden="true" text-anchor="middle">${arrows.join('')}${labels.join('')}</g>`;
  }
  function guideImage(slide,{crop,alt=t(slide.title),eager=false,marks=[],frame}={}){
    const source=slide.photo!==undefined?`assets/images/photo-${String(slide.photo).padStart(2,'0')}.webp`:guideMediaUrl(slide.file);
    const [width,height]=slide.photo!==undefined?D.photoSizes[slide.photo]:[slide.width,slide.height];
    if(!crop)return `<img class="guide-image" src="${esc(source)}" width="${width}" height="${height}" alt="${esc(alt)}" loading="${eager?'eager':'lazy'}" decoding="async">`;
    const photo=`<image href="${esc(source)}" width="${width}" height="${height}"/>`;
    if(!frame)return `<svg class="guide-image" width="${crop[2]}" height="${crop[3]}" viewBox="${crop.join(' ')}" role="img" aria-label="${esc(alt)}" focusable="false">${photo}</svg>`;
    const [left,top,w,h]=frame;
    return `<svg class="guide-image control-plate" width="300" height="${h}" viewBox="0 0 300 ${h}" role="img" aria-label="${esc(alt)}" focusable="false">
      <svg x="${left}" y="${top}" width="${w}" height="${w*crop[3]/crop[2]}" viewBox="${crop.join(' ')}" overflow="hidden">${photo}</svg>
      ${controlMarkers(marks)}
    </svg>`;
  }
  function guideFigure(slide,{crop,alt,caption=false,eager=false,primary=false}={}){
    const [width,height]=crop?crop.slice(2):slide.photo!==undefined?D.photoSizes[slide.photo]:[slide.width,slide.height];
    return `<figure class="guide-figure${primary?' guide-figure-primary':''}" style="--guide-ratio:${width/height}">${guideImage(slide,{crop,alt,eager})}${caption?`<figcaption>${text(slide.title)}</figcaption>`:''}</figure>`;
  }
  const guideArtwork=slide=>slide.manual||slide.manufacturer||slide.illustration;
  function deviceTip(c){
    const tip=D.deviceTips[c.id];
    return tip?`<aside class="device-tip"><h3>${text(tip.title)}</h3><p>${text(tip.body)}</p></aside>`:'';
  }
  function deviceModel(c){
    return c.model?`<p class="appliance-model">${text(D.applianceUI.model)} · ${esc(c.model)}</p>`:'';
  }
  const deviceLabels={
    'living-ac':L('거실 에어컨','Living room AC','リビング冷房','客厅空调','客廳空調'),
    'bedroom-ac':L('침실 에어컨','Bedroom AC','寝室冷房','卧室空调','臥室空調'),
    floor:L('바닥난방','Floor heating','床暖房','地暖','地暖'),
    fan:L('실링팬·조명','Fan & lights','ファン・照明','吊扇和灯','吊扇和燈'),
    tv:L('거실 TV','Living room TV','リビングTV','客厅电视','客廳電視'),
    'mobile-tv':L('이동형 TV','Portable TV','移動式TV','移动电视','移動電視'),
    hob:L('전기 쿡탑','Cooktop','コンロ','电炉','電爐'),
    microwave:L('전자레인지','Microwave','電子レンジ','微波炉','微波爐'),
    coffee:L('커피머신','Coffee','コーヒー','咖啡机','咖啡機'),
    water:L('정수기','Water','浄水器','净水器','飲水機'),
    kettle:L('전기포트','Kettle','ケトル','电水壶','電熱壺'),
    washer:L('세탁기','Washer','洗濯機','洗衣机','洗衣機'),
    dryer:L('건조기','Dryer','乾燥機','烘干机','烘乾機')
  };
  function drawing(id){
    const rule=id.startsWith('rule-');
    return `<svg class="${rule?'rule':'facility'}-drawing" viewBox="${rule?'0 0 64 64':'0 0 112 76'}" aria-hidden="true" focusable="false"><use href="assets/images/facility-drawings.svg#${id}"></use></svg>`;
  }
  function houseRules(){
    const icons=['rule-smoke','rule-guests','rule-quiet','rule-camera','rule-cooking'];
    return `<article id="rulesContent" class="house-rules" aria-labelledby="rulesTitle" tabindex="-1">
      <header class="rules-heading">${drawing('rule-list')}<div>
        ${language==='en'?'':'<small lang="en">HOUSE RULES</small>'}
        <h2 id="rulesTitle">${tr('rules')}</h2>
      </div></header>
      <div class="rules-body">
        <p>${text(L('모두가 편안히 머물 수 있도록 아래 규칙을 지켜 주세요.','Please follow these rules so everyone can enjoy their stay.','皆さまが快適に過ごせるよう、以下のルールをお守りください。','为了让大家都能舒适入住，请遵守以下规则。','為了讓大家都能舒適入住，請遵守以下規則。'))}</p>
        <ul class="rules-unordered">${D.guides.rules.cards.map((c,i)=>`<li>${drawing(icons[i])}<span>${text(c.text)}</span></li>`).join('')}</ul>
      </div></article>`;
  }
  function applianceDeviceGuide(c){
    const u=D.applianceUI;
    const {controls,controlAlt,controlCrop}=D.applianceCatalog[c.id]||{};
    const slides=D.deviceMedia[c.id];
    const firstPhoto=slides.find(s=>!guideArtwork(s)&&!s.source);
    const ordered=[...slides.filter(guideArtwork),...slides.filter(s=>!guideArtwork(s))].map(slide=>{
      const plate=D.guidePlates[slide.photo??slide.file.split('/').pop()]||(slide===firstPhoto?controls:null);
      const title=slide===firstPhoto&&slide.title===D.ui.guidePhoto?u.controlLabels[c.id]||c.title:slide.title;
      if(!plate)return slide===firstPhoto&&controlCrop?{...slide,title,view:{crop:controlCrop}}:{...slide,title};
      const names=plate.marks.map(([n,key])=>[n||'',t(D.controlWords[key])].join(' ').trim()).join(' · ');
      const alt=plate===controls&&controlAlt?t(controlAlt):t(title)+' · '+names;
      return {...slide,title,view:{...plate,alt}};
    });
    const stepCount=c.id.endsWith('-ac')?3:c.id==='floor'?2:c.steps.length;
    return `<div class="manual-content" id="manualContent">
      ${deviceCarousel(c,ordered)}
      ${c.text?`<p class="manual-landing">${text(c.text)}</p>`:''}
      <ol class="steps">${c.steps.slice(0,stepCount).map(s=>`<li>${text(s)}</li>`).join('')}</ol>
      ${c.steps.slice(stepCount).map(s=>`<p class="manual-landing">${text(s)}</p>`).join('')}
      ${c.id==='hob'?`<p class="manual-note">${text(u.hobManualNote)}</p>`:''}
      ${c.caution?`<aside class="device-caution"><strong>${tr('guideCaution')}</strong><p>${text(c.caution)}</p></aside>`:''}
      ${deviceTip(c)}${deviceModel(c)}
    </div>`;
  }
  function facilityDetail(group){
    const total=groupList.length,index=groupList.indexOf(group);
    function neighbor(direction){
      const other=groupList[(index+total+direction)%total];
      return `<a class="facility-switch" data-appliance-entry href="${groupURL(other)}" aria-label="${text(other.title)}">${chevron(direction<0)}</a>`;
    }
    const back=L('전체 목록','All facilities','一覧に戻る','全部设施','全部設施');
    const waste=D.guides.laundry.cards.slice(2);
    const picks=group.ids.map(id=>`<button type="button" data-manual="${id}" aria-pressed="${applianceId===id}" aria-controls="manualContent">${text(deviceLabels[id]||applianceCard(id).title)}</button>`).join('');
    const hint=group.id==='laundry'?D.guides.laundry.lead:null;
    return `<div id="facilityDetail">
      <nav class="facility-controls" aria-label="${tr('appliances')}">
        <a href="#appliances" class="facility-return">${chevron(true)}${text(back)}</a>
        ${neighbor(-1)}<span class="facility-count">${index+1} / ${total}</span>${neighbor(1)}
      </nav>
      <article class="facility-sheet" aria-labelledby="facilityTitle">
        <header>${drawing(group.art)}<h2 id="facilityTitle">${text(group.title)}</h2></header>
        ${hint?`<p class="manual-landing">${text(hint)}</p>`:''}
        ${group.ids.length>1?`<div class="manual-picks">${picks}</div>`:''}
        ${applianceId?applianceDeviceGuide(applianceCard(applianceId)):
          `<ol class="steps">${waste.map(c=>`<li>${text(c.text)}</li>`).join('')}</ol>
           ${guideFigure({photo:57,title:D.captions[57]},{crop:[118,497,1158,432]})}`}
      </article></div>`;
  }
  function appliancesPage(){
    const group=applianceSpace(applianceSpaceId);
    const cards=groupList.map(g=>`<a href="${groupURL(g)}" class="device-action" id="facility-${g.id}" data-appliance-entry>
      ${drawing(g.art)}<span>${text(g.title)}</span>${chevron()}</a>`).join('');
    return `<section class="jp-facilities section">
      <header class="gallery-reference-head"><p>ROOMS &amp; FACILITIES</p><h1>${tr('appliances')}</h1></header>
      ${group?facilityDetail(group):`<div id="facilityIndex"><nav class="device-actions" aria-label="${tr('appliances')}">${cards}</nav>${houseRules()}</div>`}
      ${group?.ids.length?`<aside class="device-support"><p>${tr('deviceHelp')}</p>${ext(D.bookingUrl,tr('ask'))}</aside>`:''}
    </section>${footer()}`;
  }
  function wifiPage(){
    const [network,help]=D.guides.wifi.cards;
    return `${heading('STAY CONNECTED',D.ui.wifi)}
      <section class="section wifi-content" aria-label="Wi-Fi">
        <p>${text(network.text)}</p>
        <div class="wifi-network-grid">${D.wifiNetworks.map(n=>`<div class="wifi-network">
          <small>${esc(n.band)}</small><code>${esc(n.name)}</code>
          <button class="copy-button" data-copy="${esc(n.name)}" aria-label="${tr('copyNetwork')} · ${esc(n.name)}">${text(L('복사','Copy','コピー','复制','複製'))} <span aria-hidden="true">⧉</span></button>
        </div>`).join('')}</div>
        <p class="wifi-help"><strong>${text(help.title)}</strong> ${text(help.text)}</p>
      </section>${footer()}`;
  }
  function checkinPage(){
    const g=D.guides.checkin,[arrival,luggage,departure]=g.cards;
    const photos=[arrival.image,...arrival.photos].map(photo=>({photo,title:D.captions[photo]}));
    const checklistTitles=[
      L('식기 정리','Dishes','食器','餐具','餐具'),
      L('분리배출','Sort waste','ゴミの分別','垃圾分类','垃圾分類'),
      L('수건 모으기','Used towels','タオル','收好毛巾','收好毛巾'),
      L('전원 · 문 확인','Power & doors','電源・戸締まり','电源与门窗','電源與門窗')
    ];
    return `${heading(g.label,g.title,g.lead)}
      <div class="checkin-page section">
        <div class="stay-times" aria-label="${text(L('입실·퇴실 시간','Arrival and departure times','チェックイン・アウト時間','入住与退房时间','入住與退房時間'))}">
          <button type="button" data-scroll="checkin-arrival"><span>${tr('checkIn')}</span><time datetime="16:00">16:00</time><span class="stay-time-note">${text(L('이후 · 셀프 체크인','From · self check-in','以降・セルフチェックイン','起 · 自助入住','起 · 自助入住'))}<span aria-hidden="true">↓</span></span></button>
          <button type="button" data-scroll="checkin-departure"><span>${tr('checkOut')}</span><time datetime="11:00">11:00</time><span class="stay-time-note">${text(L('까지 · 퇴실 준비','By · departure checklist','まで・出発の準備','前 · 退房准备','前 · 退房準備'))}<span aria-hidden="true">↓</span></span></button>
        </div>
        <aside class="stay-entry-note">${icon('checkin')}<div><h2>${text(L('출입번호 안내','Your entry code','入室コード','门锁密码','門鎖密碼'))}</h2><p>${text(arrival.text)}</p></div></aside>
        <section class="stay-section" id="checkin-arrival" aria-labelledby="checkin-arrival-title">
          <header class="stay-section-heading"><p class="eyebrow">01 / ARRIVAL</p><h2 id="checkin-arrival-title">${text(L('입실하기','Settling in','チェックイン','办理入住','辦理入住'))}</h2></header>
          <ol class="stay-arrival-steps">${arrival.steps.map(s=>`<li>${text(s)}</li>`).join('')}</ol>
          <div class="checkin-entry-photos">
            ${guideFigure(photos[0],{caption:true})}
            <div class="checkin-locks">${photos.slice(1).map(photo=>guideFigure(photo,{caption:true})).join('')}</div>
          </div>
          <a class="text-link" href="#transport">${text(L('건물까지 찾아오는 길','Directions to the building','建物へのアクセス','前往大楼的路线','前往大樓的路線'))}<span aria-hidden="true">↗</span></a>
        </section>
        <section class="stay-section" id="checkin-luggage" aria-labelledby="checkin-luggage-title">
          <p class="eyebrow">02 / LUGGAGE</p>
          <div class="stay-luggage-heading"><h2 id="checkin-luggage-title">${text(luggage.title)}</h2><p>${text(L('1층 계단 옆 · 무료 짐 보관','Free storage · beside the 1F stairs','1階の階段横・無料荷物預かり','1楼楼梯旁 · 免费寄存','1樓樓梯旁 · 免費寄存'))}</p></div>
          ${guideFigure({photo:luggage.image,title:D.captions[luggage.image]},{crop:[120,650,1010,700]})}
          <p class="stay-body">${text(luggage.text)}</p>
        </section>
        <section class="stay-section" id="checkin-departure" aria-labelledby="checkin-departure-title">
          <header class="stay-section-heading"><p class="eyebrow">03 / DEPARTURE</p><h2 id="checkin-departure-title">${text(L('떠나기 전, 네 가지만.','Four things before you go.','出発前に、4つだけ。','离开前，做好这四件事。','離開前，做好這四件事。'))}</h2></header>
          <ol class="stay-checklist">${departure.steps.map((s,i)=>`<li><span class="stay-check-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><h3>${text(checklistTitles[i])}</h3><p>${text(s)}</p></div></li>`).join('')}</ol>
          <aside class="stay-late-note"><h3>${text(L('조금 더 머물고 싶다면','Need a little longer?','もう少し滞在したい場合','想多住一会儿？','想多住一會兒？'))}</h3><p>${text(departure.text)}</p></aside>
        </section>
      </div>${footer()}`;
  }
  const arrivalSections = [
    ['arrival-routes', L('부산역','Busan Stn.','釜山駅','釜山站','釜山站')],
    ['arrival-walk', L('부전역 도보','Bujeon walk','釜田駅徒歩','釜田站步行','釜田站步行')],
    ['arrival-entry', L('건물 입구','Entrance','建物入口','建筑入口','建築入口')],
    ['arrival-luggage', L('짐·주차','Bags & parking','荷物・駐車','行李·停车','行李·停車')]
  ];
  function sectionMenu(sections, label){
    return `<nav class="section-menu" aria-label="${text(label)}">${sections.map(([id,title],i)=>
      `<button type="button" data-scroll="${id}" aria-controls="${id}"${i===0?' aria-current="location"':''}>${text(title)}</button>`
    ).join('')}</nav>`;
  }
  function arrivalPhotoGuide(id,title,preview,body){
    return `<section class="arrival-photo-guide" id="${id}" aria-labelledby="title-${id}"><header class="arrival-photo-heading"><h2 id="title-${id}">${text(title)}</h2><p>${preview}</p></header>${body}</section>`;
  }
  function busanStationGuide(){
    const stops=[[113,'부산역','Busan Station'],[114,'초량','Choryang'],[115,'부산진','Busanjin'],[116,'좌천','Jwacheon'],[117,'범일','Beomil'],[118,'범내골','Beomnaegol'],[119,'서면','Seomyeon'],[120,'부전','Bujeon']];
    return `<section class="busan-station-guide" id="arrival-routes" aria-labelledby="busan-station-title">
      <p class="rail-direction">${text(L('지하철 1호선 · 노포 방면','Line 1 · toward Nopo','地下鉄1号線・老圃方面','地铁1号线 · 老圃方向','地鐵1號線 · 老圃方向'))}</p>
      <h2 id="busan-station-title">${text(L('부산역 → 부전역','Busan Station → Bujeon','釜山駅 → 釜田駅','釜山站 → 釜田站','釜山站 → 釜田站'))}</h2>
      <p class="rail-summary">${text(L('7정거장 · 약 12분 · 환승 없음','7 stops · about 12 min · direct','7駅・約12分・乗換なし','7站 · 约12分钟 · 无需换乘','7站 · 約12分鐘 · 無需轉乘'))}</p>
      <p class="busan-station-lead">${text(L('KTX 부산역에서 지하철 1호선 부산역으로 이동한 뒤, 노포 방면 열차를 타세요.','From KTX Busan Station, follow signs to Metro Line 1 and board a train toward Nopo.','KTX釜山駅から地下鉄1号線の釜山駅へ進み、老圃方面に乗車してください。','从KTX釜山站前往地铁1号线釜山站，乘坐老圃方向列车。','從KTX釜山站前往地鐵1號線釜山站，搭乘老圃方向列車。'))}</p>
      <details class="busan-intermediate"><summary><span class="busan-stops-show">${text(L('중간 정차역 6개 보기','View 6 intermediate stops','途中の6駅を見る','查看6个中途站','查看6個中途站'))}</span><span class="busan-stops-hide">${text(L('중간 정차역 접기','Hide intermediate stops','途中駅を閉じる','收起中途站','收起中途站'))}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><ol class="busan-stops" aria-label="${text(L('부산역과 부전역 사이의 중간 정차역','Intermediate stations between Busan and Bujeon','釜山駅と釜田駅の間の途中駅','釜山站与釜田站之间的中途站','釜山站與釜田站之間的中途站'))}">${stops.slice(1,-1).map(([code,ko,en])=>`<li class="busan-stop"><span class="busan-stop-code">${code}</span><span class="busan-stop-name"><strong>${esc(language==='ko'?ko:en)}</strong><small lang="${language==='ko'?'en':'ko'}">${esc(language==='ko'?en:ko)}</small></span></li>`).join('')}</ol><p class="busan-stay-on">${text(L('서면역에서도 환승하지 않고, 다음 역인 부전역까지 계속 타세요.','Stay on the same train at Seomyeon; Bujeon is the next stop.','西面駅で乗り換えず、次の釜田駅までお乗りください。','在西面站不用换乘，继续乘坐一站到釜田站。','在西面站不用轉乘，繼續搭乘一站到釜田站。'))}</p><p class="busan-time-note">${text(L('열차 탑승 기준 · 대기·도보 시간 별도','Train ride only · waiting and walking are extra','乗車時間の目安・待ち時間と徒歩は別途','仅列车行程，等候及步行另计','僅列車車程，等候及步行另計'))}</p>${ext('https://data.humetro.busan.kr/homepage/cyberstation/map.do',text(L('부산교통공사 공식 노선도','Official Busan Metro map','釜山交通公社の公式路線図','釜山交通公社官方线路图','釜山交通公社官方路線圖')),'outline-button')}</details>
    </section>`;
  }
  function parkingCard(){
    const label=L('인근 유료 주차장','Nearby paid parking','近隣の有料駐車場','附近收费停车场','附近收費停車場');
    const lot=L('명성주차장','Myeongseong Parking','ミョンソン駐車場','明星停车场','明星停車場');
    const walk=L('건물 바로 옆 · 도보 약 30초','Next door · 30 sec on foot','建物の隣・徒歩約30秒','楼旁步行约30秒','大樓旁步行約30秒');
    const check=L('건물 내 주차는 불가합니다. 호스트가 안내한 요금이며, 이용 전 현장에서 요금과 빈자리를 확인해 주세요.',
      'No on-site parking. Rates are from the host. Confirm current rates and availability at the lot.',
      '建物内は駐車不可です。料金はホスト案内です。現地で料金と空車状況をご確認ください。',
      '楼内无法停车。以上价格由房东提供，请在现场确认费用及空位。',
      '樓內無法停車。以上價格由房東提供，請在現場確認費用及空位。');
    const rates=[[L('시간당','Per hour','1時間','每小时','每小時'),'3,000'],[L('일 주차','Per day','1日','每天','每天'),'20,000']];
    return `<article class="parking-panel">
      <p class="parking-type">${text(label)}</p>
      <h3>${text(lot)}</h3>
      ${language==='ko'?'':'<span lang="ko">명성주차장</span>'}
      <p>${text(walk)}</p>
      <dl>${rates.map(([unit,rate])=>`<div><dt>${text(unit)}</dt><dd>${language==='ko'?rate+'원':'₩'+rate}</dd></div>`).join('')}</dl>
      <p>${text(check)}</p>
      ${ext(N('명성주차장 부산 전포동 동성로113'),text(L('네이버 지도로 보기','Open Naver Map','NAVERマップで見る','查看 Naver 地图','查看 Naver 地圖')),'outline-button')}
    </article>`;
  }
  function arrivalCard(){
    return `<header class="page-heading arrival-heading"><p class="eyebrow">GETTING HERE</p><h1>${tr('transport')}</h1></header>
    <section class="arrival-address" aria-label="${tr('addressLabel')}">
      <div class="arrival-access"><strong>${tr('stairs')}</strong><span>${tr('noParking')}</span></div>
      <div class="arrival-address-row">
        <p>${language==='ko'?text(D.ui.address).replace('동성로 113','동성로&nbsp;113'):text(D.ui.address)}</p>
        <button type="button" class="copy-button" aria-label="${tr('copy')}" data-copy="${esc(D.address+', 5층')}">${text(L('복사','Copy','コピー','复制','複製'))}</button>
      </div>
      <div class="arrival-map-actions">
        ${ext(N(D.address),tr('naver'),'outline-button')}${ext(G(D.address),tr('google'),'outline-button')}
      </div>
    </section>`;
  }
  function transport(){const steps=[
    [45,L('부전역 2번 출구','Bujeon Station, Exit 2','釜田駅2番出口','釜田站2号出口','釜田站2號出口'),L('부산 도시철도 1호선 부전역 2번 출구로 나옵니다. 숙소까지 약 450m, 도보 약 5–8분입니다.','Take Exit 2 at Bujeon Station on Metro Line 1. Walk about 450 m, approximately 5–8 minutes.','地下鉄1号線釜田駅2番出口から約450m、徒歩約5–8分。','地铁1号线釜田站2号出口，约450米，步行约5–8分钟。','地鐵1號線釜田站2號出口，約450公尺，步行約5–8分鐘。')],
    [46,L('왼쪽으로 돌아 직진','Turn left and go straight','左へ進んで直進','左转后直行','左轉後直行'),L('출구에서 왼쪽으로 돌아 파리바게뜨 방향으로 직진합니다. 대한적십자사 간판을 지나 계속 걸어주세요.','Turn left toward Paris Baguette. Continue straight past the Red Cross sign.','出口から左、パリバゲット方面へ。赤十字の看板を過ぎて直進。','出站左转朝巴黎贝甜方向，经过红十字标识继续直行。','出站左轉朝巴黎貝甜方向，經過紅十字標示繼續直行。')],
    [50,L('푸드앤 마트 사거리','FOOD& intersection','FOOD&マートの交差点','FOOD&超市路口','FOOD&超市路口'),L('사거리에 있는 대형 식자재마트 FOOD&를 찾습니다. 횡단보도로 마트 방향으로 건넌 뒤, 마트를 끼고 왼쪽으로 약 100m 직진합니다.','Find the FOOD& supermarket at the intersection. Cross toward it, then turn left along the supermarket and walk about 100 m.','交差点のFOOD&へ横断歩道で渡り、マートを左へ約100m進みます。','找到路口FOOD&超市，过人行横道朝超市走，沿超市左转约100米。','找到路口FOOD&超市，過行人穿越道朝超市走，沿超市左轉約100公尺。')],
    [37,L('식당 옆 입구에서 5층으로','Beside the restaurant, up to 5F','食堂横の入口から5階へ','餐厅旁入口，上5楼','餐廳旁入口，上5樓'),L('하얀 5층 건물의 1층 ‘전포대패삼겹’ 식당을 찾습니다. 식당 바로 옆이 계단 입구입니다. 엘리베이터가 없으니 계단으로 5층까지 올라와 주세요.','Look for Jeonpo Daepae Samgyeop on the ground floor of a white five-storey building. The stairs are immediately beside it. Take them to the 5th floor; there is no elevator.','白い5階建て、1階「전포대패삼겹」のすぐ横が階段入口。エレベーターはなく、階段で5階へ。','找到白色5层楼房1楼“전포대패삼겹”餐厅，旁边为楼梯入口，无电梯，请上5楼。','找到白色5層樓房1樓「전포대패삼겹」餐廳，旁邊為樓梯入口，無電梯，請上5樓。')]
  ];const entry=arrivalPhotoGuide('arrival-entry',L('건물 입구','Building entrance','建物入口','建筑入口','建築入口'),text(L('전포대패삼겹 간판 왼쪽, 노란 원으로 표시한 계단 입구입니다. 계단으로 5층까지 올라와 주세요.','Use the stair entrance marked in yellow, to the left of the Jeonpo Daepae Samgyeop sign. Walk up to the 5th floor.','「전포대패삼겹」の看板左側、黄色の丸が階段入口です。階段で5階へお上がりください。','从전포대패삼겹招牌左侧黄色圆圈标出的楼梯入口进入，上5楼。','從전포대패삼겹招牌左側黃色圓圈標出的樓梯入口進入，上5樓。')),`<div class="building-photo"><button class="photo-button" data-photo="36"><span class="entrance-crop"><span class="entrance-photo-plane">${img(36,'loading="lazy"')}${entranceHighlight()}</span></span><span class="media-expand" aria-hidden="true">↗</span></button></div>`);
  const walk=arrivalPhotoGuide('arrival-walk',L('부전역 2번 출구 → 익스테이 전포','Bujeon Exit 2 → EXTAY JEONPO','釜田駅2番出口 → EXTAY JEONPO','釜田站2号出口 → EXTAY JEONPO','釜田站2號出口 → EXTAY JEONPO'),text(L('도보 5–8분 · 약 450m','5–8 min walk · about 450 m','徒歩5–8分・約450m','步行5–8分钟 · 约450米','步行5–8分鐘 · 約450公尺')),`<div class="walking-guide"><ol class="walking-steps">${steps.map(([photo,title,body],i)=>`<li><h3>${text(title)}</h3>${i===0?'':`<p>${text(body)}</p>`}<div class="walking-photo-frame" style="--guide-ratio:${D.photoSizes[photo][0]/D.photoSizes[photo][1]}">${guideImage({photo,title})}${walkingDirections(i)}</div></li>`).join('')}</ol></div>`);return `${arrivalCard()}<section class="transport-section section">${sectionMenu(arrivalSections,D.ui.transport)}${busanStationGuide()}${walk}${entry}<div class="transport-notes" id="arrival-luggage"><h2>${text(L('짐과 주차 안내','Luggage & parking','荷物と駐車のご案内','行李与停车','行李與停車'))}</h2>${parkingCard()}<article><h3>${text(L('짐이 많다면','With luggage','大きな荷物がある場合','携带较多行李时','攜帶較多行李時'))}</h3><p>${text(D.home.floorBody)}</p><p>${text(L('호스트는 부전역 6번 출구 엘리베이터 이용을 안내하고 있습니다. 택시에는 ‘부산진구 동성로 113’을 보여주세요. 1층 계단 옆에서 체크인 전·후 무료 짐 보관이 가능합니다.','Your host recommends the elevator at Bujeon Exit 6. For a taxi, show “부산진구 동성로 113”. Free luggage storage is beside the ground-floor stairs before and after your stay.','ホストは釜田駅6番出口のエレベーターを案内しています。タクシーには「부산진구 동성로 113」を。1階で滞在前後の無料荷物預かりが可能です。','房东建议使用釜田站6号出口电梯。向出租车出示“부산진구 동성로 113”。入住前后可在1楼楼梯旁免费寄存行李。','房東建議使用釜田站6號出口電梯。向計程車出示「부산진구 동성로 113」。入住前後可在1樓樓梯旁免費寄存行李。'))}</p></article></div></section>${footer()}`;}
  const stayName=()=>language==='ko'?'익스테이 전포':'EXTAY JEONPO';
  // Naver separates route fields with commas, even after decoding a place name.
  const routePoint=(id,name)=>`${D.routeCoordinates[id]},${encodeURIComponent(name.replaceAll(',','，'))},,`;
  function naverDirections(from,to,mode='transit'){
    return `https://map.naver.com/p/directions/${from}/${to}/-/${mode}`;
  }
  const stayPoint=()=>routePoint('stay',stayName());
  const directions=(place,mode='transit')=>naverDirections(stayPoint(),routePoint(place.id,t(place.title)),mode);
  function localPhoto(id,label,cls='discovery-photo'){
    const photo=D.localPhotos[id];
    return `<figure class="${cls}"><button class="photo-button place-photo" type="button" data-local-photo="${esc(id)}" aria-label="${esc(label)} · ${tr('zoomIn')}"><img src="${esc(photo.file)}" alt="${esc(label)}" loading="lazy" width="${photo.width}" height="${photo.height}"><span class="photo-open" aria-hidden="true">↗</span></button>${cls==='place-feature-photo'?'':`<figcaption>${esc(label)}</figcaption>`}</figure>`;
  }
  function localCards(){
    const dining=route==='nearby',all=dining?D.dining:D.sights,categories=D.placeCategories[dining?'dining':'sights'];
    const q=query.trim().toLocaleLowerCase();
    const items=all.filter(x=>(localCategory==='all'||(localCategory==='local'&&dining?x.near:x.category===localCategory))&&(!q||JSON.stringify([x.title,x.nameEn,x.address,x.area,x.menu,x.body]).toLocaleLowerCase().includes(q)));
    const total=`<p class="result-count" role="status">${String(items.length).padStart(2,'0')} / ${all.length} ${dining?'FOOD & CAFÉS':'PLACES'}</p>`;
    if(!items.length)return total+`<p class="empty-state">${tr('empty')}</p>`;
    return total+items.map(x=>`<article class="discovery-item" id="place-${esc(x.id)}"><div class="discovery-meta"><span>${String(all.indexOf(x)+1).padStart(2,'0')} / ${esc(x.area)}</span><span>${text(categories[x.category])}</span></div><h2>${text(x.title)}</h2><p class="place-original" lang="${language==='ko'?'en':'ko'}">${esc(language==='ko'?x.nameEn:x.nameKo===t(x.title)?x.nameEn:x.nameKo)}</p>${D.localPhotos[x.id]?localPhoto(x.id,t(x.title),'place-feature-photo'):''}${x.menu?`<p class="place-menu">${text(x.menu)}</p>`:''}<p class="place-body">${text(x.body)}</p><div class="place-map-links">${ext(N(x.query),tr('naver'),'outline-button')}${ext(directions(x),tr('directions'),'outline-button')}</div><details class="place-details"><summary>${text(L('주소 · 영업정보','Address & opening information','住所・営業情報','地址与营业信息','地址與營業資訊'))}</summary><dl class="place-facts"><div><dt>${tr('addressLabel')}</dt><dd lang="ko">${esc(x.address)}</dd></div>${x.tip?`<div><dt>${tr('visitTip')}</dt><dd>${text(x.tip)}</dd></div>`:''}<div><dt>${tr('hoursLabel')}</dt><dd>${D.venueHours?.[x.id]?`<span class="hours-value">${esc(D.venueHours[x.id])}</span>`:''}${tr('checkOnMap')}</dd></div></dl>${ext(G(x.query),tr('google'))}${ext(x.source,tr('officialInfo'))}</details></article>`).join('');
  }
  function courseDetail(course){
    const mapLabel=text(L('지도','Map','地図','地图','地圖'));
    const places=course.stops.map(id=>D.courseWaypoints[id]||D.sights.find(place=>place.id===id));
    const firstTitle=t(places[0].title);
    const stay=stayName();
    const access=D.courseAccess[course.stops[0]];
    const firstRoute=naverDirections(stayPoint(),routePoint(course.stops[0],firstTitle),access.mode);
    const directionsLabel=text(L('네이버 길찾기','Naver route','NAVERルート','NAVER路线','NAVER路線'));
    const stops=places.map((place,i)=>{
      const leg=course.legs[i];
      return `<li><a href="${esc(N(place.query))}" target="_blank" rel="noopener noreferrer" aria-label="${text(place.title)} · ${tr('naver')}"><span class="course-sequence" aria-hidden="true">${i+1}</span><span>${text(place.title)}</span><span class="course-map-label">${icon('nearby')}${mapLabel}</span></a>
        ${leg?`<span class="course-leg">${text(leg)}</span>`:''}</li>`;
    });
    return `<header><h2 id="course-detail-title" tabindex="-1">${text(course.title)}</h2>
      <button type="button" class="course-close" data-close-course><span aria-hidden="true">↑</span>${text(L('코스 다시 고르기','Choose again','コースを選び直す','重选路线','重選路線'))}</button></header>
      <div class="course-access">
        <p><span>${esc(stay)} →</span> <strong>${esc(firstTitle)}</strong></p>
        <span class="course-access-summary">${text(access.summary)}</span>
        <a href="${esc(firstRoute)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(stay)} → ${esc(firstTitle)} · ${directionsLabel}">${directionsLabel}<span aria-hidden="true">↗</span></a>
      </div>
      <ol class="course-stops">${stops.join('')}</ol>
      ${course.note?`<p class="course-travel-note">${text(course.note)} ${ext(course.timetable,text(L('시간표','Timetable','時刻表','时刻表','時刻表')))}</p>`:''}
      <button class="course-enlarge" type="button" data-local-photo="${esc(course.cover)}">${icon('gallery')}${text(L('코스 사진 확대','Enlarge course photo','コース写真を拡大','放大路线照片','放大路線照片'))}</button>`;
  }
  function dayCourses(){
    const count=D.sights.length;
    const cards=D.dayCourses.map(course=>{
      const photo=D.localPhotos[course.cover];
      return `<button type="button" class="course-choice" data-course="${esc(course.cover)}" aria-controls="course-detail" aria-expanded="${course===selectedCourse}">
        <img src="${esc(photo.file)}" width="${photo.width}" height="${photo.height}" alt="" decoding="async">
        <span class="course-caption"><strong>${text(course.title)}</strong><small>${text(course.meta)}</small><i aria-hidden="true"></i></span>
      </button>`;
    });
    return `<section class="day-courses section" aria-labelledby="day-courses-title">
      <div class="course-heading"><p class="eyebrow">${tr('tours')}</p>
        <button class="course-skip" type="button" data-scroll="sights-directory" aria-controls="sights-directory">${text(L(`명소 ${count}곳 보기`,`View ${count} sights`,`名所${count}件を見る`,`查看${count}个景点`,`查看${count}個景點`))} <span aria-hidden="true">↓</span></button>
      </div>
      <h1 id="day-courses-title">${tr('courses')}</h1>
      <div class="course-choices">${cards.join('')}</div>
      <div class="course-detail" id="course-detail"${selectedCourse?'':' hidden'}>${selectedCourse?courseDetail(selectedCourse):''}</div>
    </section>`;
  }
  function chooseCourse(button){
    const previous=$('.course-choice[aria-expanded="true"]');
    const panel=$('#course-detail');
    const headerBottom=$('.topbar').getBoundingClientRect().bottom;
    const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
    selectedCourse=button && button!==previous?D.dayCourses.find(course=>course.cover===button.dataset.course):null;
    if(selectedCourse)courseCardTop=button.getBoundingClientRect().top;
    previous?.setAttribute('aria-expanded','false');
    panel.hidden=!selectedCourse;
    if(!selectedCourse){
      panel.replaceChildren();
      if(previous){
        previous.focus({preventScroll:true});
        const card=previous.getBoundingClientRect();
        const lowestTop=$('.bottom-nav').getBoundingClientRect().top-card.height-4;
        const returnTop=Math.max(headerBottom+4,Math.min(courseCardTop,lowestTop));
        window.scrollBy({top:card.top-returnTop,behavior});
      }
      return;
    }
    button.setAttribute('aria-expanded','true');
    panel.innerHTML=courseDetail(selectedCourse);
    const title=$('#course-detail-title');
    title.focus({preventScroll:true});
    window.scrollBy({top:title.getBoundingClientRect().top-headerBottom-12,behavior});
  }
  function discoveryPage(dining){
    const categories=D.placeCategories[dining?'dining':'sights'];
    const introduction=dining?heading('LOCAL NOTES / FOOD & CAFÉS',D.ui.diningIntro,D.ui.diningLead):dayCourses();
    return `${introduction}<section class="discovery-list section"><h2 class="discovery-list-title"${dining?'':' id="sights-directory" tabindex="-1"'}>${dining?tr('nearby'):tr('explorePlaces')}</h2><label class="search-field">${icon('nearby')}<input type="search" id="localSearch" placeholder="${tr(dining?'placeSearch':'sightSearch')}" aria-label="${tr(dining?'placeSearch':'sightSearch')}" value="${esc(query)}"></label><div class="filter-tabs" role="group" aria-label="${tr(dining?'nearby':'tours')}">${Object.entries(categories).map(([id,label])=>`<button type="button" class="${localCategory===id?'active':''}" data-local-category="${id}" aria-pressed="${localCategory===id}">${text(label)}</button>`).join('')}</div><div id="localResults">${localCards()}</div></section>${footer()}`;
  }
  function nearby(){return discoveryPage(true);}
  function tours(){return discoveryPage(false);}
  const airportIllustrations={
    rail:'<path class="airport-icon-wash" d="M14 9h20v20H14z"/><rect x="11" y="6" width="26" height="31" rx="7"/><path d="M17 6V3h14v3M11 23h26M24 12v11M17 12h14M16 37l-5 7M32 37l5 7M15 41h18"/><circle cx="18" cy="30" r="1.5"/><circle cx="30" cy="30" r="1.5"/>',
    bus:'<path class="airport-icon-wash" d="M13 12h22v14H13z"/><rect x="10" y="6" width="28" height="34" rx="5"/><path d="M16 6V3h16v3M15 12h18v14H15zM24 12v14M6 15v9M42 15v9M6 19h4M38 19h4M15 40v4M33 40v4M17 35h14"/><path d="M14 31h4M30 31h4"/>',
    taxi:'<path class="airport-icon-wash" d="m15 14-4 12h26l-4-12Z"/><path d="m8 26 5-13h22l5 13M8 26h32v12H8zM7 23H4M41 23h3M18 13V8h12v5M24 17v9M12 38v5h5v-5M31 38v5h5v-5M13 31h4M31 31h4M21 33h6"/>',
    arrival:'<path class="airport-icon-wash" d="m7 12 14 9 15-2 5 4-18 5-9-6Z"/><path d="m5 11 5 1 10 8 14-1 7 5-17 5-10-7-7-1-2-10ZM21 21l-2 9 4 1 7-10M6 40h36M32 34l5 3 3-5"/>',
    departure:'<path class="airport-icon-wash" d="m6 23 7 3 22-14 6 2-12 15-16 4Z"/><path d="m5 23 5-1 6 3 18-13 8 2-14 16-15 4-6-5-2-6ZM21 22l-5-10 4-2 10 6M6 40h36M33 5h7v7M33 12l7-7"/>'
  };
  const airportIllustration=id=>`<svg class="airport-illustration" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${airportIllustrations[id]}</svg>`;
  const airportMark=id=>`<span class="airport-pictogram" aria-hidden="true">${airportIllustration(id)}</span>`;
  const airportRouteArrow=()=>'<svg viewBox="0 0 32 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 8h28m-7-6 7 6-7 6"/></svg>';
  const airportFactIcon=id=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${id==='fare'?'<circle cx="12" cy="12" r="9"/><path d="m6.5 8 2.75 9L12 9l2.75 8 2.75-9M6 12h12"/>':'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'}</svg>`;
  const airportRecommendations={
    rail:L('요금 절약 추천','Budget pick','費用重視に','省钱推荐','省錢推薦'),
    bus:L('환승 줄이기','Fewer changes','乗換を減らす','减少换乘','減少轉乘'),
    taxi:L('짐·일행 많을 때','Groups & bags','荷物・同行者が多い方','多人·行李多','多人・行李多')
  };
  function airportMethod(x,direction){
    const g=D.airport.guide,u=g.labels,m=g.methods[x.id],key=direction+'-'+x.id;
    const price=t(x.fare).split(/[\/／]/)[0].trim(),unit=x.id==='taxi'?L('1대','per car','1台','每车','每車'):L('1인','per person','1人','每人','每人');
    return `<details class="airport-method" id="airport-${key}" data-airport-guide="${key}" ${airportOpenGuides.has(key)?'open':''}><summary class="airport-method-summary" id="airport-summary-${key}" aria-controls="airport-content-${key}"><span class="airport-method-heading"><span>${airportIllustration(x.id)}<strong>${text(m.name)}</strong><span class="airport-recommendation">${text(airportRecommendations[x.id])}</span></span><span class="airport-route-toggle"><span class="airport-route-show">${text(u.routeShow)}</span><span class="airport-route-hide">${text(u.routeHide)}</span><svg class="airport-method-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></span><span class="airport-method-facts"><span>${airportFactIcon('fare')}<span><small>${text(u.fareShort)} · ${text(unit)}</small><strong>${esc(price)}</strong></span></span><span>${airportFactIcon('time')}<span><small>${text(u.timeShort)}</small><strong>${text(m.time)}</strong></span></span></span></summary><div class="airport-method-content" id="airport-content-${key}" role="region" aria-labelledby="airport-summary-${key}"><p class="airport-method-best">${text(x.best)}<br>${text(m.note)}</p>${airportPanel(x.id,direction)}<button type="button" class="airport-close-guide" data-close-airport="airport-${key}">${text(u.routeClose)}<span aria-hidden="true">↑</span></button></div></details>`;
  }
  function airportDiagram(method,outbound){
    if(method==='taxi')return '';
    const labels={
      lrt:L('경전철','Light rail','軽電鉄','轻轨','輕軌'),
      line2:L('2호선','Line 2','2号線','2号线','2號線'),
      line1:L('1호선','Line 1','1号線','1号线','1號線'),
      bus:L('리무진 2','Bus 2','バス2','巴士2号','巴士2號'),
      walk:D.airport.guide.modes.walk
    };
    const rail=method==='rail';
    const stations=rail?[
      L('공항역','Airport','空港駅','机场站','機場站'),
      L('사상역','Sasang','沙上駅','沙上站','沙上站'),
      L('서면역','Seomyeon','西面駅','西面站','西面站'),
      L('부전역','Bujeon','釜田駅','釜田站','釜田站')
    ]:[
      L('김해공항','Airport','金海空港','金海机场','金海機場'),
      outbound?L('부전역 BRT','Bujeon BRT','釜田駅 BRT','釜田站 BRT','釜田站 BRT'):L('부전시장','Bujeon Market','釜田市場','釜田市场','釜田市場'),
      L('익스테이 전포','EXTAY JEONPO','EXTAY JEONPO','EXTAY JEONPO','EXTAY JEONPO')
    ];
    const segments=rail?['lrt','line2','line1']:['bus','walk'];
    if(outbound){stations.reverse();segments.reverse();}
    const transfer=L('환승','Transfer','乗換','换乘','轉乘');
    return `<div class="journey-diagram" style="--stations:${stations.length}" role="group" aria-label="${text(L('이동 경로','Route','移動経路','路线','路線'))}">
      <div class="journey-lines">${segments.map(key=>`<span class="leg-${key}">${text(labels[key])}</span>`).join('')}</div>
      <ol>${stations.map((station,i)=>`<li><strong>${text(station)}</strong>
        ${i>0&&i<stations.length-1?`<small>${rail?text(transfer):outbound?'05707':'05708'}</small>`:''}</li>`).join('')}</ol>
    </div>`;
  }
  function airportPanel(method,direction){
    const a=D.airport,g=a.guide,u=g.labels,x=a.options.find(x=>x.id===method),j=g.journeys[direction][method],outbound=direction==='departure';
    const airportPoint=routePoint('airport',t(outbound?j.to:j.from));
    const metroMap=outbound?naverDirections(stayPoint(),airportPoint):naverDirections(airportPoint,stayPoint());
    const walkMap=j.walkMap;
    const mapLabel=L('대중교통 길찾기','Transit directions','公共交通ルート','公共交通路线','公共交通路線');
    const actions=x.id==='bus'?`${ext('https://www.bustago.or.kr',text(u.book),'primary-button')}${ext(walkMap,text(outbound?u.walkToStop:u.walkToStay),'outline-button')}`:x.id==='rail'?`${ext(metroMap,text(mapLabel),'primary-button')}${link('transport',text(u.walkPhotos),'outline-button')}`:'';
    const driver=x.id==='taxi'?`<section class="airport-driver"><p>${text(u.driver)}</p><strong lang="ko">${esc(j.driver)}</strong><div class="airport-driver-actions">${outbound?`<button type="button" class="primary-button" data-copy="김해국제공항 국내선 출발층, 부산광역시 강서구 공항진입로 108">${text(u.domestic)}<span aria-hidden="true">⧉</span></button><button type="button" class="outline-button" data-copy="김해국제공항 국제선 출발층, 부산광역시 강서구 공항진입로 108">${text(u.international)}<span aria-hidden="true">⧉</span></button>`:`<button type="button" class="primary-button" data-copy="${esc(j.driver)}">${tr('copy')}<span aria-hidden="true">⧉</span></button>${ext(N(D.address),text(u.stayMap),'outline-button')}`}</div></section>`:'';
    const hours=j.hours?`<p class="airport-hours"><span>${text(L('출발편 운행','Departures','出発便','发车时间','發車時間'))}</span><strong>${esc(j.hours)}</strong></p>`:'';
    const boarding=x.id==='bus'&&!outbound?`<section class="airport-boarding" id="airport-boarding"><h3>${text(u.boarding)}</h3>${g.boardingSlides.map(slide=>guideFigure(slide,{caption:true})).join('')}<p>${text(g.boardingNote)}</p></section>`:'';
    return `<div class="airport-detail">${outbound?`<aside class="airport-trip-note">${text(u.flightNote)}</aside>`:''}<section class="airport-route-infographic"><p class="airport-route-endpoints"><span>${text(j.from)}</span>${airportRouteArrow()}<span>${text(j.to)}</span></p>${airportDiagram(method,outbound)}<section class="airport-route" aria-label="${text(u.route)}"><ol class="airport-timeline">${j.route.map((step,i)=>`<li class="route-${step.kind}"><span class="airport-step-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><span class="airport-line-label">${text(g.modes[step.kind])}</span><h4>${text(step.title)}</h4><p>${text(step.body)}</p></div></li>`).join('')}</ol></section><aside class="airport-key-note">${text(g.notices[x.id])}</aside></section>${driver}${hours}${actions?`<div class="airport-quick-actions">${actions}</div>`:''}${boarding}<details class="airport-conditions"><summary>${text(u.conditions)}</summary><p>${text(x.id==='rail'?g.fareNote:x.body)}</p>${x.extra?`<p>${text(x.extra)}</p>`:''}</details><section class="airport-sources"><h4>${text(u.official)}</h4><div>${x.links.filter(l=>!l.url.includes('bustago')).map(l=>ext(l.url,text(l.title))).join('')}${x.id==='bus'?ext(N('공항리무진2'),text(u.stopMap))+ext('https://www.airport.co.kr/gimhae/cms/frCon/index.do?MENU_ID=170&CONTENTS_NO=1',text(u.terminalMap)):''}</div></section></div>`;

  }
  function airport(){
    const g=D.airport.guide,u=g.labels;
    if(!airportDirection){
      const routes={
        arrival:L('김해공항에서\n익스테이 전포로','Gimhae Airport\nto EXTAY JEONPO','金海空港から\nEXTAY JEONPOへ','从金海机场\n到 EXTAY JEONPO','從金海機場\n到 EXTAY JEONPO'),
        departure:L('익스테이 전포에서\n김해공항으로','EXTAY JEONPO\nto Gimhae Airport','EXTAY JEONPOから\n金海空港へ','从 EXTAY JEONPO\n到金海机场','從 EXTAY JEONPO\n到金海機場')
      };
      const choices=airportDirections.map(direction=>{
        const arrival=direction==='arrival';
        return `<a class="airport-destination-link" id="choose-${direction}" href="#airport/${direction}" data-airport-choice="${direction}">
          <span class="trip-direction" aria-hidden="true">
            ${arrival?airportIllustration('arrival'):icon('home')}
            ${airportRouteArrow()}
            ${arrival?icon('home'):airportIllustration('departure')}
          </span>
          <strong>${lines(routes[direction])}</strong>
          <small>${text(L('교통편 보기','View options','交通手段を見る','查看交通方式','查看交通方式'))}<span aria-hidden="true">›</span></small>
        </a>`;
      }).join('');
      return `${heading('AIRPORT TRANSFERS',g.title,g.chooseDirection)}
        <nav class="airport-choice-list" aria-label="${text(u.direction)}">${choices}</nav>${footer()}`;
    }
    return `<header class="airport-trip-header">
        <h1>${text(g.actions[airportDirection])}</h1><p>${text(u[airportDirection])}</p>
      </header>
      <section class="airport-shell section" aria-label="${text(u.compare)}">
        <div class="airport-method-list">${D.airport.options.map(x=>airportMethod(x,airportDirection)).join('')}</div>
        <p class="airport-comparison-basis">${text(u.basis)}</p><p class="content-date">${text(u.checked)}</p>
      </section>${footer()}`;
  }

  function updateNavigation(){
    $('.desktop-nav').innerHTML=[['gallery','gallery'],['guide','guide'],['nearby','local']].map(([r,k])=>`<a href="#${r}" ${route===r?'aria-current="page"':''}>${tr(k)}</a>`).join('');
    $('.header-book').textContent=tr('book');
    $('.bottom-nav').innerHTML=[['home','home','home'],['gallery','space','gallery'],['guide','guide','guide'],['nearby','local','nearby'],['book','book','book']].map(([r,k,i])=>r==='book'?`<button data-book>${icon(i)}<span>${tr(k)}</span></button>`:`<a href="#${r}" ${route===r||(r==='guide'&&['airport','transport','waste',...Object.keys(D.guides)].includes(route))||(r==='nearby'&&route==='tours')?'aria-current="page"':''}>${icon(i)}<span>${tr(k)}</span></a>`).join('');
    const drawerTitles={
      transport:L('숙소 찾아오기','Getting to the stay','宿へのアクセス','前往住宿','前往住宿'),
      checkin:L('체크인·체크아웃·짐보관','Check-in, checkout & luggage','チェックイン・チェックアウト・荷物預かり','入住、退房与行李寄存','入住、退房與行李寄存')
    };
    const drawerLinks=['home','gallery','airport','transport','checkin','wifi','appliances','nearby','tours'].map(r=>`<a href="#${r}" ${(route===r||r==='appliances'&&route==='rules')?'aria-current="page"':''}><span class="drawer-icon" aria-hidden="true">${icon(r)}</span><span class="drawer-copy"><strong>${text(drawerTitles[r]||D.ui[r])}</strong><span class="drawer-subtitle">${text(D.menuDescriptions[r])}</span></span><i aria-hidden="true">${(route===r||r==='appliances'&&route==='rules')?'✓':'↗'}</i></a>`).join('');
    $('.drawer-nav').innerHTML=drawerLinks+`<aside class="drawer-journal"><p>EXTAY JEONPO JOURNAL</p><strong>${lines(L('도시를 바라보고,\n우리답게 머무는 곳.','A view of the city.\nA stay of your own.','街を眺めて、\n自分たちらしく滞在。','望见城市，\n自在相聚。','望見城市，\n自在相聚。'))}</strong><small>BUSAN · JEONPO<br>A PRIVATE STAY, TOGETHER.</small></aside>`;
    $('#language').value=language;$('#languageLabel').textContent=tr('language');$('.skip-link').textContent=tr('skip');$('.menu-button').setAttribute('aria-label',tr('menu'));$('.bottom-nav').setAttribute('aria-label',tr('quick'));
    $('#zoomIn').setAttribute('aria-label',tr('zoomIn'));$('#zoomOut').setAttribute('aria-label',tr('zoomOut'));$('#zoomReset').setAttribute('aria-label',tr('zoomReset'));
    $$('[data-close]').forEach(b=>b.setAttribute('aria-label',tr('close')));$('.prev').setAttribute('aria-label',tr('previous'));$('.next').setAttribute('aria-label',tr('next'));
  }
  function compactLists(){
    const list=$('#localResults');if(!list)return;
    const cards=$$('#localResults>.discovery-item');
    const batch=4;
    cards.forEach((card,i)=>{card.hidden=i>=batch;});
    list.parentElement.querySelector('[data-show-more]')?.remove();
    if(cards.length>batch){const button=document.createElement('button');button.className='show-more outline-button';button.dataset.showMore=String(batch);
      button.innerHTML=`${text(L(`${batch}개 더 보기`,`Show ${batch} more`,`${batch}件をさらに見る`,`再看${batch}个`,`再看${batch}個`))}<span aria-hidden="true">＋</span>`;
      list.after(button);
    }
  }
  let coverHeaderObserver;
  function bindCoverHeader(){
    coverHeaderObserver?.disconnect();const bar=$('.topbar'),cover=$('.atelier-cover');
    bar.classList.remove('over-photo');if(!cover)return;
    const update=()=>bar.classList.toggle('over-photo',cover.getBoundingClientRect().bottom>140&&cover.getBoundingClientRect().top<innerHeight);
    update();coverHeaderObserver=new IntersectionObserver(update,{rootMargin:'-140px 0px 0px',threshold:[0,1]});coverHeaderObserver.observe(cover);
  }
  let releaseSectionMenu;
  function bindSectionMenu(){
    releaseSectionMenu?.();
    const menu=$('.section-menu');
    if(!menu)return;
    const buttons=$$('button',menu), sections=buttons.map(b=>document.getElementById(b.dataset.scroll));
    const header=$('.topbar');
    let frame=0;
    function update(){
      frame=0;
      const line=header.offsetHeight+menu.offsetHeight+10;
      let current=0;
      sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=line)current=i;});
      // A short final section can be fully visible before it reaches the sticky menu.
      if(window.scrollY>0 && window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-1)current=sections.length-1;
      buttons.forEach((button,i)=>{
        if(i===current)button.setAttribute('aria-current','location');
        else button.removeAttribute('aria-current');
      });
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update);}
    const observer=new ResizeObserver(schedule);
    [header,menu,...sections].forEach(element=>observer.observe(element));
    window.addEventListener('scroll',schedule,{passive:true});
    schedule();
    releaseSectionMenu=()=>{
      window.removeEventListener('scroll',schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
      releaseSectionMenu=null;
    };
  }
  function showBelowMenu(target,menu,behavior){
    const top=Math.ceil(window.scrollY+target.getBoundingClientRect().top-$('.topbar').offsetHeight-menu.getBoundingClientRect().height);
    window.scrollTo({top,behavior});
  }
  function render(focus=false,restore=false){
    document.documentElement.lang={zh:'zh-CN',tw:'zh-TW'}[language]||language;
    const pages={home,gallery,rules:appliancesPage,wifi:wifiPage,guide:guideIndex,airport,transport,checkin:checkinPage,appliances:appliancesPage,nearby,tours};
    $('#main').innerHTML=pages[route]();
    document.body.dataset.route=route;
    const pageTitle=(route==='gallery'&&category?albumTitle(category):null)||
      (route==='airport'&&airportDirection?D.airport.guide.actions[airportDirection]:applianceCard(applianceId)?.title||applianceSpace(applianceSpaceId)?.title);
    document.title=route==='home'?text(L('익스테이 전포 | 부산 전포 최대 10인 프라이빗 숙소','EXTAY JEONPO | Private stay in Busan for up to 10','EXTAY JEONPO | 釜山・全浦の貸切宿 最大10名','EXTAY JEONPO | 釜山田浦整层住宿 最多10人','EXTAY JEONPO | 釜山田浦整層住宿 最多10人')):`${pageTitle?t(pageTitle):tr(route)} · EXTAY JEONPO`;
    compactLists();bindSectionMenu();bindConcierge();
    if(route==='home'){
      renderLocalEvents();
      const schema=document.createElement('script');
      schema.type='application/ld+json';schema.textContent=JSON.stringify(D.bookingSchema(language));
      $('#before-booking').append(schema);
    }
    updateNavigation();bindDeviceCarousels();bindHomePhotoCarousels();bindCoverHeader();if(focus)$('#main').focus({preventScroll:true});if(restore)window.scrollTo({top:scrolls.get(pageKey())||0,behavior:'instant'});
  }
  function showLinkedSection(){
    showHomeSection();
    if(route==='rules'){
      const rules=$('#rulesContent');
      rules.focus({preventScroll:true});
      window.scrollTo({top:scrollY+rules.getBoundingClientRect().top-$('.topbar').offsetHeight-10,behavior:'instant'});
    }
  }
  function returnToChoice(previousPage){
    let target;
    if(route==='gallery'&&!category&&previousPage.startsWith('gallery/')){
      target=document.getElementById('album-'+previousPage.split('/')[1]);
    }
    if(route==='appliances'&&!applianceSpaceId&&previousPage.startsWith('appliances/')){
      target=document.getElementById('facility-'+previousPage.split('/')[1]);
    }
    if(!target)return;
    target.focus({preventScroll:true});
    const box=target.getBoundingClientRect();
    if(box.top<$('.topbar').offsetHeight||box.bottom>innerHeight-$('.bottom-nav').offsetHeight)
      target.scrollIntoView({block:'center',behavior:'instant'});
  }
  function navigate(){
    const previousPage=pageKey(),next=resolvePage(location.hash.slice(1)||'home');
    clearTimeout(toastTimer);
    $('.toast').classList.remove('visible');
    scrolls.set(previousPage,window.scrollY);
    if(route!==next.route){localCategory='all';query='';selectedCourse=null;}
    applyPage(next);
    $$('dialog[open]').forEach(dialog=>dialog.close());
    render(true,true);
    showLinkedSection();
    const currentPage=pageKey();
    if(currentPage==='airport'&&previousPage.startsWith('airport/')){
      document.getElementById('choose-'+previousPage.split('/')[1])?.focus({preventScroll:true});
    }
    returnToChoice(previousPage);
  }
  function showToast(message){clearTimeout(toastTimer);$('.toast').textContent=message;$('.toast').classList.add('visible');toastTimer=setTimeout(()=>$('.toast').classList.remove('visible'),3300);}
  function openPhoto(id){lightboxItems=route==='gallery'?galleryItems().map(x=>x.id):route==='transport'?[36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53]:D.guides[route]?[...new Set([D.guides[route].image,...D.guides[route].cards.flatMap(x=>[x.image,...(x.photos||[])]).filter(x=>x!==null)])]:D.gallery.map(x=>x.id);if(!lightboxItems.includes(id))lightboxItems.push(id);lightboxIndex=lightboxItems.indexOf(id);updatePhoto();$('#lightbox').showModal();requestAnimationFrame(fitPhoto);}
  function updatePhoto(){
    photoZoom=1;
    const item=lightboxItems[lightboxIndex],isFile=typeof item==='object';
    const caption=isFile?item.caption:t(D.captions[item]);
    const photo=$('#lightboxImage');
    photo.src=isFile?guideMediaUrl(item.file):`assets/images/photo-${String(item).padStart(2,'0')}.webp`;
    photo.alt=item.slide?.view?.alt||caption;
    $('#lightboxRouteOverlay').innerHTML=item.slide?.view?.crop?guideImage(item.slide,item.slide.view):item===36?entranceHighlight():'';
    $('#lightboxCaption').textContent=caption;
    if(item.credit?.source){
      const {creator,publisher,license,source}=item.credit;
      const credit=document.createElement('a');
      credit.href=source;
      credit.target='_blank';
      credit.rel='noopener noreferrer';
      credit.textContent=[creator,publisher,license].filter(Boolean).join(' · ')+' ↗';
      $('#lightboxCaption').append(credit);
    }
    $('#lightboxCaption').hidden=route==='gallery'||item.slide?.showCaption===false;
    $('.lightbox-counter').textContent=`${String(lightboxIndex+1).padStart(2,'0')} / ${String(lightboxItems.length).padStart(2,'0')}`;
    requestAnimationFrame(fitPhoto);
  }
  function shiftPhoto(n){lightboxIndex=(lightboxIndex+n+lightboxItems.length)%lightboxItems.length;updatePhoto();}

  document.addEventListener('click',async e=>{
    const airportChoice=e.target.closest('[data-airport-choice]');
    if(airportChoice&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
      scrolls.delete(airportChoice.hash.slice(1));
      for(const method of D.airport.options)airportOpenGuides.delete(airportChoice.dataset.airportChoice+'-'+method.id);
    }
    const entry=e.target.closest('[data-appliance-entry],[data-room]');
    if(entry&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)scrolls.delete(entry.hash.slice(1));
    const pick=e.target.closest('[data-manual]');
    if(pick){
      if(pick.dataset.manual===applianceId)return;
      const group=applianceSpace(applianceSpaceId);
      applianceId=pick.dataset.manual;
      history.replaceState(history.state,'',groupURL(group,applianceId));
      for(const b of $$('[data-manual]'))b.setAttribute('aria-pressed',String(b===pick));
      const c=applianceCard(applianceId);
      $('#manualContent').outerHTML=applianceDeviceGuide(c);
      document.title=t(c.title)+' · EXTAY JEONPO';
      bindDeviceCarousels();
      return;
    }
    if(e.target.closest('.skip-link')){e.preventDefault();$('#main').focus();return;}
    if(route==='home'&&e.target.closest('a[href="#home"]')){
      e.preventDefault();
      $('#menuDialog').close();
      if(location.hash==='#booking'||location.hash==='#before-booking')history.replaceState(null,'','#home');
      window.scrollTo({top:0,behavior:'instant'});
      return;
    }
    if(e.target.closest('[data-cover-scroll]')){const target=$('#concierge');if(target)window.scrollTo({top:target.getBoundingClientRect().top+scrollY-$('.topbar').offsetHeight+1,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
    const homePhoto=e.target.closest('[data-home-photo]');if(homePhoto){const[key,index]=homePhoto.dataset.homePhoto.split(':');lightboxItems=homePhotoSets[key].map(item=>item.id);lightboxIndex=Number(index);updatePhoto();$('#lightbox').showModal();requestAnimationFrame(fitPhoto);return;}
    const homeShift=e.target.closest('[data-home-shift]');if(homeShift){const root=homeShift.closest('[data-home-carousel]');moveHomePhotoCarousel(root,homePhotoIndices[root.dataset.homeCarousel]+Number(homeShift.dataset.homeShift));return;}
    const homeIndex=e.target.closest('[data-home-index]');if(homeIndex){moveHomePhotoCarousel(homeIndex.closest('[data-home-carousel]'),Number(homeIndex.dataset.homeIndex));return;}
    const airportClose=e.target.closest('[data-close-airport]');if(airportClose){const card=document.getElementById(airportClose.dataset.closeAirport);card.open=false;const summary=$('summary',card);summary.focus({preventScroll:true});summary.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
    const device=e.target.closest('[data-device-media]');
    if(device){
      const [id,index]=device.dataset.deviceMedia.split(':'),set=visualSets[id];
      expandedTrack=device.closest('[data-device-track]');
      lightboxItems=set.slides.map(slide=>({slide,file:slide.photo!==undefined?`assets/images/photo-${String(slide.photo).padStart(2,'0')}.webp`:slide.file,caption:t(slide.title)}));
      lightboxIndex=Number(index);updatePhoto();$('#lightbox').showModal();requestAnimationFrame(fitPhoto);return;
    }
    const guideShift=e.target.closest('[data-guide-shift]');if(guideShift){const root=guideShift.closest('.device-visual'),track=$('[data-device-track]',root);moveDeviceCarousel(root,Number(track.dataset.active||0)+Number(guideShift.dataset.guideShift));return;}
    const courseChoice=e.target.closest('[data-course],[data-close-course]');
    if(courseChoice){chooseCourse(courseChoice.hasAttribute('data-course')?courseChoice:null);return;}
    const localPhoto=e.target.closest('[data-local-photo]');if(localPhoto){const id=localPhoto.dataset.localPhoto,places=(route==='nearby'?D.dining:D.sights).filter(place=>D.localPhotos[place.id]);lightboxItems=places.map(place=>({credit:D.localPhotos[place.id],file:D.localPhotos[place.id].file,caption:t(place.title)}));lightboxIndex=places.findIndex(place=>place.id===id);updatePhoto();$('#lightbox').showModal();requestAnimationFrame(fitPhoto);return;}
    const photo=e.target.closest('[data-photo]');if(photo){openPhoto(Number(photo.dataset.photo));return;}
    if(e.target.closest('[data-book]')){if(route==='home')showHomePanel('booking');else location.hash='booking';return;}
    const close=e.target.closest('[data-close]');if(close){document.getElementById(close.dataset.close).close();return;}
    if(e.target.closest('.menu-button')){$('#menuDialog').showModal();$('.menu-button').setAttribute('aria-expanded','true');return;}
    const filter=e.target.closest('[data-local-category]');
    if(filter){
      const results=$('#localResults'), menu=filter.closest('.filter-tabs');
      const wasReading=results.getBoundingClientRect().top<menu.getBoundingClientRect().bottom-2;
      $$('button',menu).forEach(button=>{
        button.classList.toggle('active',button===filter);
        button.setAttribute('aria-pressed',String(button===filter));
      });
      localCategory=filter.dataset.localCategory;
      results.innerHTML=localCards();
      compactLists();
      if(wasReading)showBelowMenu(results,menu,'instant');
      return;
    }
    const copy=e.target.closest('[data-copy]');
    if(copy){
      let message='copied';
      try{await navigator.clipboard.writeText(copy.dataset.copy);}
      catch{message='copyFail';}
      if(copy.isConnected)showToast(tr(message));
      return;
    }

    if(e.target.closest('.lightbox-arrow.prev'))shiftPhoto(-1);if(e.target.closest('.lightbox-arrow.next'))shiftPhoto(1);
    const more=e.target.closest('[data-show-more]');if(more){const hidden=$$('#localResults>.discovery-item[hidden]'),batch=Number(more.dataset.showMore);hidden.slice(0,batch).forEach(card=>{card.hidden=false;});if(hidden.length<=batch)more.remove();if(hidden[0]){hidden[0].tabIndex=-1;hidden[0].focus({preventScroll:true});hidden[0].scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}return;}
    const scroll=e.target.closest('[data-scroll]');
    if(scroll){
      const target=document.getElementById(scroll.dataset.scroll), menu=scroll.closest('.section-menu');
      if(!target)return;
      const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
      if(menu)showBelowMenu(target,menu,behavior);
      else{
        target.closest('details')?.setAttribute('open','');
        if(target.hasAttribute('tabindex'))target.focus({preventScroll:true});
        target.scrollIntoView({behavior});
      }
      return;
    }
    const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash&&$('#menuDialog').open)$('#menuDialog').close();
  });
  document.addEventListener('toggle',e=>{
    const card=e.target;if(!card.isConnected)return;
    if(!card.matches?.('.airport-method'))return;
    if(card.open){
      const summaryTop=card.getBoundingClientRect().top;
      $$('.airport-method',card.parentElement).filter(other=>other!==card&&other.open).forEach(other=>{other.open=false;airportOpenGuides.delete(other.dataset.airportGuide);});
      const shift=card.getBoundingClientRect().top-summaryTop;
      if(shift)window.scrollBy({top:shift,behavior:'instant'});
      airportOpenGuides.add(card.dataset.airportGuide);
    }else airportOpenGuides.delete(card.dataset.airportGuide);
  },true);
  $('#language').addEventListener('change',e=>{const y=scrollY;language=e.target.value;try{localStorage.setItem('extayjeonpo-language',language)}catch{}render();window.scrollTo({top:y,behavior:'instant'})});
  document.addEventListener('input',e=>{if(e.target.id==='localSearch'){query=e.target.value;$('#localResults').innerHTML=localCards();compactLists()}});
  $('#menuDialog').addEventListener('close',()=>$('.menu-button').setAttribute('aria-expanded','false'));
  $$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}));
  document.addEventListener('keydown',e=>{if($('#lightbox').open){if(e.key==='ArrowRight'){e.preventDefault();shiftPhoto(1)}if(e.key==='ArrowLeft'){e.preventDefault();shiftPhoto(-1)}}});
  let touchX=0;$('#lightbox').addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true});$('#lightbox').addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-touchX;if(photoZoom===1&&Math.abs(delta)>55)shiftPhoto(delta<0?1:-1)},{passive:true});
  let photoZoom=1;
  function fitPhoto(){
    const stage=$('#lightboxStage'),photo=$('#lightboxImage'),frame=$('#lightboxPhoto');if(!$('#lightbox').open||!photo.naturalWidth||!stage.clientWidth||!stage.clientHeight)return;
    const view=lightboxItems[lightboxIndex]?.slide?.view;
    const naturalWidth=view?.frame?300:view?.crop?.[2]??photo.naturalWidth;
    const naturalHeight=view?.frame?.[3]??view?.crop?.[3]??photo.naturalHeight;
    const factor=Math.min(stage.clientWidth/naturalWidth,stage.clientHeight/naturalHeight);
    const width=naturalWidth*factor*photoZoom,height=naturalHeight*factor*photoZoom;
    stage.classList.toggle('is-zoomed',photoZoom>1);frame.style.width=`${width}px`;frame.style.height=`${height}px`;
    frame.style.marginLeft=photoZoom>1?`${Math.max(0,(stage.clientWidth-width)/2)}px`:'0';
    frame.style.marginTop=photoZoom>1?`${Math.max(0,(stage.clientHeight-height)/2)}px`:'0';
    stage.scrollLeft=Math.max(0,(width-stage.clientWidth)/2);stage.scrollTop=Math.max(0,(height-stage.clientHeight)/2);
    $('#zoomValue').textContent=`${Math.round(photoZoom*100)}%`;$('#zoomOut').disabled=photoZoom<=1;$('#zoomIn').disabled=photoZoom>=4;
  }
  function setPhotoZoom(value){photoZoom=Math.max(1,Math.min(4,value));fitPhoto();}
  $('#zoomIn').addEventListener('click',()=>setPhotoZoom(photoZoom+1));
  $('#zoomOut').addEventListener('click',()=>setPhotoZoom(photoZoom-1));
  $('#zoomReset').addEventListener('click',()=>setPhotoZoom(1));
  $('#lightboxStage').addEventListener('dblclick',()=>setPhotoZoom(photoZoom===1?2:1));
  $('#lightboxImage').addEventListener('load',fitPhoto);window.addEventListener('resize',()=>requestAnimationFrame(fitPhoto));
  document.addEventListener('keydown',e=>{if(!$('#lightbox').open)return;if(e.key==='+'||e.key==='='){e.preventDefault();setPhotoZoom(photoZoom+1)}if(e.key==='-'){e.preventDefault();setPhotoZoom(photoZoom-1)}if(e.key==='0'){e.preventDefault();setPhotoZoom(1)}});
  window.addEventListener('hashchange',navigate);
  const initialPage=resolvePage(location.hash.slice(1)||'home');
  applyPage(initialPage);
  render();playBrandIntro();
  showLinkedSection();
})();
