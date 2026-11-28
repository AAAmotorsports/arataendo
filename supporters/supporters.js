// Supporter area — UI PROTOTYPE ONLY.
// Real authentication must be implemented server-side. See docs/AUTH-ARCHITECTURE.md.
// This script only toggles the login/reports view based on a local flag,
// so it does NOT protect HTML, images, or PDFs in the current preview.

(function(){
  var FLAG = 'arata_supporter_prototype_ok';
  var PASS = 'preview'; // dummy password for the prototype — never ship this

  function isSignedIn(){
    try { return sessionStorage.getItem(FLAG) === '1' || localStorage.getItem(FLAG) === '1'; }
    catch(e){ return false; }
  }

  function setSignedIn(remember){
    try {
      if(remember) localStorage.setItem(FLAG, '1');
      sessionStorage.setItem(FLAG, '1');
    } catch(e){}
  }

  function signOut(){
    try { sessionStorage.removeItem(FLAG); localStorage.removeItem(FLAG); } catch(e){}
    // after sign-out, send back to the login landing
    if(!/\/supporters\/?$|\/supporters\/index\.html$/.test(location.pathname)){
      location.href = './';
    } else {
      renderView();
    }
  }

  function applyLang(lang){
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('arata_lang', lang); } catch(e){}
    document.querySelectorAll('[data-ja][data-en]').forEach(function(el){
      var t = el.getAttribute('data-' + lang);
      if(t !== null) el.textContent = t;
    });
    document.querySelectorAll('.s-lang button[data-set-lang]').forEach(function(b){
      b.classList.toggle('active', b.getAttribute('data-set-lang') === lang);
    });
  }

  function renderView(){
    var login = document.getElementById('loginView');
    var reports = document.getElementById('reportsView');
    var protected_ = document.querySelector('[data-supporter-protected]');
    var logoutBtn = document.getElementById('logoutBtn');
    var signed = isSignedIn();

    if(login) login.hidden = signed;
    if(reports) reports.hidden = !signed;
    if(protected_) protected_.hidden = !signed;
    if(logoutBtn) logoutBtn.hidden = !signed;

    // For a protected article page: if not signed in, bounce to login
    if(protected_ && !signed){
      // show inline login redirect prompt
      var target = location.pathname.split('/').pop() || '';
      location.href = './?next=' + encodeURIComponent(target);
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    var saved = 'ja';
    try { saved = localStorage.getItem('arata_lang') || 'ja'; } catch(e){}
    applyLang(saved);

    document.querySelectorAll('.s-lang button[data-set-lang]').forEach(function(b){
      b.addEventListener('click', function(){ applyLang(b.getAttribute('data-set-lang')); });
    });

    var logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn){ logoutBtn.addEventListener('click', signOut); }

    var form = document.getElementById('loginForm');
    if(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var pw = document.getElementById('pw').value;
        var remember = document.getElementById('remember').checked;
        var err = document.getElementById('loginErr');
        if(pw === PASS){
          setSignedIn(remember);
          err.textContent = '';
          // If arrived with ?next=foo.html, send there
          var m = location.search.match(/[?&]next=([^&]+)/);
          if(m){
            try { var next = decodeURIComponent(m[1]); if(/^[a-z0-9_-]+\.html$/i.test(next)){ location.href = next; return; } } catch(e){}
          }
          renderView();
        } else {
          err.textContent = document.documentElement.getAttribute('data-lang') === 'en'
            ? 'Password is incorrect.'
            : 'パスワードが違います。';
          document.getElementById('pw').value = '';
          document.getElementById('pw').focus();
        }
      });
    }

    renderView();

    var y = document.getElementById('year');
    if(y) y.textContent = new Date().getFullYear();
  });
})();
