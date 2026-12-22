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
  dev: [
    'C++, C#, C, Python 등 다양한 프로그래밍 언어를 활용하며 개발 환경과 프로젝트의 목적에 따라 적합한 기술을 선택하는 경험을 쌓았습니다.',
    '개발 과정에서는 기능 간의 연관성을 파악하고, 문제가 발생했을 때 원인을 단계적으로 분석하며 해결하는 능력을 키웠습니다.',
    '또한 GitHub를 활용해 프로젝트의 변경 이력을 관리하고, 팀 프로젝트와 개인 프로젝트를 경험하며 협업과 독립적인 개발 역량을 함께 쌓아 왔습니다.'
  ].join('\n\n'),
  ai: [
    'AI를 개발 과정 전반에 활용하며 반복적인 작업을 줄이고 생산성을 높이는 방법을 탐구하고 있습니다.',
    'ChatGPT를 활용해 아이디어를 구체화하고 구현 방향을 설계하며, Codex를 통해 코드 작성과 분석, 오류 해결 및 기능 개선을 진행하고 있습니다.',
    'AI가 생성한 결과물을 직접 검토하고 테스트하며, 프로젝트의 목적에 맞게 수정하고 적용하는 과정에 중점을 두고 있습니다.'
  ].join('\n\n'),
  platform: [
    'Windows와 Linux 환경에서 개발을 경험하고, PC와 모바일 등 다양한 플랫폼으로 개발 영역을 확장하고 있습니다.',
    'Steamworks를 통해 게임 등록부터 스토어 페이지 구성, 빌드 배포, 정식 출시 및 업데이트까지 직접 경험했습니다.',
    '또한 Apple Developer Program에 가입하고 App Store Connect를 활용해 iOS 앱 등록부터 심사 제출, 정식 출시까지 진행하며, 플랫폼별 배포 절차와 운영 환경에 대한 이해를 넓혀가고 있습니다.'
  ].join('\n\n')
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
