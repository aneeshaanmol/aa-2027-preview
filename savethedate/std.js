/* Dec 17 2026: Save the Date form. Posts to the Apps Script web app (action 'savethedate'); the
   details go to a private Google Sheet tab and are never kept in this browser. */
(function () {
  var f = document.getElementById('stdform');
  if (!f) return;
  var cfg = window.STD || {};
  var btn = document.getElementById('std-go'), msg = document.getElementById('std-msg'), done = document.getElementById('std-done');
  var MAIL = 'aneesha.anmol@gmail.com';
  function $(id) { return document.getElementById(id); }
  function setErr(key, text) {
    var p = $('e-' + key), wrap = p && p.parentNode;
    if (!p) return;
    p.textContent = text || ''; p.hidden = !text;
    if (wrap) wrap.classList.toggle('bad', !!text);
  }
  function showMsg(html) { msg.innerHTML = html; msg.hidden = !html; }
  function trouble() { return 'We could not save that just now. Please try again in a moment, or email us at <a href="mailto:' + MAIL + '">' + MAIL + '</a>.'; }

  // The three answers are optional, so tapping the chosen one again clears it.
  var radios = f.querySelectorAll('input[name=greece]');
  Array.prototype.forEach.call(radios, function (r) {
    r.addEventListener('click', function () {
      if (r.getAttribute('data-was') === '1') { r.checked = false; r.setAttribute('data-was', ''); return; }
      Array.prototype.forEach.call(radios, function (o) { o.setAttribute('data-was', ''); });
      r.setAttribute('data-was', '1');
    });
  });
  ['name', 'addr', 'email'].forEach(function (k) { $('std-' + k).addEventListener('input', function () { setErr(k, ''); }); });

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    showMsg('');
    var name = $('std-name').value.trim(), address = $('std-addr').value.trim(), email = $('std-email').value.trim();
    var bad = false, first = null;
    function need(key, ok, text, el) { setErr(key, ok ? '' : text); if (!ok) { bad = true; if (!first) first = el; } }
    need('name', !!name, 'Please add your first and last name.', $('std-name'));
    need('addr', !!address, 'Please add your mailing address.', $('std-addr'));
    need('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Please add a valid email address.', $('std-email'));
    if (bad) { first.focus(); return; }
    var pick = f.querySelector('input[name=greece]:checked');
    var payload = { action: 'savethedate', name: name, address: address, email: email, greece: pick ? pick.value : '', hp: $('std-web').value };
    if (!cfg.backend) { showMsg(trouble()); return; }
    btn.disabled = true; btn.textContent = 'Sending';
    var ctl = window.AbortController ? new AbortController() : null, t = ctl ? setTimeout(function () { ctl.abort(); }, 25000) : 0;
    fetch(cfg.backend, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(t);
        if (j && j.ok) { f.hidden = true; done.hidden = false; done.focus(); if (done.scrollIntoView) done.scrollIntoView({ block: 'center' }); return; }
        btn.disabled = false; btn.textContent = 'Submit';
        if (j && j.error === 'email') { setErr('email', 'Please check your email address.'); $('std-email').focus(); }
        else if (j && j.error === 'missing') showMsg('Please fill in your name, address and email.');
        else if (j && j.error === 'busy') showMsg('We are getting a lot of replies right now. Please try again in a few minutes.');
        else showMsg(trouble());
      })
      .catch(function () { clearTimeout(t); btn.disabled = false; btn.textContent = 'Submit'; showMsg(trouble()); });
  });
})();
