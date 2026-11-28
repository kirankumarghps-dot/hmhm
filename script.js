var io=new IntersectionObserver(function(e){e.forEach(function(i){if(i.isIntersecting){i.target.classList.add('in');io.unobserve(i.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var m=document.getElementById('menu'),u=document.getElementById('nav');
if(m)m.addEventListener('click',function(){u.classList.toggle('open')});
var mq=document.getElementById('mq');
if(mq){var t=['Right Talent. Real Growth.','Hiring Talent That Drives Revenue.','Where Talent Meets Business Growth.','Building Teams. Driving Revenue.','Your Growth, Our Recruitment Expertise.'],h='';
for(var k=0;k<2;k++)t.forEach(function(x){h+='<span>'+x+'</span><b>◆</b>'});mq.innerHTML=h;}


/* Premium visual interactions — no changes to existing page behaviour. */
(function(){
  var reduce=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header=document.querySelector('header');
  function updateHeader(){
    if(header) header.classList.toggle('ghp-scrolled',window.scrollY>12);
  }
  updateHeader();
  window.addEventListener('scroll',updateHeader,{passive:true});

  /* Gentle hero decoration movement on pointer devices only. */
  if(!reduce && window.matchMedia && window.matchMedia('(pointer:fine)').matches){
    var hero=document.querySelector('.hero');
    var rings=hero && hero.querySelector('.rings');
    if(hero && rings){
      var frame=0,lastX=0,lastY=0;
      hero.addEventListener('pointermove',function(event){
        var rect=hero.getBoundingClientRect();
        lastX=((event.clientX-rect.left)/rect.width-.5)*10;
        lastY=((event.clientY-rect.top)/rect.height-.5)*10;
        if(!frame){
          frame=requestAnimationFrame(function(){
            rings.style.marginRight=lastX+'px';
            rings.style.marginBottom=lastY+'px';
            frame=0;
          });
        }
      },{passive:true});
      hero.addEventListener('pointerleave',function(){
        rings.style.marginRight='';
        rings.style.marginBottom='';
      },{passive:true});
    }
  }
})();
