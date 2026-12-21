(function () {
  function run() {
    const root = document.querySelector('[data-elementor-id="719"]');
    if (!root) return;
    const sec = id => root.querySelector(':scope > [data-id="' + id + '"]');
    const hide = el => { if (el) el.style.display = 'none'; };
    const byText = (sel, re, scope) => [...(scope || document).querySelectorAll(sel)].find(x => re.test(x.innerText));
    const tag = (el, txt) => { if (!el) return; const t = document.createElement('div'); t.className = 'mk-tag'; t.textContent = txt; el.style.position = 'relative'; el.prepend(t); };

    // --- nagłówek strony: zamiast menu całej witryny (zmiana 12)
    document.querySelectorAll('[data-elementor-type="header"]').forEach(h => h.style.display = 'none');
    const logoSrc = (document.querySelector('[data-elementor-type="header"] img') || {}).src || '';
    const hdr = document.createElement('div'); hdr.className = 'mk-head';
    hdr.innerHTML = '<a href="#top"><img src="' + logoSrc + '" alt="Dance Control"></a>' +
      '<nav><a href="#program">Program</a><a href="#opinie">Opinie</a><a href="#co-dostajesz">Co dostajesz</a><a href="#cena">Cena i terminy</a><a href="#faq">FAQ</a></nav>' +
      '<a class="mk-btn mk-head-btn" href="#cena">Zapisz się na szkolenie</a>';
    document.body.prepend(hdr);

    // --- 1. pierwszy ekran (zmiana 1, 4)
    const hero = sec('192cbb39'); hero.id = 'top';
    const bgUrl = getComputedStyle(hero).backgroundImage;
    const mkbg = document.createElement('div'); mkbg.className = 'mk-bg'; mkbg.style.backgroundImage = bgUrl;
    const mkov = document.createElement('div'); mkov.className = 'mk-ov';
    hero.prepend(mkov); hero.prepend(mkbg); hero.style.setProperty('background-image','none','important');
    const badgeW = [...hero.querySelectorAll('.elementor-widget-heading')].find(w => /TYLKO DLA MĘŻCZYZN/.test(w.innerText) && w.offsetParent);
    if (badgeW) { const b2 = badgeW.cloneNode(true); b2.querySelector('.elementor-heading-title').textContent = 'ZAPEWNIAMY INDYWIDUALNĄ TRENERKĘ'; b2.classList.add('mk-badge2'); badgeW.after(b2); badgeW.classList.add('mk-badge1'); }
    const h1 = byText('.elementor-heading-title', /KURS TAŃCA/, hero);
    if (h1) h1.innerHTML = '<span class="text">SZKOLENIE GRUPOWE</span> <span class="marked-container"><span class="marked">DANCE CONTROL<span class="arrow"></span></span></span>';
    const lead = byText('.elementor-widget-text-editor', /Kurs tańca grupowy/, hero);
    if (lead) lead.innerHTML = '<div class="elementor-widget-container"><p class="mk-sub">Naucz się tańczyć z kobietą w zaledwie 2 dni — na weselu, imprezie i w klubie.</p>' +
      '<div class="mk-proof"><a class="mk-gbadge" href="https://www.google.com/maps/place/?q=place_id:ChIJuR5Vp-jNHkcRwdPRkrlOAbg" target="_blank"><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.9l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-5 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg><span class="mk-gnum">4,8</span><span class="mk-gstars">★★★★<span class="mk-s5"><span class="g">★</span><span class="f">★</span></span></span><span class="mk-gtxt">124 opinie w Google</span></a><span class="mk-6500">ponad 6500 przeszkolonych osób</span></div>' +
      '<div class="mk-offer"><div class="mk-offer-info"><div>Najbliższy termin: <b>9–10 stycznia 2027</b></div><div>2&nbsp;500&nbsp;zł lub 10&nbsp;×&nbsp;250&nbsp;zł (raty 0%)</div><div><span style="color:#F5C70F;font-weight:600">Zostały 3 miejsca</span> <span class="mk-ph">stan z WooCommerce</span></div></div></div></div>';
    const btns = [...hero.querySelectorAll('.elementor-widget-button')];
    btns.forEach((b, i) => {
      const a = b.querySelector('a'); const t = b.querySelector('.elementor-button-text');
      if (/Dowiedz/i.test(b.textContent)) { if (t) t.textContent = 'Wybierz termin i zapisz się'; if (a) a.setAttribute('href', '#cena'); }
      else if (/Wyświetl terminy/i.test(b.textContent)) b.style.display = 'none';
    });
    const g = document.createElement('div'); g.className = 'mk-micro';
    g.textContent = 'Gwarancja: jeśli po szkoleniu nie będziesz zadowolony, zwrócimy Ci pieniądze (zgłoszenie do 14 dni po szkoleniu).';
    const lastBtn = btns.filter(b => b.style.display !== 'none' && b.offsetParent).pop();
    if (lastBtn) lastBtn.after(g);
    const proof = hero.querySelector('.mk-proof'); if (proof) { hero.appendChild(proof); }
    const wv = (new URLSearchParams(location.search)).get('w') || 'a';
    hero.classList.add('mk-w-' + wv);
    if (wv === 'b') {
      const o = hero.querySelector('.mk-offer-info');
      if (o) o.innerHTML = '<div class="mk-li"><span class="ic">📅</span>Najbliższy termin: <b>9–10 stycznia 2027</b></div><div class="mk-li"><span class="ic">💳</span>2&nbsp;500&nbsp;zł lub 10&nbsp;×&nbsp;250&nbsp;zł (raty 0%)</div><div class="mk-li"><span class="ic">🔥</span><span style="color:#F5C70F;font-weight:600">Zostały 3 miejsca</span></div>';
      g.innerHTML = '<span class="ic">🛡️</span> Gwarancja zwrotu pieniędzy — zgłoszenie do 14 dni po szkoleniu';
    }
    if (wv === 'd') {
      const o = hero.querySelector('.mk-offer'); const info = o.querySelector('.mk-offer-info');
      info.innerHTML = '<div>Najbliższy termin: <b>9–10 stycznia 2027</b></div><div><span style="color:#F5C70F;font-weight:600">Zostały 3 miejsca</span> <span class="mk-ph">stan z WooCommerce</span></div>';
      const price = document.createElement('div'); price.className = 'mk-price-line';
      price.innerHTML = '<div class="mk-incl"><span class="lbl">W cenie:</span><span class="chip">2 dni / 10 h na żywo</span><span class="chip">własna trenerka</span><span class="chip">kurs online na 90 dni</span><span class="chip">gwarancja zwrotu</span></div><div class="mk-pr"><b>10 rat po 250&nbsp;zł</b> (0%) lub 2&nbsp;500&nbsp;zł jednorazowo</div>';
      const row = document.createElement('div'); row.className = 'mk-row';
      o.before(price); o.before(row); row.appendChild(o); row.appendChild(lastBtn);
      g.innerHTML = '🛡️ Gwarancja zwrotu pieniędzy · zgłoszenie do 14 dni po szkoleniu';
      row.after(g);
    }
    if (wv === 'e') {
      const o = hero.querySelector('.mk-offer'); const info = o.querySelector('.mk-offer-info');
      // 21.12: mniej elementów, więcej powietrza; „W cenie” jako spokojna linia tekstu
      info.innerHTML = '<div class="mk-incl"><span class="lbl">W cenie:</span><span class="chip">2 dni po 5 h szkolenia na żywo</span><span class="chip">Twoja indywidualna trenerka</span><span class="chip">dostęp do kursu online na 90 dni</span></div>' + // 21.12: Jakub woli kafelki
        '<div class="mk-li"><span class="ic">💳</span><b style="color:#F5C70F">10 rat po 250&nbsp;zł</b> (0%) lub 2&nbsp;500&nbsp;zł</div>' +
        '<div class="mk-li"><span class="ic">📅</span>Najbliższy termin: <b>9–10 stycznia 2027</b><span class="mk-sep"> · </span><span class="mk-hot">zostały 3 miejsca</span></div>';
      g.innerHTML = '🛡️ Jeśli w ciągu 14 dni od szkolenia zgłosisz nam, że nie jesteś zadowolony z efektów, zwrócimy Ci pieniądze.';
    }
    if (wv === 'c') { g.innerHTML = '🛡️ Gwarancja zwrotu pieniędzy · zgłoszenie do 14 dni po szkoleniu'; }
    tag(hero, 'zmiana 1');

    // --- ukryte sekcje (zmiana 10: skrócenie; zmiana 8: jeden blok o Damianie)
    ['92e87e7', '1c27b01', '504f190', 'ab3341c', '2e1f03c4', '0f6abe5', '97ffb38', 'f2e0eaa', 'b57e16f'].forEach(id => hide(sec(id)));

    // --- nowa kolejność
    const order = ['192cbb39', '7111919', 'dfccfd4', '4bf64ee', 'b04b97c', '0ef232f', '1181023', '72df6610', '4b1b3cd9', '61cc61ff', '2dbed4bd', '2bed9a45', '191ffd8', '26e0f960', '333468d', '2e97dbb', '3be6b76', '4700882'];
    order.forEach(id => { const el = sec(id); if (el) root.appendChild(el); });
    tag(sec('7111919'), 'zmiana 5 · z 18. ekranu na 2.');
    // --- wariant do porównania: kompaktowy pasek twórców nad karuzelą
    const U='https://dancecontrol.pl/wp-content/uploads/';
    const ppl=[['Łukasz Smolarski',U+'2023/12/logo5.svg','506 tys.','subskrybentów','https://jakublubczynski.github.io/makieta-grupowe/c/kadry/smolarski_rolka.jpg','drive:125Di7SnMJBPTH_A61Ezkg9e1mLrwNkLh'],
      ['Adrian Gorzycki','https://jakublubczynski.github.io/makieta-grupowe/c/loga/pp.png','392 tys.','subskrybentów',U+'2024/11/Adrian-Gorzycki-2.avif','yts:yOK2Y1Kltfs'],
      ['Maciej Filipkowski','https://jakublubczynski.github.io/makieta-grupowe/c/loga/zsz.svg','164 tys.','subskrybentów',U+'2026/09/influ-filipkowski.webp','yts:to9rf6M4yPU'],
      ['Paweł „Viking” Pawlak','https://jakublubczynski.github.io/makieta-grupowe/c/loga/iws.webp','136 tys.','subskrybentów',U+'2024/11/Pawel-Pawlak-1.webp','drive:1_Wdh4g8myxhFM80AUw_7xWfWRICNd_TU']];
    const FR={"gTFunvoSUYg": [822, 856], "YZCtHcHxREs": [0, 30], "HGxbvPNGMrA": [352, 395], "V4f3eM4om2s": [768, 810]};
    const strip=document.createElement('section'); strip.className='mk-strip mk-strip2';
    strip.innerHTML='<div class="mk-s2"><div class="mk-s2-l">Systemem Dance Control tańczą m.in.:</div><div class="mk-s2-row">'+
      ppl.map(p=>'<button class="mk-s2-i" data-yt="'+p[5]+'" data-start="'+(FR[p[5]]||[0,0])[0]+'" data-end="'+(FR[p[5]]||[0,0])[1]+'" title="'+p[0]+' — obejrzyj opinię"><span class="mk-s2-th" style="background-image:url('+p[4]+')"><span class="mk-s2-pl">▶</span></span><img class="mk-s2-logo" src="'+p[1]+'" alt="'+p[0]+'"><span class="mk-s2-r"><img class="mk-s2-yt" src="'+U+'2026/09/youtube.png" alt="YouTube"><b>'+p[2]+'</b> subskrybentów</span></button>').join('')+
      '<button class="mk-s2-i mk-s2-tv" data-yt="j2vsF4HXb0s" title="Dzień Dobry TVN — obejrzyj materiał"><span class="mk-s2-th" style="background-image:url(https://i.ytimg.com/vi/j2vsF4HXb0s/hqdefault.jpg)"><span class="mk-s2-pl">▶</span></span><img class="mk-s2-tvlogo" src="https://dziendobry.tvn.pl/_i/manifests/lifestyle/icons/apple-touch-icon.png" alt="Dzień Dobry TVN"><span class="mk-s2-r"><b>Dzień Dobry TVN</b></span></button>'+
      '</div></div>';

    // --- warianty układu paska: ?p=2 karty, ?p=3 wyróżniona opinia + logo, ?p=4 łączna liczba + logo
    const pv = new URLSearchParams(location.search).get('p') || '2';
    const K='https://jakublubczynski.github.io/makieta-grupowe/c/kadry/', YT=U+'2026/09/youtube.png';
    const P2=[['Łukasz Smolarski','Biznes Misja','506 tys.',ppl[0][1],K+'smolarski_rolka.jpg','drive:125Di7SnMJBPTH_A61Ezkg9e1mLrwNkLh'],
      ['Adrian Gorzycki','Przygody Przedsiębiorców','392 tys.',ppl[1][1],K+'gorzycki_short.jpg','yts:yOK2Y1Kltfs'],
      ['Paweł „Viking” Pawlak','Inner War Saga','136 tys.',ppl[3][1],K+'viking_rolka.jpg','drive:1_Wdh4g8myxhFM80AUw_7xWfWRICNd_TU'],
      ['Maciej Filipkowski','Zaprojektuj Swoje Życie','164 tys.',ppl[2][1],K+'filipkowski_short.jpg','yts:to9rf6M4yPU']];
    const TVN='<img class="mk-tvlogo" src="https://dziendobry.tvn.pl/_i/manifests/lifestyle/icons/apple-touch-icon.png" alt="Dzień Dobry TVN">';
    if (pv==='2') {
      strip.className='mk-strip mk-v2';
      strip.innerHTML='<div class="mk-in"><p class="mk-eyebrow">Znasz ich? Byli u nas na sali</p><div class="elementor-element elementor-element-ff225c0 text-with-arrow elementor-widget elementor-widget-heading mk-h-wrap"><div class="elementor-widget-container"><h2 class="elementor-heading-title elementor-size-default"><span class="marked-container"><span class="marked">ONI JUŻ TAŃCZĄ<span class="arrow"></span></span></span><span class="text"> SYSTEMEM DANCE CONTROL</span></h2></div></div><p class="mk-sub2">Kliknij i zobacz, co mówią po szkoleniu.</p><div class="mk-cards">'+
        P2.map(p=>'<button class="mk-card" data-yt="'+p[5]+'" data-start="'+(FR[p[5]]||[0,0])[0]+'" data-end="'+(FR[p[5]]||[0,0])[1]+'"><span class="mk-card-th" style="background-image:url('+p[4]+')"><span class="mk-pill"><i class="mk-ico"><svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M0 32C0 14.336 14.336 0 32 0C49.664 0 64 14.336 64 32C64 49.664 49.664 64 32 64C14.336 64 0 49.664 0 32ZM28.16 19.52C27.104 18.72 25.6 19.488 25.6 20.8V43.2C25.6 44.512 27.104 45.28 28.16 44.48L43.104 33.28C43.968 32.64 43.968 31.36 43.104 30.72L28.16 19.52Z" fill="white"/></svg></i></span></span><span class="mk-card-b"><b>'+p[0]+'</b><span class="mk-card-src"><img class="mk-card-logo" src="'+p[3]+'" alt="'+p[1]+'"><span class="mk-dot">·</span><span class="mk-subs"><img class="mk-yt" src="'+YT+'" alt="">'+p[2]+' subskrybentów</span></span></span></button>').join('')+
        '</div><div class="mk-also">Tańczyliśmy również w '+TVN+' <b>Dzień Dobry TVN</b> <button class="mk-also-l" data-yt="j2vsF4HXb0s">Zobacz materiał ▶</button></div></div>';
    }
    if (pv==='3') {
      strip.className='mk-strip mk-v3';
      const f=P2[0];
      strip.innerHTML='<div class="mk-in mk-v3-grid"><button class="mk-feat" data-yt="'+f[5]+'" data-start="'+(FR[f[5]]||[0,0])[0]+'" data-end="'+(FR[f[5]]||[0,0])[1]+'"><span class="mk-feat-th" style="background-image:url('+f[4]+')"><span class="mk-pl mk-pl-l">▶</span></span></button>'+
        '<div class="mk-v3-r"><p class="mk-eyebrow">Znasz ich? Byli u nas na sali</p><div class="elementor-element elementor-element-ff225c0 text-with-arrow elementor-widget elementor-widget-heading mk-h-wrap"><div class="elementor-widget-container"><h2 class="elementor-heading-title elementor-size-default"><span class="marked-container"><span class="marked">ONI JUŻ TAŃCZĄ<span class="arrow"></span></span></span><span class="text"> SYSTEMEM DANCE CONTROL</span></h2></div></div><p class="mk-v3-q">„Od tanecznego sztywniaka do wymiatacza” — Łukasz Smolarski</p><p class="mk-v3-who"><b>'+f[0]+'</b> · <img class="mk-yt" src="'+YT+'" alt="">'+f[2]+' subskrybentów <img class="mk-card-logo" src="'+f[3]+'" alt=""></p>'+
        '<p class="mk-v3-also">Tańczyli z nami też:</p><div class="mk-v3-list">'+P2.slice(1).map(p=>'<button class="mk-mini" data-yt="'+p[5]+'" data-start="'+(FR[p[5]]||[0,0])[0]+'" data-end="'+(FR[p[5]]||[0,0])[1]+'"><span class="mk-mini-th" style="background-image:url('+p[4]+')"><span class="mk-pl mk-pl-s">▶</span></span><span class="mk-mini-b"><img class="mk-card-logo" src="'+p[3]+'" alt="'+p[1]+'"><span><span class="mk-subs"><img class="mk-yt" src="'+YT+'" alt="">'+p[2]+' subskrybentów</span></span></span></button>').join('')+
        '<button class="mk-mini" data-yt="j2vsF4HXb0s"><span class="mk-mini-th" style="background-image:url(https://i.ytimg.com/vi/j2vsF4HXb0s/hqdefault.jpg)"><span class="mk-pl mk-pl-s">▶</span></span><span class="mk-mini-b">'+TVN+'<span>Dzień Dobry TVN</span></span></button></div></div></div>';
    }
    if (pv==='4') {
      strip.className='mk-strip mk-v4';
      strip.innerHTML='<div class="mk-in"><div class="mk-v4-top"><div class="mk-v4-num"><div><p class="mk-eyebrow">Znasz ich? Byli u nas na sali</p><div class="elementor-element elementor-element-ff225c0 text-with-arrow elementor-widget elementor-widget-heading mk-h-wrap"><div class="elementor-widget-container"><h2 class="elementor-heading-title elementor-size-default"><span class="marked-container"><span class="marked">ONI JUŻ TAŃCZĄ<span class="arrow"></span></span></span><span class="text"> SYSTEMEM DANCE CONTROL</span></h2></div></div><p class="mk-sub2">Kliknij i zobacz, co mówią po szkoleniu.</p></div></div>'+
        '<div class="mk-v4-faces">'+P2.map(p=>'<button class="mk-face" data-yt="'+p[5]+'" data-start="'+(FR[p[5]]||[0,0])[0]+'" data-end="'+(FR[p[5]]||[0,0])[1]+'" title="'+p[0]+'" style="background-image:url('+p[4]+')"><span class="mk-pl mk-pl-s">▶</span></button>').join('')+'</div></div>'+
        '<div class="mk-v4-logos">'+P2.map(p=>'<span class="mk-v4-l"><img src="'+p[3]+'" alt="'+p[1]+'"><em><img class="mk-yt" src="'+YT+'" alt="">'+p[2]+'</em></span>').join('')+'<span class="mk-v4-l">'+TVN+'<em>Dzień Dobry TVN</em></span></div></div>';
    }
    root.insertBefore(strip, sec('7111919'));
    tag(strip, 'zmiana 5 · znani uczestnicy (karty)'); hide(sec('7111919'));
    const lb=document.createElement('div'); lb.className='mk-lb'; lb.innerHTML='<div class="mk-lb-wrap"><div class="mk-lb-box"><button class="mk-lb-x">×</button><div class="mk-lb-v"></div></div><div class="mk-lb-cta"><a class="mk-lb-btn" href="#cena">Wybierz termin i zapisz się</a><span>Najbliższy termin: 9–10 stycznia 2027 · 10 rat po 250 zł</span></div></div>'; document.body.appendChild(lb);
    document.addEventListener('click',e=>{const b=e.target.closest('[data-yt]'); if(!b) return; e.preventDefault(); const isD=b.dataset.yt.startsWith('drive:'), isS=b.dataset.yt.startsWith('yts:'); const vid=isS?b.dataset.yt.slice(4):b.dataset.yt; lb.classList.toggle('pion',isD||isS); lb.querySelector('.mk-lb-v').innerHTML= isD ? '<iframe src="https://drive.google.com/file/d/'+b.dataset.yt.slice(6)+'/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>' : '<iframe src="https://www.youtube.com/embed/'+vid+'?autoplay=1&rel=0&modestbranding=1'+(b.dataset.start&&b.dataset.start!=='0'?'&start='+b.dataset.start:'')+(b.dataset.end&&b.dataset.end!=='0'?'&end='+b.dataset.end:'')+'" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>'; lb.classList.add('on');});
    lb.addEventListener('click',e=>{if(e.target.classList.contains('mk-lb-btn')){e.preventDefault(); lb.classList.remove('on'); lb.querySelector('.mk-lb-v').innerHTML=''; const c=document.getElementById('cena'); if(c) c.scrollIntoView({behavior:'smooth',block:'start'}); return;} if(e.target===lb||e.target.classList.contains('mk-lb-x')){lb.classList.remove('on'); lb.querySelector('.mk-lb-v').innerHTML='';}});
    tag(sec('dfccfd4'), 'zmiana 9 · z 14. ekranu na 3.');
    const vw = sec('dfccfd4').querySelector('[data-id="8113651"]');
    if (vw) { vw.innerHTML='<button class="mk-svid" data-yt="XLOfMUPUQSQ" data-end="360"><span class="mk-svid-th" style="background-image:url(https://i.ytimg.com/vi/XLOfMUPUQSQ/maxresdefault.jpg)"><span class="mk-svid-pill"><i class="mk-ico"><svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M0 32C0 14.336 14.336 0 32 0C49.664 0 64 14.336 64 32C64 49.664 49.664 64 32 64C14.336 64 0 49.664 0 32ZM28.16 19.52C27.104 18.72 25.6 19.488 25.6 20.8V43.2C25.6 44.512 27.104 45.28 28.16 44.48L43.104 33.28C43.968 32.64 43.968 31.36 43.104 30.72L28.16 19.52Z" fill="white"/></svg></i>6 min</span></span></button>'; }
    { const tx=[...sec('dfccfd4').querySelectorAll('.elementor-widget-text-editor')].find(w=>/Zobacz, jak uczymy/.test(w.innerText));
      if (tx) tx.querySelector('.elementor-widget-container').innerHTML='<p class="mk-jws"><b>Zobacz cały weekend od środka:</b> pierwsze kroki solo, taniec w parze z trenerkami, podnoszenie partnerki i to, co mówią kursanci po 2 dniach.</p>'; }
    { const jv=new URLSearchParams(location.search).get('j') || 'g'; const js=sec('dfccfd4');
      if (jv==='b'||jv==='c'||jv==='d') {
        js.classList.add('mk-jw', jv==='b'?'mk-jw-b':'mk-jw-c'); if (jv==='d') js.classList.add('mk-jw-d');
        const tx=js.querySelector('.mk-jws'); if (tx) tx.innerHTML = jv==='b' ? 'Cały weekend od środka: zajęcia, postępy i opinie kursantów po 2 dniach.' : '<b>W 6 minut zobaczysz:</b>';
        if ((jv==='c'||jv==='d') && tx) tx.insertAdjacentHTML('afterend','<ul class="mk-jw-list"><li>jak wygląda pierwszy dzień — od zera do tańca w parze</li><li>jak trenerki prowadzą każdego kursanta</li><li>co mówią kursanci po 2 dniach</li></ul>');
        if (jv==='d') { const ul=js.querySelector('.mk-jw-list'); if (ul) ul.insertAdjacentHTML('afterend','<div class="mk-jw-proof"><span><b>★ 4,8</b> w Google</span><span><b>6500+</b> przeszkolonych</span><span><b>2 dni</b> · 10 h na sali</span></div>');
          const h=js.querySelector('.elementor-heading-title'); if (h && !h.querySelector('.mk-hl2')) h.innerHTML='Jak wygląda <span class="mk-hl2">szkolenie</span>'; }
        const vb=js.querySelector('.mk-svid'); if (vb) vb.insertAdjacentHTML('afterend','<div class="mk-jw-cta"><a href="#cena" class="mk-jw-btn">Wybierz termin i zapisz się</a></div>');
        js.querySelectorAll('.mk-jw-btn').forEach(a=>a.addEventListener('click',e=>{e.preventDefault(); document.getElementById('cena').scrollIntoView({behavior:'smooth'});}));
      } }
    { const jv=new URLSearchParams(location.search).get('j') || 'g'; const js=sec('dfccfd4');
      if (jv==='e'||jv==='f'||jv==='g') {
        js.classList.add('mk-jw','mk-jw-e'); if (jv==='f'||jv==='g') js.classList.add('mk-jw-f'); if (jv==='g') js.classList.add('mk-jw-g');
        js.querySelectorAll('.elementor-widget-heading,.elementor-widget-text-editor').forEach(w=>{ if(!w.querySelector('.mk-svid')) w.style.display='none'; });
        const th=js.querySelector('.mk-svid-th');
        if (th) th.insertAdjacentHTML('beforeend','<span class="mk-jwe-ov"></span><span class="mk-jwe-t"><span class="mk-jwe-h"><div class="elementor-element elementor-element-ff225c0 text-with-arrow elementor-widget elementor-widget-heading mk-h-wrap mk-jwe-hw"><div class="elementor-widget-container"><h2 class="elementor-heading-title elementor-size-default"><span class="text">JAK WYGLĄDA </span><span class="marked-container"><span class="marked">SZKOLENIE<span class="arrow"></span></span></span></h2></div></div></span><span class="mk-jwe-s">Zobacz cały weekend od środka: zajęcia, postępy i opinie kursantów po 2 dniach</span></span>');
        const vb=js.querySelector('.mk-svid'); if (vb) vb.insertAdjacentHTML('afterend','<div class="mk-jw-cta"><a href="#cena" class="mk-jw-btn">Wybierz termin i zapisz się</a></div>');
        js.querySelectorAll('.mk-jw-btn').forEach(a=>a.addEventListener('click',e=>{e.preventDefault(); document.getElementById('cena').scrollIntoView({behavior:'smooth'});}));
        if (jv==='g') { const c=js.querySelector('.mk-jw-cta'); if (c && !c.querySelector('.mk-jwc-stats')) { const a=c.querySelector('.mk-jw-btn');
          c.insertAdjacentHTML('afterbegin','<div class="mk-jwc-stats"><span><b>★ 4,8</b> w Google · 124 opinie</span><span><b>6500+</b> przeszkolonych osób</span><span><b>2 dni · 10 h</b> na sali z trenerką</span></div>');
          c.insertAdjacentHTML('beforeend','<p class="mk-jwc-info">📅 Najbliższy termin: <b>9–10 stycznia 2027</b> · <span class="mk-jwc-hot">zostały 3 miejsca</span></p><p class="mk-jwc-g">🛡️ Jeśli w ciągu 14 dni od szkolenia zgłosisz nam, że nie jesteś zadowolony z efektów, zwrócimy Ci pieniądze.</p>'); } }
        if (jv==='f'||jv==='g') { const b=js.querySelector('.mk-svid'); if (b) { b.removeAttribute('data-yt'); b.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); const th=b.querySelector('.mk-svid-th'); if (th.querySelector('iframe')) return; const orig=th.innerHTML; th.innerHTML='<iframe src="https://www.youtube.com/embed/XLOfMUPUQSQ?autoplay=1&rel=0&modestbranding=1&playsinline=1&end=360&enablejsapi=1&origin='+encodeURIComponent(location.origin)+'" allow="autoplay; encrypted-media; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>'; th.classList.add('mk-playing');
          // 21.12: po zakończeniu filmu wracamy do naszej grafiki zamiast ekranu końcowego YouTube
          const fr=th.querySelector('iframe'); const hello=()=>{ try{ fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:'mk-svid',channel:'widget'}),'*'); }catch(_){} };
          fr.addEventListener('load',()=>{ hello(); let n=0; const t=setInterval(()=>{ hello(); if(++n>10) clearInterval(t); },500); });
          const onMsg=ev=>{ if(!/youtube\.com$/.test(new URL(ev.origin).hostname) || ev.source!==fr.contentWindow) return; let d; try{ d=JSON.parse(ev.data); }catch(_){ return; }
            const st = d.event==='onStateChange' ? d.info : (d.event==='infoDelivery' && d.info && d.info.playerState!==undefined ? d.info.playerState : null);
            if (st===0) { window.removeEventListener('message',onMsg); th.innerHTML=orig; th.classList.remove('mk-playing'); } };
          window.addEventListener('message',onMsg); }, true); } }
      } }
    tag(sec('dfccfd4'), 'zmiana 9 · Jak wygląda szkolenie (gotowe)');
    { const ps=sec('72df6610'); if (ps && !ps.querySelector('.mk-prog')) {
        ['4b1b3cd9','61cc61ff','2dbed4bd','2bed9a45','191ffd8'].forEach(id=>hide(sec(id)));
        const tx=ps.querySelector('[data-id="744f04eb"] .elementor-widget-container');
        if (tx) tx.innerHTML='<p>Zaczynamy od zera. Nie musisz nic umieć, nawet jeśli dziś Twój taniec to klaskanie w dłonie.</p>';
        const K='https://jakublubczynski.github.io/makieta-grupowe/c/kadry/p6_';
        const days=[['Sobota','10:00–15:00',[['1.jpg','Wyczucie rytmu','20 min','Słyszysz, kiedy ruszyć, w każdej piosence, nawet jeśli dziś w ogóle nie czujesz muzyki.'],
                                                ['2.jpg','Taniec solo','40 min','Masz prosty zestaw ruchów, z którym bawisz się na parkiecie, zamiast stać sztywno pod ścianą.'],
                                                ['3.jpg','Taniec w parze','4 h','Prowadzisz partnerkę pewnie, nawet jeśli ona nie zna kroków. Ruchy łączysz w swobodny taniec, bez liczenia kroków w głowie.']]],
                    ['Niedziela','9:30–15:00',[['4.jpg','Podsumowanie soboty','30 min','Razem podsumowujemy sobotę: co wchodzi Ci łatwo, z czym masz trudności i co trzeba doszlifować. Na tym skupiamy się drugiego dnia.'],
                                                ['4.jpg','Taniec solo','1 h','Powtarzasz i rozbudowujesz ruchy solo, żeby wychodziły Ci bez myślenia.'],
                                                ['6.webp','Taniec w parze, podnoszenie i praktyka','4 h','Uczysz się efektownego podnoszenia partnerki, którego nie uczy żadna szkoła tańca, a potem praktyka, praktyka, praktyka. Partnerki się zmieniają, więc po szkoleniu zatańczysz z każdą.']]]];
        ps.insertAdjacentHTML('beforeend','<div class="mk-prog"><div class="mk-days">'+days.map(d=>'<div class="mk-day"><div class="mk-day-h"><b>'+d[0]+'</b><span>'+d[1]+'</span></div><ol class="mk-prog-list">'+d[2].map(s=>'<li><div class="mk-prog-img" style="background-image:url('+K+s[0]+')"></div><div class="mk-prog-t"><em class="mk-dur">'+s[2]+'</em><b>'+s[1]+'</b><span>'+s[3]+'</span></div></li>').join('')+'</ol>'+'</div>').join('')+'</div><div class="mk-prog-eff"><p><b>Efekt po 2 dniach:</b> wychodzisz na parkiet i wiesz, co robić, solo i w parze. Sprawdź sam.</p><a href="#cena" class="mk-prog-cta">Wybierz termin i zapisz się</a></div></div>');
        { const c=ps.querySelector('.mk-prog-cta'); if (c) c.addEventListener('click',e=>{ e.preventDefault(); const t=document.getElementById('cena')||sec('26e0f960'); if (t) t.scrollIntoView({behavior:'smooth',block:'start'}); }); }
        tag(ps,'program: sobota i niedziela zamiast 6 modułów'); } }

    { const ib=sec('b04b97c'); const tx=ib&&ib.querySelector('[data-id="28d90f6"] .elementor-widget-container');
      if (tx) tx.innerHTML='<p>Możesz dalej czuć, jak po wyjściu na parkiet wstyd zżera Cię od środka, albo zapisać się do klasycznej szkoły tańca i czekać miesiącami na efekty. Możesz też postawić na system Dance Control, który wybrało już ponad 6500 osób.</p>';
      if (ib) tag(ib,'przywrócone · krótszy wstęp, 6500 osób');
      const cs=sec('0ef232f'); const g=cs&&cs.querySelector('[data-id="afe108e"]');
      const g2=cs&&cs.querySelector('[data-id="2c9a321"]');
      if (g && g2 && !cs.querySelector('.mk-plus6')) { const n=g2.cloneNode(true); n.classList.add('mk-plus6');
        const t=n.querySelector('.elementor-icon-box-title, .elementor-icon-box-description, p, span.elementor-icon-box-title');
        const tt=n.querySelector('.elementor-icon-box-title')||t; tt.innerHTML='<span>Szkolenie tylko dla mężczyzn: ćwiczysz wśród takich samych początkujących jak Ty.</span>';
        g.insertAdjacentElement('beforebegin', n); }
      if (cs) tag(cs,'przywrócone · + „tylko dla mężczyzn”'); }

    { const acc=document.querySelector('[data-id="09e39ec"]'); const items=acc?[...acc.querySelectorAll('details')]:[];
      if (items.length>2 && !acc.querySelector('.mk-faq-nocleg')) { const c=items[1].cloneNode(true); c.removeAttribute('open'); c.classList.add('mk-faq-nocleg');
        c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
        c.querySelector('summary .e-n-accordion-item-title-text').textContent=' Jestem spoza Warszawy. Co z noclegiem? ';
        const reg=[...c.children].find(e=>e.tagName!=='SUMMARY');
        if (reg) reg.innerHTML='<div class="mk-faq-a"><p>Jeśli dojeżdżasz z daleka, zostań na noc między dniami szkolenia. Nocleg rezerwujesz sam — najprościej wpisać adres sali w Booking albo Airbnb, w okolicy jest dużo opcji.</p></div>';
        items[0].insertAdjacentElement('afterend', c); tag(c,'nowe pytanie'); } }

    { const dk=sec('4bf64ee'); if (dk) { dk.classList.add('mk-dk');
        ['bf5101a','c06572c','6cc8bb1','7b9a2d0','083b05f','1be5282'].forEach(id=>{ const w=dk.querySelector('[data-id="'+id+'"]'); if(w) w.style.display='none'; });
        // C26: nowa treść „Dla kogo” (21.12.2026)
        const ico=['💍','🪵','🔁','⏳','💃','🚗'];
        const pts=[['Masz wesele albo imprezę za kilka tygodni','Zdążysz, bo wystarczy jeden weekend.'],
          ['Nigdy nie tańczyłeś i czujesz się jak drewno','Zaczynamy od zera: od rytmu i podstawowego kroku.'],
          ['Tańczysz, ale ciągle te same ruchy','Nauczysz się prowadzić partnerkę i płynnie łączyć nowe ruchy.'],
          ['Myślisz, że jesteś za stary na naukę','Wiek nie ma znaczenia. Trenerka pokazuje każdy ruch tyle razy, ile potrzebujesz.'],
          ['Przyjdziesz sam, bez partnerki','Nie potrzebujesz pary: każdy tańczy z własną trenerką przez całe szkolenie.'],
          ['Mieszkasz daleko od Warszawy','Przyjeżdżają do nas mężczyźni z całej Polski. Przyjeżdżasz raz, na jeden weekend, zamiast jeździć na zajęcia co tydzień przez kilka miesięcy.']];
        const h=dk.querySelector('[data-id="ff225c0"]');
        { const ht=h&&h.querySelector('.elementor-heading-title > .text'); if (ht) ht.textContent=' JEST TO SZKOLENIE'; }
        if (h) h.insertAdjacentHTML('afterend','<ul class="mk-dk-list">'+pts.map((p,i)=>'<li><i class="mk-dk-ico">'+ico[i]+'</i><div><b>'+p[0]+'</b><span>'+p[1]+'</span></div></li>').join('')+'</ul>');
        { const dkv=new URLSearchParams(location.search).get('dk') || '2'; const im=dk.querySelector('[data-id="8a3abd5"] img');
          if (dkv && im) { im.removeAttribute('srcset'); im.removeAttribute('sizes'); im.src='https://jakublubczynski.github.io/makieta-grupowe/c/kadry/dk_'+dkv+'.jpg'; dk.classList.add('mk-dk-photo'); } }
        tag(dk,'zmiana · Dla kogo (nowa treść, jasne tło)'); } }

    sec('72df6610').id = 'program';
    sec('2e97dbb').id = 'weekend';
    sec('4700882').id = 'faq';

    // --- cena i terminy (zmiana 2, 4, 11)
    const price = sec('26e0f960'); price.id = 'cena'; price.classList.add('mk-price');
    [...document.querySelectorAll('p, span, div, h2, h3, h4')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && /Napisz\s+do\s+nas\s+wiadomo/.test(n.textContent))).forEach(x => { x.textContent = 'Wybierz weekend i zapisz się. Bezpłatna zmiana terminu do 14 dni przed szkoleniem.'; x.classList.add('mk-lead'); });
    // poprawka 1 (21.12): duża granatowa cena, raty pod spodem, bez kwoty VAT
    const ph = byText('.elementor-heading-title', /2500/, price);
    if (ph) {
      ph.innerHTML = '<span class="mk-p-name">SZKOLENIE GRUPOWE</span>';
      ph.insertAdjacentHTML('afterend', '<div class="mk-p-big">2&nbsp;500&nbsp;zł</div><div class="mk-p-raty">lub 10 rat po 250&nbsp;zł (0%)</div><div class="mk-p-brutto">cena brutto · raty 0% PayU: 5, 7 albo 10 rat</div>');
    }
    price.querySelectorAll('li, .elementor-icon-list-text').forEach(li => {
      li.innerHTML = li.innerHTML.replace(/Indywidualny feedback i dostęp do dwóch trenerów w trakcie szkolenia/, 'Indywidualny feedback od głównego trenera i Twojej trenerki')
        .replace(/Twoja piękna indywidualna trenerka/, 'Twoja indywidualna trenerka')
        .replace(/Materiały \(kurs online, pisemne oraz ćwiczenia\)/, 'Kurs wideo Dance Control Online na 90 dni')
        // poprawka 4 (21.12): krótszy opis systemu
        .replace(/Niezawodny system, dzięki któremu nauczysz się tańczyć w 2 dni z dziewczyną na imprezę lub do klubu/, 'System Dance Control: tańczysz z partnerką po 2 dniach');
    });
    // poprawka 4 (21.12): „Twoja indywidualna trenerka” na pierwszym miejscu listy
    const trLi = [...price.querySelectorAll('.elementor-icon-list-item')].find(x => /Twoja indywidualna trenerka/.test(x.innerText));
    if (trLi) trLi.parentNode.prepend(trLi);
    const form = price.querySelector('form.cart');
    // poprawka 2 (21.12): na liście 3 najbliższe terminy z liczbą wolnych miejsc; terminy, które minęły, znikają
    if (form) {
      const months = { stycznia: 0, lutego: 1, marca: 2, kwietnia: 3, maja: 4, czerwca: 5, lipca: 6, sierpnia: 7, 'września': 8, 'października': 9, listopada: 10, grudnia: 11 };
      const now = new Date(); now.setHours(0, 0, 0, 0);
      let vars = []; try { vars = JSON.parse(form.getAttribute('data-product_variations')) || []; } catch (e) {}
      const terms = vars.filter(v => v.is_in_stock).map(v => {
        const t = v.attributes.attribute_data; const m = t.match(/^(\d+)-(\d+)\s+(\S+)/);
        if (!m) return null;
        const mi = months[m[3].toLowerCase()]; if (mi === undefined) return null;
        let y = now.getFullYear(); let d = new Date(y, mi, +m[2]); if (d < now && (now - d) > 1000 * 60 * 60 * 24 * 60) d = new Date(++y, mi, +m[2]);
        return { t, d, y, label: (+m[1]) + '–' + (+m[2]) + ' ' + m[3].toLowerCase(), left: v.max_qty };
      }).filter(x => x && x.d >= now).sort((a, b) => a.d - b.d).slice(0, 3);
      // zmiana 21.12 (Jakub): zostaje rozwijana lista, ale liczba wolnych miejsc jest widoczna już na liście
      const sel = form.querySelector('select[name="attribute_data"]');
      const seats = n => n ? ' · zostały ' + n + ' ' + (n === 1 ? 'miejsce' : (n < 5 ? 'miejsca' : 'miejsc')) : '';
      const byVal = {}; terms.forEach(x => { byVal[x.t] = x.label + seats(x.left); });
      const relabel = () => {
        if (!sel) return;
        [...sel.options].forEach(o => {
          if (!o.value) { if (o.text !== 'Wybierz termin') o.text = 'Wybierz termin'; return; }
          if (byVal[o.value]) { if (o.text !== byVal[o.value]) o.text = byVal[o.value]; }
          else o.remove(); // terminy, które minęły albo są poza 3 najbliższymi
        });
      };
      relabel();
      if (sel) new MutationObserver(relabel).observe(sel, { childList: true, subtree: true, characterData: true });
      const lab = form.querySelector('table.variations th.label'); if (lab) lab.style.display = 'none';
      if (sel) sel.classList.add('mk-select');
      const dh = byText('.elementor-heading-title', /Dostępne terminy/, price); if (dh) dh.textContent = 'Wybierz termin';
      // poprawka 3 (21.12): przycisk mówi, co robi klient
      const fix = () => { const b = form.querySelector('.single_add_to_cart_button'); if (b && b.textContent.trim() !== 'Wybieram ten termin') b.textContent = 'Wybieram ten termin'; };
      fix(); new MutationObserver(fix).observe(form, { childList: true, subtree: true, characterData: true });
    }
    // poprawka 5 (21.12): na telefonie bez dużego zdjęcia pod formularzem (CSS: .mk-price-photo)
    const photo = price.querySelector('[data-id="6a936fcd"]'); if (photo) photo.classList.add('mk-price-photo');
    if (form) form.insertAdjacentHTML('afterend', '<ul class="mk-trust"><li>Bezpłatna zmiana terminu do 14 dni przed szkoleniem</li><li>Jeśli po szkoleniu nie będziesz zadowolony, zwrócimy Ci pieniądze — zgłoszenie do 14 dni po szkoleniu</li><li>BLIK · karta · szybki przelew · raty 0% PayU · faktura</li></ul><p class="mk-ask">Masz pytanie przed zapisem? <a href="tel:+48796123999">Napisz lub zadzwoń: +48 796 123 999</a></p>');
    tag(price, 'zmiana 2 · 4 · 11 · z 27,5. ekranu na ok. 9.');

    // --- opinie (zmiana 6): bez zrzutów z Messengera
    const rev = sec('333468d'); rev.id = 'opinie';
    rev.querySelectorAll('[data-elementor-id="342"]').forEach(hide);
    tag(rev, 'zmiana 6 · bez 6 ekranów zrzutów z Messengera');

    // --- formularz „Zadaj nam dowolne pytanie” → link (zmiana 11)
    const ask = byText('.elementor-heading-title', /ZADAJ NAM/);
    if (ask) { const s = ask.closest('.elementor-top-section, .e-con.e-parent'); if (s) { hide(s); } }

    // --- spójne liczby (zmiana 8)
    const kim = sec('1181023');
    kim.querySelectorAll('.elementor-widget-text-editor').forEach(t => {
      t.innerHTML = t.innerHTML.replace(/ponad 5 500 osób/g, 'ponad 6500 osób').replace(/Od 11 lat/g, 'Od ponad dekady').replace(/Tańczę od ponad 1\d lat/g, 'Tańczę od 18 lat');
    });
    tag(kim, 'zmiana 8 · jeden blok o Damianie, spójne liczby');

    // --- gwarancja z terminem
    const gw = sec('3be6b76');
    const gt = gw && gw.querySelector('.elementor-widget-text-editor');
    if (gt) gt.insertAdjacentHTML('beforeend', '<p style="font-weight:600">Wystarczy, że napiszesz do nas w ciągu 14 dni po odbyciu szkolenia.</p>');

    // --- link zamiast formularza pod FAQ
    sec('4700882').insertAdjacentHTML('beforeend', '<p class="mk-ask" style="padding:0 20px 40px">Nie ma Twojego pytania? <a href="tel:+48796123999">Napisz do nas albo zadzwoń: +48 796 123 999</a></p>');

    // --- pasek przy kciuku (zmiana 3)
    const st = document.createElement('div'); st.className = 'mk-sticky';
    st.innerHTML = '<div class="p">2&nbsp;500&nbsp;zł<small>lub 10&nbsp;×&nbsp;250&nbsp;zł</small></div><a class="mk-btn" href="#cena">Wybierz termin</a>';
    document.body.appendChild(st);
    let a = false, b = false; const heroBtn = lastBtn || hero;
    new IntersectionObserver(e => { a = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; st.classList.toggle('on', a && !b); }).observe(heroBtn);
    new IntersectionObserver(e => { b = e[0].isIntersecting; st.classList.toggle('on', a && !b); }, { threshold: 0.05 }).observe(price);


    // ===== MAKIETA C (21.12.2026): zmiany według wzorca strony sprzedażowej =====
    const HC=(a,b,cls)=>'<div class="elementor-element elementor-element-ff225c0 text-with-arrow elementor-widget elementor-widget-heading mk-h-wrap mk-hc '+(cls||'')+'"><div class="elementor-widget-container"><h2 class="elementor-heading-title elementor-size-default">'+(a?'<span class="text">'+a+'</span>':'')+'<span class="marked-container"><span class="marked">'+b+'<span class="arrow"></span></span></span></h2></div></div>';
    const tagC=(el,t)=>{ if(!el) return; tag(el,t); const x=el.querySelector(':scope > .mk-tag'); if(x){ x.classList.add('mk-tag-c'); } };
    const toCena=e=>{ e.preventDefault(); const c=document.getElementById('cena'); if(c) c.scrollIntoView({behavior:'smooth',block:'start'}); };
    const GW='Jeśli po szkoleniu uznasz, że Ci się nie podobało albo nie czujesz wartości z tego, czego się nauczyłeś, oddamy Ci całą wpłaconą kwotę. Wystarczy jeden mail w ciągu 14 dni.';

    // C1: „Co dostajesz w cenie” + „Dlaczego 2 500 zł” tuż przed ceną (treść: oferta Karola, sekcje 6, 10 i 11)
    { const s=document.createElement('section'); s.className='mk-c mk-stack'; s.id='co-dostajesz';
      const it=[['🗓️','2 dni, 10 godzin na sali','Sobota 10:00–15:00 i niedziela 9:30–15:00 w Warszawie.'],
        ['💃','Twoja indywidualna trenerka','Tańczysz z nią w parze. Daje Ci bezpośredni feedback i poprawia Cię na bieżąco. Tańczysz też z pozostałymi trenerkami.'],
        ['👫','Bez dopłaty za partnerkę','Możesz przyjść z partnerką: dołącza do tańca w parze bez dopłaty, a trenerka pracuje z Wami obojgiem. Możesz też przyjść sam.'],
        ['🎯','Główny trener i dodatkowe trenerki','Szkolenie prowadzi główny trener, a dodatkowe trenerki chodzą po sali i pomagają.'],
        ['🧠','System Dance Control','Rytm, prosty zestaw ruchów, łączenie ich w swobodny taniec i pewne prowadzenie partnerki. Bez skomplikowanych schematów i bez choreografii.'],
        ['📱','Kurs Dance Control Online na 90 dni','Po szkoleniu utrwalasz i ćwiczysz w domu. 90 dni liczymy od dnia, w którym odbierzesz kurs.'],
        ['🛡️','Gwarancja satysfakcji',GW]];
      s.innerHTML='<div class="mk-in">'+HC('CO DOSTAJESZ ','W CENIE')+'<ul class="mk-stack-l">'+it.map(x=>'<li><i>'+x[0]+'</i><div><b>'+x[1]+'</b><span>'+x[2]+'</span></div></li>').join('')+'</ul>'+
        '<div class="mk-sum"><div><b>Razem:</b> 10 godzin na sali z własną trenerką, system Dance Control, kurs online na 90 dni i gwarancja satysfakcji.</div><div class="mk-sum-p"><span>2&nbsp;500&nbsp;zł</span> albo 10 rat po 250&nbsp;zł (0%)</div><a href="#cena" class="mk-btn mk-sum-btn">Wybierz termin</a></div>'+
        '<div class="mk-why"><b>Dlaczego 2&nbsp;500&nbsp;zł?</b><p>Nie płacisz za godziny na sali, tylko za efekt. To system stworzony dla mężczyzn, który w 2 dni daje praktyczny taniec na wesela, imprezy i do klubu. Zamiast długich miesięcy zajęć masz jeden intensywny weekend, własną trenerkę i korektę na żywo, a potem kurs online do utrwalenia. Jeśli uznasz, że nie było warto, oddamy Ci pieniądze.</p></div></div>';
      root.insertBefore(s, sec('26e0f960')); tag(s,'C1 · nowa sekcja: co dostajesz + dlaczego taka cena'); }

    // C3: przy zapisie adres i godziny + wyraźne „Masz pytanie?”
    { const pr=document.getElementById('cena'); const ak=pr&&pr.querySelector('.mk-ask');
      if (ak) { ak.insertAdjacentHTML('beforebegin','<p class="mk-where">📍 Warszawa, al. Prymasa Tysiąclecia 76E (metro Młynów) · sobota 10:00–15:00, niedziela 9:30–15:00</p>');
        ak.classList.add('mk-ask-c'); ak.innerHTML='<b>Masz pytanie przed zapisem?</b> Zadzwoń: <a href="tel:+48796123999">+48 796 123 999</a> albo napisz: <a href="mailto:info@dancecontrol.pl">info@dancecontrol.pl</a>'; }
      tagC(pr,'C3 · adres i godziny + „Masz pytanie?” przy zapisie'); }

    // C4: „Nie dla Ciebie, jeśli…” (persona Karola, sekcja 10; oferta, sekcja 4)
    { const dk=sec('4bf64ee'); const ul=dk&&dk.querySelector('.mk-dk-list');
      if (ul) { ul.insertAdjacentHTML('afterend','<div class="mk-notfor"><b>To szkolenie nie jest dla Ciebie, jeśli:</b><ul><li>szukasz choreografii albo jednego układu, np. pierwszego tańca na własne wesele,</li><li>chcesz uczyć się stylów turniejowych,</li><li>wolisz zajęcia raz w tygodniu przez kilka miesięcy.</li></ul></div>'); tagC(dk,'C4 · „nie dla Ciebie, jeśli…”'); } }

    // C5: opinie w formie „przed → po” (słowa kursantów z istniejących opinii, bez dopisków)
    { const rv=sec('333468d');
      const pp=[['Kamil Dąbrowski','Przed szkoleniem niechętnie tańczyłem, czułem się skrępowany i mało swobodnie.','Taniec sprawia mi ogromną przyjemność i wiem, jak poruszać się po parkiecie.'],
        ['Michał Sitarek','Nie lubiłem tańczyć, ponieważ uważałem, że moje ruchy są niezgrabne i śmieszne.','Szkolenie pozwoliło mi tę barierę przełamać, a dodatkowo nauczyłem się wielu ciekawych, nowych ruchów.'],
        ['Tomek Hebda','Mówili, że nauczą mnie rytmu. Nie wierzyłem.','Nie dość, że obietnicę dowieźli, to jeszcze dodali (…) świetnie poukładane szkolenie, które pozwala Ci tańczyć już podczas kursu.']];
      if (rv && !rv.querySelector('.mk-pp')) { const t=rv.querySelector(':scope > .mk-tag');
        const PPF='<svg class="mk-pp-src" width="20" height="20" viewBox="0 0 24 24" role="img" aria-label="Opinia z Facebooka"><circle cx="12" cy="12" r="11.5" fill="#fff"/><path fill="#0866FF" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>';
        const PPG='<svg class="mk-pp-src" width="20" height="20" viewBox="0 0 48 48" role="img" aria-label="Opinia z Google"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.9l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-5 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
        const html='<div class="mk-pp"><div class="mk-in">'+HC('CO MÓWIĄ ','PO SZKOLENIU')+'<div class="mk-pp-g">'+pp.map(x=>'<div class="mk-pp-c"><div class="pr"><span class="lb">Przed</span><p>„'+x[1]+'”</p></div><div class="po"><span class="lb">Po</span><p>„'+x[2]+'”</p></div><div class="who"><img class="mk-pp-av" src="'+U+'2025/08/'+({'Kamil Dąbrowski':'Kamil-Dabrowski','Michał Sitarek':'Michal-Sitarek','Tomek Hebda':'Tomek-Hebda'})[x[0]]+'.jpg" alt="'+x[0]+'"><span><b>'+x[0]+'</b><img class="mk-pp-st" src="'+U+'2023/12/dc-stars.svg" alt="Ocena 5 na 5"></span>'+(x[0]==='Tomek Hebda'?PPG:PPF)+'</div></div>').join('')+'</div></div></div>';
        if (t) t.insertAdjacentHTML('afterend',html); else rv.insertAdjacentHTML('afterbegin',html);
        tagC(rv,'C5 · opinie przed → po'); } }

    // C6: sprzątanie
    hide(sec('2e97dbb')); // „Ważne informacje” – dublowały FAQ (i miały niedzielę od 10:00)
    { const a=sec('b04b97c'), b=sec('0ef232f'); const ac=a&&a.querySelector(':scope > .elementor-container');
      if (ac && b) { const bt=b.querySelector(':scope > .mk-tag'); if (bt) bt.after(ac); else b.prepend(ac); ac.classList.add('mk-merged'); hide(a); tagC(b,'C6 · połączone: „Czy jest inna droga” + porównanie'); } }
    tagC(sec('1181023'),'C6 · „Kim jestem” przeniesione przed cenę');
    { const fq=sec('4700882'); if (fq) { fq.querySelectorAll('details').forEach(d=>{ const q=(d.querySelector('summary')||{}).innerText||''; if (/Dla kogo przeznaczone|Co dokładnie obejmuje program|Ile kosztuje udział/.test(q)) d.style.display='none'; }); tagC(fq,'C6 · FAQ bez 3 pytań, które dublowały sekcje'); } }


    { const sb=document.querySelector('.mk-sum-btn'); if (sb) sb.addEventListener('click',toCena); tagC(document.getElementById('co-dostajesz'),'C9 · + bez dopłaty za partnerkę, podsumowanie „razem”'); }

    // C7: problem klienta jego słowami, zaraz po filmie (cytaty z rozmów: persona Karola, sekcja 8)
    { const s=document.createElement('section'); s.className='mk-c mk-prob'; s.id='problem';
      const q=['Na parkiecie jak wypiję to dużo potrafię, jak nie wypiję to nie potrafię nic.','moja partnerka nie chce ze mną tańczyć, bo mówi, że nie umiem.','Nawet gdy wychodzę na chwilę na parkiet dla żony, wszyscy się na mnie patrzą i uśmiechają.','to ostatnie wesele to była tragedia, dlatego też szukałem i was znalazłem','powtarzam te same ruchy, a czuję, że mógłbym więcej.','Nie wiem czy dobrze prowadzę, czy w ogóle prowadzę, czy to ona bardziej mnie prowadzi.']; // 21.12 v2: cytaty z rozmów Karola (glos-klienta.csv: R-0032, R-0062, R-0095, H-0030, R-0484, R-0222)
      s.innerHTML='<div class="mk-in">'+HC('ZNASZ TO ','Z PARKIETU?','mk-hw-dark')+'<p class="mk-prob-l">Tak mówią nam mężczyźni w rozmowach przed szkoleniem:</p><div class="mk-prob-g">'+q.map(x=>'<blockquote>„'+x+'”</blockquote>').join('')+'</div>'+
        '<p class="mk-prob-b">To nie znaczy, że nie masz talentu. Brakuje Ci prostego systemu: jak złapać rytm, co zrobić z nogami i rękami i jak poprowadzić partnerkę. <b>Tego uczymy w 2 dni.</b></p></div>';
      root.insertBefore(s, sec('4bf64ee')); tag(s,'C7 · nowa sekcja: problem słowami klientów'); }

    // C8: na czym polega system (oferta Karola, sekcja 4) – w połączonej sekcji porównania
    { const cs=sec('0ef232f'); if (cs && !cs.querySelector('.mk-sys')) {
        const pts=[['Prosty, a efektowny','Ruchy łatwe do zrobienia, które dobrze wyglądają. Partnerka świetnie się bawi, a Ty czujesz się pewnie.'],
          ['Do każdej muzyki','Wesele, klub czy domówka: jeden system pasuje do każdej piosenki.'],
          ['Ty prowadzisz','Uczymy tylko mężczyzn, bo to Ty prowadzisz. Partnerka nie musi nic umieć.'],
          ['MMA tańca','Najlepsze ruchy z różnych stylów połączone w jeden spójny system.'],
          ['Szwedzki stół ruchów','Obroty, przejścia i wychylenia: wybierasz, co lubisz, i łączysz po swojemu.']];
        cs.insertAdjacentHTML('beforeend','<div class="mk-sys"><div class="mk-in">'+HC('NA CZYM POLEGA ','SYSTEM DANCE CONTROL','mk-hw-dark')+'<div class="mk-sys-l"><p>Taniec stworzony na imprezy, a nie na turnieje.</p><p class="mk-sys-cel">Cel jest jeden: żebyś dobrze się bawił i czuł satysfakcję.</p></div><div class="mk-sys-g">'+pts.map((x,i)=>'<div class="mk-sys-c"><em>'+(i+1)+'</em><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div></div></div>');
        tagC(cs,'C8 · + na czym polega system'); } }

    // C10: „Wesele czy impreza nie poczekają” – po opiniach, z 3 najbliższymi terminami z WooCommerce
    { const s=document.createElement('section'); s.className='mk-c mk-now'; s.id='terminy';
      const f=document.querySelector('form.variations_form'); const mo={stycznia:0,lutego:1,marca:2,kwietnia:3,maja:4,czerwca:5,lipca:6,sierpnia:7,'września':8,'października':9,listopada:10,grudnia:11};
      const now=new Date(); now.setHours(0,0,0,0); let v=[]; try{ v=JSON.parse(f.getAttribute('data-product_variations'))||[]; }catch(_){}
      const tt=v.filter(x=>x.is_in_stock).map(x=>{ const m=x.attributes.attribute_data.match(/^(\d+)-(\d+)\s+(\S+)/); if(!m) return null; const mi=mo[m[3].toLowerCase()]; if(mi===undefined) return null; let y=now.getFullYear(); let d=new Date(y,mi,+m[2]); if(d<now&&(now-d)>864e5*60) d=new Date(++y,mi,+m[2]); return {d,l:(+m[1])+'–'+(+m[2])+' '+m[3].toLowerCase(),n:x.max_qty}; }).filter(x=>x&&x.d>=now).sort((a,b)=>a.d-b.d).slice(0,3);
      const pl=n=>n===1?'miejsce':(n<5?'miejsca':'miejsc');
      s.innerHTML='<div class="mk-in">'+HC('WESELE CZY IMPREZA ','NIE POCZEKAJĄ','mk-hw-dark')+'<p class="mk-now-l">Wesele, bal czy impreza firmowa mają swoją datę i się nie przesuną. Wybierz weekend przed tym dniem, żeby wejść na parkiet już z systemem w głowie. Liczba miejsc na każdy weekend jest ograniczona.</p>'+
        '<div class="mk-now-g">'+tt.map(x=>'<a href="#cena" class="mk-now-t"><b>'+x.l+'</b><span>'+(x.n?'zostały '+x.n+' '+pl(x.n):'wolne miejsca')+'</span></a>').join('')+'</div><a href="#cena" class="mk-btn mk-now-btn">Wybierz termin i zapisz się</a></div>';
      const rv=sec('333468d'); rv.after(s); s.querySelectorAll('a[href="#cena"]').forEach(a=>a.addEventListener('click',toCena)); tag(s,'C10 · nowa sekcja: wesele nie poczeka + terminy'); }

    // C11: spójne liczby – 6500 przeszkolonych (gwarancja) i 18 lat tańca (Kim jestem); tekst ma &nbsp;, więc regex z \s|&nbsp;
    { const fx=(id,re,to)=>{ const el=root.querySelector('[data-id="'+id+'"]'); if (el) el.querySelectorAll('p').forEach(p=>{ if (re.test(p.innerHTML)) p.innerHTML=p.innerHTML.replace(re,to); }); };
      fx('229adbe',/Tańczę od(?:&nbsp;|\s)+ponad(?:&nbsp;|\s)+1\d(?:&nbsp;|\s)+lat/,'Tańczę od 18 lat');
      fx('bfffa17',/grubo(?:&nbsp;|\s)+ponad(?:&nbsp;|\s)+5(?:&nbsp;|\s)?000/,'ponad 6500 osób'); }

    // C12 (Jakub, 21.12): film „Jak wygląda szkolenie” niżej – najpierw problem i rozwiązanie, potem jak to wygląda
    { const v=sec('dfccfd4'), cs=sec('0ef232f'); if (v && cs) { cs.after(v); tagC(v,'C12 · film przeniesiony po porównaniu i systemie'); } }

    // C13: „Też miałem ten problem” – historia Damiana z webinaru Dance Control 2025 (transkrypcja z Dysku)
    { const k=sec('1181023'); const h=k&&k.querySelector('[data-id="0bc3e94"] .elementor-heading-title'); const tx=k&&k.querySelector('[data-id="229adbe"] .elementor-widget-container');
      if (h) h.innerHTML='<span class="text">TEŻ STAŁEM </span><span class="marked-container"><span class="marked">POD ŚCIANĄ<span class="arrow"></span></span></span>';
      if (tx) tx.innerHTML='<p>Od dziecka byłem samoukiem. Filmy o tańcu typu „Step Up” oglądałem po kilkadziesiąt razy i powtarzałem ruchy, aż wychodziły. Tańczyłem popping, locking i hip-hop. Jak na amatora całkiem nieźle.</p>'+
        '<p><strong>Ale na imprezach w ogóle nie tańczyłem.</strong></p>'+
        '<p>Bo co innego tańczyć solo, a co innego z dziewczyną na parkiecie. Stałem pod ścianą, a gdy ktoś wyciągał mnie do tańca, mówiłem „zaraz przyjdę” i oczywiście nie przychodziłem.</p>'+
        '<p>Na lekcje tańca w parze nie było mnie stać, więc i tego zacząłem uczyć się sam, w domu i bez partnerki.</p>'+
        '<p>Strasznie wkurzało mnie, że w większości tradycyjnych stylów partnerka musi znać kroki, inaczej nic z tego nie wychodzi.</p>'+
        '<p>Poszedłem więc w drugą stronę. Wybierałem ruchy, które wyglądają efektownie, ale są na tyle proste, że zatańczę je z każdą dziewczyną. Ćwiczyłem w domu, a każda impreza była dla mnie poligonem: sprawdzałem, co działa, a co nie.</p>'+
        '<p>Z czasem ludzie zaczęli podchodzić i pytać, co to za taniec. Że świetnie wygląda i też by tak chcieli.</p>'+
        '<p><strong>Tak powstało Dance Control.</strong></p>'+
        '<p>Od tego czasu minęło 14 lat, a my mamy za sobą ponad 6500 przeszkolonych osób.</p>'+
        '<p>Mnie dojście do tego zajęło lata. Tobie wystarczą 2 dni: poznasz cały system, a nasza indywidualna trenerka przeprowadzi Cię przez każdy ruch. Nie musisz zostać mistrzem parkietu. Wystarczy, że wyjdziesz na parkiet i będziesz wiedział, co robić, i po prostu zaczniesz się bawić.</p>'+
        '<p class="mk-sign"><em>— Damian Myśliwy, twórca systemu Dance Control</em></p>';
      // C14: grafika przemiany – kiedyś (slajd 5 webinaru) → dziś (slajd 7 webinaru)
      const PO2=(new URLSearchParams(location.search)).get('po')!=='1'; /* 21.12: domyślnie wariant 3 (Jakub); ?po=1 = zdjęcie z klubu */ // wariant: „dziś” = selfie Damiana na sali podczas szkolenia
      const BA2=(new URLSearchParams(location.search)).get('ba')==='2'; // wariant: „kiedyś” = zdjęcie z Club Mirage
      { const iw=k.querySelector('[data-id="74edde6"] .elementor-widget-container'); if (iw) iw.innerHTML='<div class="mk-ba"><figure class="mk-ba-i mk-ba-b'+(BA2?' mk-ba-mirage':'')+'"><img src="https://jakublubczynski.github.io/makieta-grupowe/c/kadry/'+(BA2?'damian_mirage.jpg':'damian_kiedys.jpg')+'" alt="Damian Myśliwy kiedyś"><figcaption>DAWNIEJ</figcaption></figure><span class="mk-ba-arrow" aria-hidden="true">→</span><figure class="mk-ba-i mk-ba-a'+(PO2?' mk-ba-sala':'')+'"><img src="https://jakublubczynski.github.io/makieta-grupowe/c/kadry/'+(PO2?'damian_sala.jpg':'damian_dzis.jpg')+'" alt="Damian Myśliwy dziś"><figcaption>DZIŚ</figcaption></figure></div>'; }
      // C15 (21.12): układ – nagłówek, pod nim grafika kiedyś → dziś, pod nią tekst (na komputerze w 2 kolumnach)
      // C16 (21.12): 4 układy do porównania – ?st=1 (domyślny) … ?st=4
      { const ST=(new URLSearchParams(location.search)).get('st')||'4'; /* 21.12: Jakub wybrał układ 4 */ const hw=k.querySelector('[data-id="0bc3e94"]'), imw=k.querySelector('[data-id="74edde6"]'), tw=k.querySelector('[data-id="229adbe"] .elementor-widget-container');
        const I='https://jakublubczynski.github.io/makieta-grupowe/c/kadry/'; const P=tw?[...tw.querySelectorAll('p')].map(x=>x.innerHTML):[];
        const fig=(src,cap,cls)=>'<figure class="mk-ba-i '+(cls||'')+'"><img src="'+I+src+'" alt="Damian Myśliwy – '+cap.toLowerCase()+'"><figcaption>'+cap+'</figcaption></figure>';
        const sign='<p class="mk-sign"><em>— Damian Myśliwy, twórca systemu Dance Control</em></p>';
        k.classList.add('mk-st'+ST);
        if (ST==='1' && hw && imw) { hw.after(imw); hide(k.querySelector('[data-id="b8ae7ef"]')); k.classList.add('mk-story'); }
        if (ST==='2' && hw && imw && tw) { // oś czasu z góry na dół, zdjęcia na przemian lewo/prawo
          hide(k.querySelector('[data-id="b8ae7ef"]')); k.classList.add('mk-story');
          tw.innerHTML='<div class="mk-tl">'+
            '<div class="mk-tl-row">'+fig('damian_kiedys.jpg','DAWNIEJ','mk-ba-b')+'<div class="mk-tl-t"><span class="mk-tl-l">1 · Pod ścianą</span><p>'+P[0]+'</p><p>'+P[1]+'</p><p>'+P[2]+'</p></div></div>'+
            '<div class="mk-tl-row mk-tl-rev">'+fig('damian_mirage.jpg','PRZEŁOM','mk-ba-mirage')+'<div class="mk-tl-t"><span class="mk-tl-l">2 · Własny system</span><p>'+P[3]+'</p><p>'+P[4]+'</p><p>'+P[5]+'</p></div></div>'+
            '<div class="mk-tl-row">'+fig('damian_sala.jpg','DZIŚ','mk-ba-sala')+'<div class="mk-tl-t"><span class="mk-tl-l">3 · Dance Control</span><p>'+P[6]+'</p><p>'+P[7]+'</p><p>'+P[8]+'</p><p class="mk-tl-q">'+P[9]+'</p>'+sign+'</div></div></div>';
          imw.remove(); }
        if (ST==='3' && imw && tw) { // suwak przed/po + cytat + liczby po lewej, tekst po prawej
          const iw=imw.querySelector('.elementor-widget-container');
          iw.innerHTML='<div class="mk-sl"><img class="mk-sl-a" src="'+I+'damian_sala.jpg" alt="Damian dziś"><div class="mk-sl-bw"><img class="mk-sl-b" src="'+I+'damian_kiedys.jpg" alt="Damian kiedyś"></div><span class="mk-sl-h"><i>‹ ›</i></span><span class="mk-sl-c mk-sl-cb">DAWNIEJ</span><span class="mk-sl-c mk-sl-ca">DZIŚ</span><input type="range" min="0" max="100" value="50" aria-label="Przesuń: kiedyś / dziś"></div>'+
            '<p class="mk-sl-tip">Przesuń suwak, żeby zobaczyć przemianę</p><blockquote class="mk-pq">„Mnie dojście do tego zajęło lata. Tobie wystarczą 2 dni.”</blockquote><div class="mk-stats"><span><b>14</b> lat Dance Control</span><span><b>6500+</b> przeszkolonych</span></div>';
          const sl=iw.querySelector('.mk-sl'), r=sl.querySelector('input'), bw=sl.querySelector('.mk-sl-bw'), h=sl.querySelector('.mk-sl-h');
          const set=v=>{ bw.style.width=v+'%'; h.style.left=v+'%'; }; r.addEventListener('input',()=>set(r.value)); set(50);
          const bi=sl.querySelector('.mk-sl-b'); const fit=()=>{ bi.style.width=sl.clientWidth+'px'; }; fit(); addEventListener('resize',fit); new ResizeObserver(fit).observe(sl); }
        if (ST==='4' && imw) { // pionowo: kiedyś na górze → dziś na dole, obok tekst
          const iw=imw.querySelector('.elementor-widget-container');
          iw.innerHTML='<div class="mk-vb">'+fig('damian_kiedys.jpg','DAWNIEJ','mk-ba-b')+'<span class="mk-vb-arrow" aria-hidden="true">↓</span>'+fig('damian_sala.jpg','DZIŚ','mk-ba-sala')+'</div>'; }
      }
      tag(k,'C13 · „Też stałem pod ścianą” – historia Damiana – podróż bohatera, krótka'); { const x=k.querySelector(':scope > .mk-tag'); if (x) x.style.top='60px'; } }

    // C17 (21.12): historia Damiana zaraz po problemie (model: problem → historia → rozwiązanie)
    { const pr=document.getElementById('problem'), st=sec('1181023'); if (pr && st) { pr.after(st); tagC(st,'C17 · historia przeniesiona zaraz po problemie'); } }

    // C18 (21.12): cała strona w kolejności ustalonej z Jakubem (lista 1–17)
    { const strip=root.querySelector(':scope > .mk-strip'); const seq=[document.getElementById('problem'), sec('1181023'), sec('0ef232f'), sec('dfccfd4'), sec('333468d'), sec('4bf64ee'), sec('72df6610'), document.getElementById('co-dostajesz'), sec('3be6b76'), sec('26e0f960'), document.getElementById('terminy'), sec('4700882')];
      let ref=strip; if (ref) seq.forEach(el=>{ if (el) { ref.after(el); ref=el; } }); }

    // C19 (21.12): najpierw „Na czym polega system”, potem „Czy jest inna droga” + porównanie
    { const cs=sec('0ef232f'); const sys=cs&&cs.querySelector(':scope > .mk-sys'), mg=cs&&cs.querySelector(':scope > .mk-merged'); if (sys && mg) { mg.before(sys); cs.classList.add('mk-sys-first'); } }

    // C20 (21.12): „Na czym polega system” jako osobna sekcja → film → „Czy jest inna droga” + porównanie
    { const cs=sec('0ef232f'), sys=cs&&cs.querySelector(':scope > .mk-sys'), vid=sec('dfccfd4'), st=sec('1181023');
      if (cs && sys && vid && st) { const w=document.createElement('section'); w.className='mk-sys-sec'; w.id='system'; w.appendChild(sys); st.after(w); w.after(vid); vid.after(cs); cs.classList.remove('mk-sys-first'); tag(w,'C20 · system jako osobna sekcja, potem film, potem porównanie'); } }

    // C21 (21.12): 4 warianty sekcji „Jak wygląda szkolenie” – ?jv=1…4 (bez parametru zostaje obecny)
    { const JV=(new URLSearchParams(location.search)).get('jv')||'4'; /* 21.12: Jakub wybrał wariant 4 */ const vs=sec('dfccfd4');
      if (JV && vs) {
        [...vs.children].forEach(c=>{ if(!c.classList.contains('mk-tag')) c.style.display='none'; });
        const TH='https://i.ytimg.com/vi/XLOfMUPUQSQ/maxresdefault.jpg';
        const vid=(extra)=>'<button class="mk-v2-vid" type="button" aria-label="Odtwórz film: jak wygląda szkolenie"><span class="mk-v2-th" style="background-image:url('+TH+')"></span>'+(extra||'')+'<span class="mk-v2-play"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#F5C70F"/><path d="M26 20.8v22.4c0 1.3 1.5 2.1 2.6 1.3l15-11.2c.9-.6.9-1.9 0-2.6l-15-11.2c-1.1-.8-2.6 0-2.6 1.3z" fill="#000F2B"/></svg><em>6 min</em></span></button>';
        const stats='<div class="mk-v2-stats"><span><b>★ 4,8</b> w Google · 124 opinie</span><span><b>6500+</b> przeszkolonych</span><span><b>2 dni · 10 h</b> na sali z trenerką</span></div>';
        const cta='<a href="#cena" class="mk-btn mk-v2-btn">Wybierz termin i zapisz się</a><p class="mk-v2-info">📅 Najbliższy termin: <b>9–10 stycznia 2027</b> · <span class="mk-hot">zostały 3 miejsca</span></p>';
        const sub='Zobacz cały weekend od środka: zajęcia, postępy i opinie kursantów po 2 dniach.';
        const list='<ul class="mk-v2-list"><li>jak wygląda pierwszy dzień: od zera do tańca w parze</li><li>jak trenerki pracują z każdym kursantem</li><li>co mówią kursanci po 2 dniach</li></ul>';
        let html='';
        if (JV==='1') html='<div class="mk-in mk-v2 mk-v2-1">'+HC('JAK WYGLĄDA ','SZKOLENIE')+'<p class="mk-v2-sub">'+sub+'</p>'+vid()+stats+'<div class="mk-v2-c">'+cta+'</div></div>';
        if (JV==='2') html='<div class="mk-in mk-v2 mk-v2-2"><div class="mk-v2-l">'+vid()+'</div><div class="mk-v2-r">'+HC('JAK WYGLĄDA ','SZKOLENIE')+'<p class="mk-v2-k">W 6 minut zobaczysz:</p>'+list+stats+cta+'</div></div>';
        if (JV==='3') html='<div class="mk-v2 mk-v2-3">'+vid('<span class="mk-v2-ov"></span><span class="mk-v2-t">'+HC('JAK WYGLĄDA ','SZKOLENIE','mk-hw-dark')+'<span class="mk-v2-ts">'+sub+'</span></span>')+'<div class="mk-v2-band"><div class="mk-in">'+stats+cta+'</div></div></div>';
        if (JV==='4') html='<div class="mk-in mk-v2 mk-v2-4"><p class="mk-eyebrow">System w praktyce</p>'+HC('CHCESZ ZOBACZYĆ, ','JAK TO WYGLĄDA?')+'<p class="mk-v2-sub">Tak wygląda szkolenie grupowe Dance Control: od pierwszych kroków do tańca w parze w 2 dni.</p>'+vid()+'<div class="mk-v2-steps"><div><b>Rytm</b><span>złapiesz go w każdej piosence</span></div><div><b>Prowadzenie</b><span>poprowadzisz każdą partnerkę</span></div><div><b>Swoboda</b><span>wyjdziesz na parkiet bez spięcia</span></div></div><div class="mk-v2-c">'+cta+'</div></div>';
        vs.insertAdjacentHTML('beforeend','<div class="mk-v2w mk-v2w-'+JV+'">'+html+'</div>'); vs.classList.add('mk-v2sec','mk-v2sec-'+JV);
        vs.querySelectorAll('.mk-v2w a[href="#cena"]').forEach(a=>a.addEventListener('click',toCena));
        const b=vs.querySelector('.mk-v2-vid'); b.addEventListener('click',()=>{ if (b.querySelector('iframe')) return; const orig=b.innerHTML;
          b.innerHTML='<iframe src="https://www.youtube.com/embed/XLOfMUPUQSQ?autoplay=1&rel=0&modestbranding=1&playsinline=1&end=360&enablejsapi=1&origin='+encodeURIComponent(location.origin)+'" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>'; b.classList.add('mk-playing');
          const fr=b.querySelector('iframe'); const hello=()=>{ try{ fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:'mk-v2',channel:'widget'}),'*'); }catch(_){} };
          fr.addEventListener('load',()=>{ hello(); let n=0; const t=setInterval(()=>{ hello(); if(++n>10) clearInterval(t); },500); });
          const onMsg=ev=>{ try{ if(!/youtube\.com$/.test(new URL(ev.origin).hostname) || ev.source!==fr.contentWindow) return; }catch(_){ return; } let d; try{ d=JSON.parse(ev.data); }catch(_){ return; }
            const st2 = d.event==='onStateChange' ? d.info : (d.event==='infoDelivery' && d.info && d.info.playerState!==undefined ? d.info.playerState : null);
            if (st2===0) { removeEventListener('message',onMsg); b.innerHTML=orig; b.classList.remove('mk-playing'); } };
          addEventListener('message',onMsg); });
        tag(vs,'C21 · wariant sekcji filmu '+JV); }
    }

    // C22 (21.12): logo na żółtej karcie porównania – para „wycięta” (kolor tła zamiast białego)
    { const im=document.querySelector('[data-id="e3531b4"] img'); if (im) { im.removeAttribute('srcset'); im.src='https://jakublubczynski.github.io/makieta-grupowe/c/loga/dc-logo-na-zoltym.svg'; } }

    // C23 (21.12): zdanie gwarancji w porównaniu (Jakub)
    { const cs=sec('0ef232f'); if (cs) cs.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,div').forEach(e=>{ if (e.children.length===0 && /Otrzymujesz gwarancję satysfakcji lub zwrot pieniędzy/.test(e.textContent)) e.textContent='Zadowolenie albo zwrot pieniędzy. Ryzyko jest po naszej stronie.'; }); }

    // C24 (21.12): siatka opinii z Google zamiast karuzeli (cytaty dosłownie z profilu Google, odczyt 21.12.2026)
    { const rv=sec('333468d'); const car=rv&&rv.querySelector(':scope > .elementor-container'); const pp=rv&&rv.querySelector('.mk-pp');
      if (rv && car && pp) { car.style.display='none';
        const K2='https://jakublubczynski.github.io/makieta-grupowe/c/kadry/';
        const G=[{n:'Oliwia Radke Adamska',f:K2+'fb_oliwia.jpg',src:'fb',t:'Niesamowitego przeżycie, mój narzeczony po dwudniowym szkoleniu na parkiecie jest nie do poznania. Niesamowita atmosfera, cudowni ludzie Polecam każdemu z całego serducha. Narzeczony już zapisany na następny kurs'},
          {n:'Piotr Horzycki',f:U+'2024/01/Piotr-Horzycki.jpg',t:'Jestem bardzo zadowolony ze szkolenia. Super prowadzenie, świetne trenerki. Fajna, luźna atmosfera, a jednocześnie jest wycisk! Dobrze, że prowadzący mówi też o psychice i o podejściu do tańca. Widzę u siebie duży postęp po dwóch dniach.'},
          {n:'Krzysztof Woyna-Orlewicz',f:U+'2024/01/Krzysztof-Woyna-Orlewicz-.jpg',t:'Bardzo profesjonalnie, Damian Myśliwy ma świetny kontakt, pomimo zajęć grupowych znajdzie czas, żeby każdego potraktować indywidualnie (…) Jeżeli naprawdę chcesz się nauczyć, to się nauczysz.'},
          {n:'Daniel Krawetkowski',f:K2+'fb_daniel.jpg',src:'fb',t:'Świetna atmosfera, mega pozytywni ludzie znajacy się na rzeczy, to co zrobił w dwa dni jest niesamowite, gorąco polecam każdemu.'},
          {n:'Piotr Pawłuszewicz',f:U+'2025/08/Piotr-Pawluszewicz.jpg',t:'Bardzo dobre podejście do kursantów, uczysz się z uśmiechem na twarzy mimo dużego zmęczenia. (…) Mega inwestycja w siebie !'},
          {n:'Krzysztof Mieszczak',f:U+'2025/08/Krzysztof-Mieszczak.jpg',t:'Z całego serca polecam Dance Control, ponieważ sprawili, że była to jedna z najwspanialszych przygód mojego życia. Instruktorzy wspaniali (10+),trenerki bardzo pomocne.'},
          {n:'Dariusz Charkiewicz',f:K2+'fb_dariusz.jpg',src:'fb',t:'Przed wyjazdem miałem spore obawy – myślałem: »pewnie to kolejna reklama i chwyt marketingowy«. Ale to, co działo się na warsztatach Dance Control, przerosło moje oczekiwania! Tak, to według mnie było MMA nauki tańca! (…) Ćwiczysz w grupie, ale ani przez chwilę nie jesteś pozostawiony sam sobie.'}];
        const gsvg='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.9l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-5 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
        const fsvg='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#fff"/><path fill="#0866FF" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>';
        const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
        pp.insertAdjacentHTML('afterend','<div class="mk-gr mk-gr2"><div class="mk-in"><div class="mk-gr-g">'+G.map(g=>'<figure class="mk-gr-c"><div class="mk-gr-h"><img class="mk-gr-ph" src="'+g.f+'" alt="'+esc(g.n)+'"><span><b>'+esc(g.n)+'</b>'+(g.note?'<small>'+g.note+'</small>':'')+'<span class="mk-gr-st">★★★★★</span></span>'+fsvg+'</div><blockquote>„'+esc(g.t)+'”</blockquote></figure>').join('')+'</div>'+
          '<div class="mk-gr-top">'+'<span class="mk-gr-badge">'+gsvg+'<b>4,8</b><span class="mk-gr-st">★★★★★</span><span>124 opinie w Google</span></span><span class="mk-gr-badge mk-gr-fb">'+fsvg+'<b>98%</b><span>poleca na Facebooku · 126 opinii</span></span></div>'+
          '<div class="mk-gr-more"><a href="https://www.google.com/maps/place/?q=place_id:ChIJuR5Vp-jNHkcRwdPRkrlOAbg" target="_blank" rel="noopener" class="mk-gr-btn">Zobacz wszystkie opinie w Google</a></div></div></div>');
        tagC(rv,'C24 · siatka opinii ze zdjęciami zamiast karuzeli'); } }

    // C2: zamknięcie strony z przyciskiem i P.S.
    { const s=document.createElement('section'); s.className='mk-c mk-close'; s.id='zapis';
      s.innerHTML='<div class="mk-in">'+HC('ZAPISZ SIĘ NA ','NAJBLIŻSZY WEEKEND','mk-hw-dark')+
        '<p class="mk-close-sub">Naucz się tańczyć z kobietą w 2 dni — na weselu, imprezie i w klubie. Od zera, z własną trenerką.</p>'+
        '<p class="mk-close-info">📅 Najbliższy termin: <b>9–10 stycznia 2027</b> · <span class="mk-hot">zostały 3 miejsca</span><br>💳 2&nbsp;500&nbsp;zł lub 10 rat po 250&nbsp;zł (0%)</p>'+
        '<a href="#cena" class="mk-btn mk-close-btn">Wybierz termin i zapisz się</a>'+
        '<p class="mk-close-g">🛡️ '+GW+'</p>'+
        '<p class="mk-close-ask">Masz pytanie? Zadzwoń: <a href="tel:+48796123999">+48 796 123 999</a> albo napisz: <a href="mailto:info@dancecontrol.pl">info@dancecontrol.pl</a></p>'+
        '<p class="mk-ps"><b>P.S.</b> Jeśli zastanawiasz się, czy 2 dni wystarczą: ponad 6500 osób już to sprawdziło, a Ty niczym nie ryzykujesz. Jeśli po szkoleniu uznasz, że to nie było dla Ciebie, oddamy Ci całą kwotę.</p></div>';
      root.appendChild(s); s.querySelector('.mk-close-btn').addEventListener('click',toCena); tag(s,'C2 · nowe zamknięcie strony z P.S.'); }

    const bar = document.createElement('div'); bar.className = 'mk-bar';
    bar.textContent = 'MAKIETA C: wersja B + zmiany według wzorca strony sprzedażowej (21.12.2026). Żółte etykiety = numer poprawki. Na stronie nic nie zmieniono.';
    document.body.prepend(bar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
