
document.addEventListener('DOMContentLoaded', function(){
  var pill = document.getElementById('servicesPill');
  if(pill) pill.addEventListener('click', function(){ document.getElementById('services').scrollIntoView({behavior:'smooth'}); });

  var wrap = document.getElementById('testimonialWrap');
  if(wrap){
    var testimonials = wrap.querySelectorAll('.testimonial');
    var i = 0;
    function show(idx){ testimonials.forEach(function(t){ t.classList.remove('active'); }); testimonials[idx].classList.add('active'); }
    show(0);
    var next = document.getElementById('next'), prev = document.getElementById('prev');
    if(next) next.addEventListener('click', function(){ i = (i+1)%testimonials.length; show(i); });
    if(prev) prev.addEventListener('click', function(){ i = (i-1+testimonials.length)%testimonials.length; show(i); });
  }

  var copyBtn = document.getElementById('copyMpesa');
  if(copyBtn){
    copyBtn.addEventListener('click', function(){
      var num = copyBtn.getAttribute('data-number');
      navigator.clipboard.writeText(num).then(function(){ copyBtn.innerText='Copied'; setTimeout(()=>copyBtn.innerText='Copy Number',2000); });
    });
  }

  // reveal cards
  var cards = document.querySelectorAll('.card');
  var obs = new IntersectionObserver(function(entries){ entries.forEach(function(entry){ if(entry.isIntersecting){ entry.target.style.opacity=1; entry.target.style.transform='translateY(0)'; obs.unobserve(entry.target); } }); }, {threshold:0.12});
  cards.forEach(function(c){ c.style.opacity=0; c.style.transform='translateY(18px)'; obs.observe(c); });
});


// Scroll reveal animation
function reveal() {
  let reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let elementTop = reveals[i].getBoundingClientRect().top;
    let elementVisible = 100;
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}
window.addEventListener("scroll", reveal);


// Buy Now popup with MPesa copy
document.addEventListener('click', function(e){
  var t = e.target;
  if(t.classList && t.classList.contains('buy-now')){
    e.preventDefault();
    var number = t.getAttribute('data-number') || '0724460933';
    var amount = t.getAttribute('data-amount') || '3000';
    // create modal
    var modal = document.createElement('div');
    modal.id = 'mpesaModal';
    modal.style.position='fixed';
    modal.style.left=0; modal.style.top=0; modal.style.right=0; modal.style.bottom=0;
    modal.style.background='rgba(0,0,0,0.6)'; modal.style.display='flex'; modal.style.alignItems='center'; modal.style.justifyContent='center'; modal.style.zIndex=9999;
    modal.innerHTML = '<div style="background:#0f1226;padding:22px;border-radius:12px;color:#fff;max-width:520px;width:94%"><h3>Pay via M-Pesa</h3><p>Send <strong>KSh '+amount+'</strong> to <strong id="mpesaNumber">'+number+'</strong> (Wesley). After payment, send the transaction code via WhatsApp for verification.</p><p style="margin-top:12px"><button id="copyNumber" style="margin-right:8px;padding:10px 14px;border-radius:8px;border:none;background:#0047ff;color:#fff">Copy Number</button><a id="waPay" href="https://wa.me/254'+number.replace('+','').replace(' ','')+'" target="_blank" style="margin-left:8px;padding:10px 14px;border-radius:8px;background:#25D366;color:#fff;text-decoration:none">Open WhatsApp</a><button id="closeModal" style="margin-left:12px;padding:10px 14px;border-radius:8px;border:1px solid #ccc;background:transparent;color:#fff">Close</button></p></div>';
    document.body.appendChild(modal);
    document.getElementById('copyNumber').addEventListener('click', function(){
      var txt = document.getElementById('mpesaNumber').innerText;
      navigator.clipboard.writeText(txt).then(function(){ alert('M-Pesa number copied: '+txt); });
    });
    document.getElementById('closeModal').addEventListener('click', function(){ document.getElementById('mpesaModal').remove(); });
  }
});
// simple nav toggle for mobile
var navToggle = document.getElementById('navToggle');
if(navToggle){
  navToggle.addEventListener('click', function(){ document.body.classList.toggle('nav-open'); });
}
