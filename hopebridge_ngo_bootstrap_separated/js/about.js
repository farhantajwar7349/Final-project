
(function(){
  document.documentElement.classList.remove('no-js');
  // Cookie helpers
  function setCookie(name, value, days){
    var d = new Date();
    d.setTime(d.getTime() + (days*24*60*60*1000));
    var expires = "expires="+ d.toUTCString();
    document.cookie = name + "=" + encodeURIComponent(value) + ";" + expires + ";path=/;SameSite=Lax";
  }
  function getCookie(name){
    var n = name + "=";
    var ca = document.cookie.split(';');
    for(var i=0;i<ca.length;i++){
      var c = ca[i].trim();
      if(c.indexOf(n)==0) return decodeURIComponent(c.substring(n.length,c.length));
    }
    return "";
  }
  // Cookie banner
  var banner = document.getElementById('cookieBanner');
  var consent = getCookie('hb_cookie_consent');
  if(!consent){ banner.style.display = 'block'; }
  var acceptBtn = document.getElementById('cookieAccept');
  var declineBtn = document.getElementById('cookieDecline');
  if(acceptBtn){ acceptBtn.addEventListener('click', function(){ setCookie('hb_cookie_consent','accepted',365); banner.style.display='none'; }); }
  if(declineBtn){ declineBtn.addEventListener('click', function(){ setCookie('hb_cookie_consent','declined',365); banner.style.display='none'; }); }

  // Theme toggle (remember via cookie)
  var themeBtn = document.getElementById('themeToggle');
  function applyTheme(){
    var t = getCookie('hb_theme') || 'light';
    document.documentElement.setAttribute('data-theme', t);
    if(themeBtn){ themeBtn.setAttribute('aria-pressed', t==='dark'); }
  }
  applyTheme();
  if(themeBtn){
    themeBtn.addEventListener('click', function(){
      var cur = getCookie('hb_theme') || 'light';
      var next = cur === 'light' ? 'dark' : 'light';
      setCookie('hb_theme', next, 365);
      applyTheme();
    });
  }

  // Simple counters
  document.querySelectorAll('.kpi[data-count]').forEach(function(el){
    var end = parseFloat(el.getAttribute('data-count'));
    var isInt = Number.isInteger(end);
    var dur = 1200, start = null;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts-start)/dur,1);
      var val = end * p;
      el.textContent = isInt ? Math.round(val).toLocaleString() : (val).toFixed(1);
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // Newsletter (store email in cookie if consent)
  var nl = document.getElementById('newsletterForm');
  if(nl){
    nl.addEventListener('submit', function(e){
      e.preventDefault();
      var email = document.getElementById('nl_email').value.trim();
      var msg = document.getElementById('nl_msg');
      if(!email){ msg.textContent = 'Please enter a valid email.'; return; }
      if(getCookie('hb_cookie_consent')==='accepted'){
        setCookie('hb_newsletter', email, 30);
      }
      msg.textContent = 'Thanks! You are on the list.';
      nl.reset();
    });
  }

  // Donate calculator
  var calcBtn = document.getElementById('calcBtn');
  if(calcBtn){
    calcBtn.addEventListener('click', function(){
      var amount = parseFloat(document.getElementById('amount').value || 0);
      var focus = document.getElementById('focus').value;
      var factor = focus==='education'? 0.8 : focus==='health' ? 0.6 : 0.4;
      var people = Math.max(1, Math.floor(amount * factor));
      document.getElementById('calcOut').textContent = 'Estimated people reached: ' + people.toLocaleString();
    });
  }

  // Generic form validator
  function validate(form, statusSel){
    var ok = form.checkValidity();
    form.classList.add('was-validated');
    var status = form.querySelector(statusSel);
    if(!ok){ if(status) status.textContent = 'Please fill in all required fields.'; return false; }
    if(status) status.textContent = 'Submitted! We will get back to you.';
    form.reset();
    form.classList.remove('was-validated');
    return false;
  }
  ['donateForm','contactForm','volForm'].forEach(function(id){
    var f = document.getElementById(id);
    if(f){ f.addEventListener('submit', function(e){ e.preventDefault(); validate(f, f===document.getElementById('donateForm')?'#d_status': f===document.getElementById('contactForm')?'#c_status':'#v_status'); }); }
  });
})();