(function(){var d=document;
var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}})},{threshold:.12});
d.querySelectorAll('.rv').forEach(function(e){o.observe(e)});
var s=d.querySelector('.scene');
if(s&&matchMedia('(hover:hover)').matches){s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect();s.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');s.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-6+'deg')});s.addEventListener('pointerleave',function(){s.style.setProperty('--ry','0deg');s.style.setProperty('--rx','0deg')})}
})();