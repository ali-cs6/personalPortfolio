const form = document.querySelector('form')
const button = form.querySelector('button')
const status = form.querySelector('[role="status"]')

form.addEventListener('input', () => { status.textContent = '' })
form.addEventListener('submit', async event => {
  event.preventDefault()
  if (button.disabled) return
  if (![...new FormData(form).values()].every(value => value.trim())) {
    status.textContent = 'Please complete all fields.'
    return
  }

  button.disabled = true
  status.textContent = 'Sending…'
  const fields = form.querySelectorAll('input, textarea')
  for (const field of fields) field.readOnly = true
  try {
    const { default: emailjs } = await import('@emailjs/browser')
    await emailjs.sendForm('service_nzjnmuh', 'template_sfkgdyj', form, {
      publicKey: 'lKVCDNlUMWtwDXgSr',
    })
    form.reset()
    status.textContent = 'Thanks! Your message was sent.'
  } catch {
    status.textContent = 'Could not send. Please try again or email me directly.'
  } finally {
    button.disabled = false
    for (const field of fields) field.readOnly = false
  }
})
button.disabled = false

document.querySelector('#resume').addEventListener('click', () => window.print())
document.querySelector('#resume').hidden = false

// Native links still open the image when scripting or dialog support is unavailable.
const viewer = document.querySelector('#viewer')
if (viewer.showModal) {
  const previews = [...document.querySelectorAll('.credential')]
  let current = 0

  function show(index) {
    current = (index + previews.length) % previews.length
    const { href, dataset } = previews[current]
    const image = new Image()
    image.alt = dataset.title + ' — ' + dataset.caption
    image.src = href
    viewer.querySelector('.viewer-image').replaceChildren(image)
    viewer.querySelector('h3').textContent = dataset.title
    viewer.querySelector('p').textContent = dataset.caption
    viewer.querySelector('.meta').textContent = (current + 1) + ' / ' + previews.length
    if (!viewer.open) viewer.showModal()
  }

  previews.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      show(index)
    })
  })
  viewer.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (button?.dataset.step) show(current + Number(button.dataset.step))
    else if (button || event.target === viewer) viewer.close()
  })
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1)
    if (event.key === 'ArrowRight') show(current + 1)
  })
}

// Measure intrinsic height again when a disclosure opens, fonts load or the viewport changes.
if ('ResizeObserver' in window) {
  const panels = [...document.querySelectorAll('main > section')]
  const stacking = matchMedia('screen and (min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  let outgoing
  let frame

  function updateBlur() {
    frame = null
    let panel
    let overlap
    if (stacking.matches) {
      const height = window.innerHeight
      // Each panel is at least one viewport tall, so only one edge can be crossing it.
      for (let i = 1; i < panels.length; i++) {
        const edge = panels[i].getBoundingClientRect().top
        if (edge >= height) break
        if (edge <= 0) continue
        panel = panels[i - 1]
        overlap = 1 - edge / height
        break
      }
    }
    if (outgoing !== panel) outgoing?.style.removeProperty('--overlap-blur')
    if (panel) panel.style.setProperty('--overlap-blur', 'blur(' + (7 * overlap).toFixed(2) + 'px)')
    outgoing = panel
  }

  function scheduleBlur() {
    frame ??= requestAnimationFrame(updateBlur)
  }

  function syncStack() {
    if (stacking.matches) window.addEventListener('scroll', scheduleBlur, { passive: true })
    else window.removeEventListener('scroll', scheduleBlur)
    scheduleBlur()
  }
  stacking.addEventListener('change', syncStack)
  syncStack()

  const sizes = new ResizeObserver(entries => {
    for (const { target, borderBoxSize } of entries) {
      const height = borderBoxSize?.[0]?.blockSize ?? target.offsetHeight
      target.style.setProperty('--section-height', height + 'px')
    }
    if (stacking.matches) scheduleBlur()
  })
  panels.forEach(section => sizes.observe(section, { box: 'border-box' }))
}

// Tabbing backwards can focus a pinned control that the next panel covers.
document.querySelector('main').addEventListener('focusin', ({ target }) => {
  if (!target.matches(':focus-visible') || target.closest('dialog')) return
  const panel = target.closest('section')
  const next = panel?.nextElementSibling
  if (!next || getComputedStyle(panel).position !== 'sticky') return
  const edge = next.getBoundingClientRect().top
  const rect = target.getBoundingClientRect()
  if (edge < innerHeight && rect.bottom > edge) {
    window.scrollBy({ top: edge - innerHeight + Math.min(0, rect.top - 16), behavior: 'instant' })
  }
})
