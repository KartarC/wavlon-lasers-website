(() => {
  const form = document.getElementById('loanEstimate')
  const el = id => document.getElementById(id)
  const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' })
  function calculate() {
    const [price, deposit, rate, months, fees] = ['equipment', 'depositCAD', 'annualRate', 'termMonths', 'upfront']
      .map(name => form.elements.namedItem(name).valueAsNumber)
    const principalCAD = price - deposit
    const r = rate / 1200
    const instalment = r === 0 ? principalCAD / months : principalCAD * r / -Math.expm1(-months * Math.log1p(r))
    const cashDue = deposit + fees
    const interestCAD = Math.max(0, instalment * months - principalCAD)
    const allIn = price + fees + interestCAD
    const results = { instalment, principalCAD, cashDue, interestCAD, allIn }
    const valid = form.checkValidity() && principalCAD > 0 && Object.values(results).every(Number.isFinite)
    el('loanError').hidden = valid
    el('loanValues').hidden = !valid
    if (valid) for (const [id, n] of Object.entries(results)) el(id).textContent = cad.format(n)
  }
  form.addEventListener('input', calculate)
  form.addEventListener('reset', () => setTimeout(calculate, 0))
  form.addEventListener('submit', event => event.preventDefault())
  calculate()
})()
