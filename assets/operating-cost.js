(() => {
  const form = document.getElementById('operating');
  const currency = new Intl.NumberFormat('en-CA', {style:'currency', currency:'CAD'});
  function calculate() {
    const amounts = Object.fromEntries([...form.querySelectorAll('input')].map(field => [field.name, field.valueAsNumber]));
    const {cycle, parts, power, rate, gas, price, labour, wear, overhead, hours} = amounts;
    const electric = power * rate;
    const assist = gas * price * 60 / cycle;
    const rest = labour + wear + overhead;
    const hour = electric + assist + rest;
    const batch = hour * cycle / 60;
    const result = {electric, assist, rest, hour, batch, part:batch / parts, month:hour * hours};
    const valid = form.checkValidity() && Object.values(result).every(Number.isFinite);
    document.getElementById('invalid').hidden = valid;
    document.getElementById('estimate').hidden = !valid;
    if (valid) for (const [id, cost] of Object.entries(result)) {
      document.getElementById(id).textContent = cost > 0 && cost < 0.005 ? '< $0.01' : currency.format(cost);
    }
  }
  form.addEventListener('input', calculate);
  form.addEventListener('reset', () => requestAnimationFrame(calculate));
  form.addEventListener('submit', event => event.preventDefault());
  window.addEventListener('pageshow', calculate);
  calculate();
})();
