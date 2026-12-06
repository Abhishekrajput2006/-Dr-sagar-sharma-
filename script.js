(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';

  /* header shadow */
  var header=$('#header');
  if(header){var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>10)};window.addEventListener('scroll',onScroll,{passive:true});onScroll()}

  /* active links by page */
  $$('.nav .nl:not(.nl-book)').forEach(function(a){
    var f=(a.getAttribute('href')||'').split('#')[0].replace('.html','');
    a.classList.toggle('active',f===page);
  });
  function setBn(){
    $$('.bn').forEach(function(b){var p=(b.dataset.pages||'').split(' ');b.classList.toggle('active',p.indexOf(page)>-1)});
  }
  setBn();
  $$('.bn').forEach(function(b){b.addEventListener('click',function(){
    $$('.bn').forEach(function(x){x.classList.remove('active')});
    b.classList.add('active');
    var href=b.getAttribute('href')||'';
    if(href.indexOf('tel:')===0||b.target==='_blank'){setTimeout(setBn,1600)}
  })});

  /* hero slider */
  var hero=$('.hero');
  if(hero){
    var slides=$$('.slide'),thumbs=$$('.thumb'),dots=$$('.dots button'),cur=0,timer;
    var go=function(n){
      cur=(n+slides.length)%slides.length;
      slides.forEach(function(s,i){s.classList.toggle('active',i===cur)});
      thumbs.forEach(function(t,i){t.classList.toggle('on',i===cur);t.setAttribute('aria-pressed',i===cur)});
      dots.forEach(function(d,i){d.classList.toggle('on',i===cur)});
    };
    var stop=function(){clearInterval(timer)};
    var play=function(){stop();timer=setInterval(function(){go(cur+1)},6500)};
    $$('[data-go]').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.go);play()})});
    hero.addEventListener('mouseenter',stop);hero.addEventListener('mouseleave',play);
    var sx=0;
    hero.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    hero.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){go(cur+(dx<0?1:-1));play()}});
    go(0);play();
  }

  /* scroll reveal */
  var rv=$$('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});
    rv.forEach(function(el){io.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});

  /* FAQ accordion */
  $$('.acc-q').forEach(function(q){q.addEventListener('click',function(){
    var item=q.parentElement,open=item.classList.contains('open');
    $$('.acc-item').forEach(function(i){i.classList.remove('open');$('.acc-q',i).setAttribute('aria-expanded','false')});
    if(!open){item.classList.add('open');q.setAttribute('aria-expanded','true')}
  })});

  /* lightbox */
  var lb=$('#lightbox');
  if(lb){
    var lbImg=$('img',lb);
    var closeLb=function(){lb.hidden=true;document.body.style.overflow=''};
    $$('.g').forEach(function(g){g.addEventListener('click',function(){lbImg.src=g.dataset.full;lb.hidden=false;document.body.style.overflow='hidden'})});
    lb.addEventListener('click',function(e){if(e.target!==lbImg)closeLb()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});
  }

  /* appointment form -> WhatsApp */
  var form=$('#apptForm'),err=$('#formErr');
  if(form){form.addEventListener('submit',function(e){
    e.preventDefault();
    var f=form.elements,name=f.name.value.trim(),phone=f.phone.value.trim();
    if(!name||phone.replace(/\D/g,'').length<8){err.hidden=false;(name?f.phone:f.name).focus();return}
    err.hidden=true;
    var t='Hello Dr Sagar Sharma, I would like to book an appointment.\n\n'+'Name: '+name+'\nPhone: '+phone+
      (f.email.value.trim()?'\nEmail: '+f.email.value.trim():'')+(f.msg.value.trim()?'\nMessage: '+f.msg.value.trim():'');
    window.open('https://wa.me/918882416628?text='+encodeURIComponent(t),'_blank','noopener');
  })}

  var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
})();
