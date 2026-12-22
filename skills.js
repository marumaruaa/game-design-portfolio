const filters = document.querySelectorAll('.skill-filters button')
const skills = document.querySelectorAll('#skill-list li')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

for (const button of filters) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return
    const key = button.dataset.filter
    for (const choice of filters) choice.setAttribute('aria-pressed', String(choice === button))
    for (const item of skills) {
      item.hidden = key !== 'all' && !item.dataset.tags.split(' ').includes(key)
      if (!item.hidden && !reducedMotion.matches) {
        item.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
          { duration: 220, easing: 'ease-out' })
      }
    }
  })
}
