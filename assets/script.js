(() => {
  const $ = (id) => document.getElementById(id);
  const form = $('test-form');
  const size = $('size');
  const sample = $('sample');
  const read = $('size-value');

  size.defaultValue = parseFloat(getComputedStyle(sample).fontSize);
  size.value = size.defaultValue;

  function apply() {
    sample.style.setProperty('--sample-size', size.value + 'px');
    sample.style.setProperty('--sample-weight', $('weight').value);
    sample.style.setProperty('--sample-style', new FormData(form).get('posture') || 'normal');
    read.value = size.value + ' px';
    sample.style.height = 'auto';
    sample.style.height = sample.scrollHeight + 2 + 'px';
  }

  form.addEventListener('input', apply);
  form.addEventListener('reset', () => requestAnimationFrame(apply));
  form.addEventListener('submit', (event) => event.preventDefault());
  apply();
  document.fonts.ready.then(apply);

  $('enquiry').addEventListener('submit', (event) => {
    event.preventDefault();
    const draft = $('draft');
    draft.value = 'Subject: Inos Display licensing enquiry\n\nReply to: ' + $('email').value + '\n\nProject and intended use:\n' + $('project').value;
    draft.hidden = false;
    $('enquiry-status').textContent = 'Draft ready to copy. No message has been sent.';
    draft.focus();
    draft.select();
  });
})();
