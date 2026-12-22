const filters = document.querySelectorAll('.skill-filters button')
const skills = document.querySelectorAll('#skill-list li')
const intro = document.querySelector('.skills-intro')
const descriptions = {
  all: intro.textContent,
  core: [
    '‘OPERATION 1’에서는 Unreal Engine 5로 2인 협동 플레이와 시점 전환을 구현했습니다.',
    '혼자 개발한 ‘햄찌가 한가득’에서는 Unity와 C#으로 햄찌가 합쳐지는 규칙을 만들고, 점수에 따라 다음 햄찌가 나올 확률을 조절했습니다.',
    '‘쿠팡 마스터’는 C++과 SDL로 개발했습니다. 개인 프로젝트에서는 Codex를 Unreal Engine과 Blender에 연결해 레벨과 오브젝트를 수정하고 게임 안에서 테스트했습니다.'
  ].join('\n\n'),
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
