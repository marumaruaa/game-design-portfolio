const filters = document.querySelectorAll('.skill-filters button')
const skills = document.querySelectorAll('#skill-list li')
const intro = document.querySelector('.skills-intro')
const descriptions = {
  all: intro.textContent,
  core: [
    'Unreal Engine 5와 Unity를 중심으로 C++과 C#을 활용한 프로젝트 개발 경험이 있습니다.',
    'OPERATION 1 개발 당시에는 AI와 엔진의 직접적인 연동 없이 개발을 진행했습니다. 구현 과정에서 발생한 문제는 직접 코드를 분석하고 반복적인 디버깅과 테스트를 통해 해결했습니다.',
    '이후 MCP를 활용해 Codex와 Unreal Engine, Blender를 연동하고, AI와 협업하는 개발 환경을 구축했습니다. 이를 통해 반복적인 작업을 줄이고 다양한 구현 방법을 빠르게 검증하고 있습니다.',
    '기존의 개발 경험을 바탕으로 새로운 기술을 적극적으로 도입하며 개발 역량을 확장하고 있습니다.'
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
