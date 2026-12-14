import retailerProfit from 'kae-1-ko-5';

export function connectCalculator(form) {
  const fields = Array.from(form.querySelectorAll('input[name]'));
  const result = form.querySelector('#profit-result');
  const hint = form.querySelector('#result-hint');
  const errorMessage = form.querySelector('#form-error');

  function clearFeedback() {
    result.textContent = '';
    hint.hidden = false;
    errorMessage.textContent = '';
    errorMessage.hidden = true;
    for (const field of fields) {
      field.removeAttribute('aria-invalid');
      const description = (field.getAttribute('aria-describedby') || '')
        .split(' ').filter(id => id && id !== 'form-error').join(' ');
      if (description) {
        field.setAttribute('aria-describedby', description);
      } else {
        field.removeAttribute('aria-describedby');
      }
    }
  }

  form.addEventListener('input', clearFeedback);
  form.addEventListener('reset', clearFeedback);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearFeedback();
    const inputs = Object.fromEntries(fields.map(field => [field.name, field.value]));

    try {
      const { R } = retailerProfit.calculateRetailerProfit(inputs);
      result.textContent = R;
      hint.hidden = true;
    } catch (error) {
      const expected = error instanceof TypeError || error instanceof RangeError;
      errorMessage.textContent = expected
        ? error.message
        : 'Calculation failed. Please try again. If the problem persists, contact the app maintainer.';
      errorMessage.hidden = false;

      const field = expected && fields.find(input => error.message.startsWith(`${input.name} `));
      if (field) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', `${field.getAttribute('aria-describedby') || ''} form-error`.trim());
        field.focus();
      } else {
        errorMessage.focus();
      }
      if (!expected) {
        console.error('Retailer profit calculation failed.', error);
      }
    }
  });
}
