(() => {
  const form = document.getElementById('nitrogen')
  const byId = id => document.getElementById(id)
  const money = (n, digits = 2) => n.toLocaleString('en-CA', {
    style: 'currency', currency: 'CAD', minimumFractionDigits: digits, maximumFractionDigits: digits
  })
  function update() {
    const {flow,on,cycle,parts,hours,price,fixed,loss} = Object.fromEntries(
      Array.from(form.querySelectorAll('input'), el => [el.name, el.valueAsNumber])
    )
    const volume = flow * on / 60
    const count = hours * 60 / cycle
    const totalGas = volume * count + loss
    const bill = totalGas * price + fixed
    const hourly = bill / hours
    const batch = bill / count
    const unit = batch / parts
    const valid = form.checkValidity() && cycle > 0 && hours > 0 && on <= cycle &&
      [volume,count,totalGas,bill,hourly,batch,unit].every(Number.isFinite)
    byId('invalid').hidden = valid
    byId('estimate').hidden = !valid
    if (!valid) return
    for (const [id,n] of Object.entries({volume,count,totalGas})) byId(id).textContent = n.toLocaleString('en-CA')
    for (const [id,n] of Object.entries({bill,hourly,batch,unit})) byId(id).textContent = money(n, id === 'unit' ? 4 : 2)
  }
  form.addEventListener('input', update)
  form.addEventListener('reset', () => setTimeout(update, 0))
  form.addEventListener('submit', e => e.preventDefault())
  update()
})()
