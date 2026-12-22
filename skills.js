const filters = document.querySelectorAll('.skill-filters button')
const skills = document.querySelectorAll('#skill-list li')
const intro = document.querySelector('.skills-intro')
const descriptions = {
  all: intro.textContent,
  core: '게임을 만들 때 가장 자주 쓰는 기술입니다.',
  dev: '개발에 사용한 언어와 엔진, 도구입니다.',
  ai: '기획과 코딩에 활용한 AI 도구입니다.',
  platform: '게임 개발과 배포에 사용한 플랫폼입니다.'
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

for (const button of filters) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return
    const key = button.dataset.filter
    intro.textContent = descriptions[key]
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
