/* Homepage contact form.
   With FORM_KEY empty, Send opens the visitor's email app with the message filled in.
   To have the form send by itself, paste a Web3Forms access key between the quotes
   (web3forms.com, free, made with the inbox that should receive the messages).
   The key is public by design. Without script, the form posts to the mailto address. */
(function initContactForm() {
  var FORM_KEY = '';
  var TO = 'Omari@timmermaninsight.com';
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;
  var status = form.querySelector('[data-contact-status]');
  var button = form.querySelector('button[type="submit"]');

  function say(text, state) {
    if (!status) return;
    status.textContent = text;
    if (state) status.setAttribute('data-state', state); else status.removeAttribute('data-state');
  }
  function value(name) {
    var el = form.elements[name];
    return el ? String(el.value || '').trim() : '';
  }
  function mailto() {
    var body = [
      'Name: ' + value('name'),
      'Email: ' + value('email'),
      '',
      'What the report or workbook does:',
      value('message'),
      '',
      'Where the numbers come from:',
      value('source') || 'Not given'
    ].join('\n');
    return 'mailto:' + TO + '?subject=' + encodeURIComponent('Project inquiry from ' + value('name')) + '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    if (form.elements.botcheck && form.elements.botcheck.checked) return;

    if (!FORM_KEY) {
      window.location.href = mailto();
      say('Your email app should open with the message ready to send. If it doesn’t, email ' + TO + '.');
      return;
    }

    button.disabled = true;
    say('Sending.');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: FORM_KEY,
        subject: 'Project inquiry from ' + value('name'),
        from_name: 'timmermaninsight.com',
        name: value('name'),
        email: value('email'),
        message: value('message'),
        source: value('source')
      })
    }).then(function(response) {
      return response.json().then(function(data) {
        if (!response.ok || !data.success) throw new Error('send failed');
        form.reset();
        say('Sent. I reply within 1 business day.', 'ok');
      });
    }).catch(function() {
      say('That didn’t send. Please email ' + TO + ' instead.', 'error');
    }).then(function() {
      button.disabled = false;
    });
  });
})();
