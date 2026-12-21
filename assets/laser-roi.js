(() => {
  const form = document.getElementById('roi');
  const money = new Intl.NumberFormat('en-CA', {style:'currency',currency:'CAD'});
  const put = (id, text) => { document.getElementById(id).textContent = text; };
  function calculate() {
    const {machine,setup,spend,hours,hourly,other,years} = Object.fromEntries(
      [...form.querySelectorAll('input')].map(input => [input.name, input.valueAsNumber])
    );
    const investment = machine + setup;
    const contribution = spend - hours * hourly;
    const monthly = contribution - other;
    const downside = contribution * 0.75 - other;
    const annual = monthly * 12;
    const net = annual * years - investment;
    const roi = net / investment * 100;
    const valid = form.checkValidity() && investment > 0 &&
      [investment,monthly,downside,annual,net,roi].every(Number.isFinite);
    document.getElementById('invalid').hidden = valid;
    document.getElementById('estimate').hidden = !valid;
    if (!valid) return;
    function months(saving) {
      if (saving <= 0) return 'No payback';
      const period = investment / saving;
      if (period < 0.1) return 'Under 0.1 months';
      if (period > 1200) return 'Over 100 years';
      return Number(period.toFixed(1)) + (Number(period.toFixed(1)) === 1 ? ' month' : ' months');
    }
    put('payback',months(monthly));
    put('low',months(downside));
    for (const [id,v] of Object.entries({investment,monthly,annual,net,target:investment/36})) put(id,money.format(v));
    put('returnPct',roi.toFixed(1)+'%');
    put('summary','Over '+years+(years===1?' year':' years')+', '+(net>=0?'the investment is recovered.':'the investment is not fully recovered.'));
  }
  form.addEventListener('input',calculate);
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('reset',()=>requestAnimationFrame(calculate));
  window.addEventListener('pageshow',calculate);
  calculate();
})();
