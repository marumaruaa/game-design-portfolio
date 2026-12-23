import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import '../styles/report.css';

const decisions = [
  ['첫 합성을 어떻게 알려 줄까?', '첫 두 마리는 주황색, 세 번째는 흰색으로 고정했습니다. 처음 두 마리를 합치면 다음 햄찌와 같은 단계가 되어, 한 번 더 합칠 기회가 생깁니다.'],
  ['잠깐 튀어 오른 햄찌도 실패로 볼까?', '합성 직후에는 주변 햄찌가 밀려 올라갈 수 있습니다. 위험선을 넘은 상태가 1.6초 동안 이어질 때만 종료하도록 정했습니다.'],
  ['기록을 깨지 못한 판에도 무엇이 남을까?', '새로 만난 햄찌는 도감에 남기고, 수집한 햄찌와 방에서 놀 수 있게 했습니다. 최고 점수를 갱신하지 못해도 다음에 만날 친구가 목표로 남습니다.']
];

export function HamsterReport() {
  useEffect(() => {
    const previous = document.title;
    document.title = '햄찌가 한가득 · 결과 및 보고서 | 조정훈';
    return () => { document.title = previous; };
  }, []);
  const back = <Link to="/projects/hamjji-hangadeuk">개발 과정으로 돌아가기</Link>;
  return <article className="ham-report section">
    {back}
    <header><small>햄찌가 한가득　/　iOS · Unity 6 · 1인 개발</small>
      <div className="detail-title"><h1>결과 및 보고서</h1></div>
    </header>
    <section><small>01 / RELEASE</small><h2>혼자 만든 퍼즐을 App Store에 출시했습니다.</h2>
      <p>햄찌 두 마리를 합치는 규칙에서 출발해 화면 배치, 난이도 조절, 도감과 맵별 이벤트까지 직접 기획하고 구현했습니다. 플레이 화면을 담은 스크린샷과 소개 문구를 준비해 심사를 거쳐 iOS 앱으로 출시했습니다.</p>
    </section>
    <section><small>02 / APP STORE CONNECT</small><h2>출시 후 판매 현황</h2>
      <p>대한민국 · 2026.12.22 ~ 12.23 · 캡처 시점의 최근 24시간 (UTC)</p>
      <div className="sales">
        <div><span>최근 24시간 판매량</span><strong>9건</strong><span>직전 24시간 판매량　0건</span></div>
        <a href="./images/hamjji/sales-20261223.png" target="_blank" rel="noopener">
          <img src="./images/hamjji/sales-20261223.png" width="1035" height="896" alt="App Store Connect 대한민국 시간별 판매량 그래프와 집계표"/>
          원본 크게 보기
        </a>
      </div>
      <p>직전 24시간의 판매량이 0건이어서 두 기간의 차이를 건수로 비교했습니다. 이 화면은 대한민국의 하루 판매 기록입니다. 누적 다운로드 수와 재방문 여부는 이 자료만으로 판단할 수 없습니다.</p>
    </section>
    <section><small>03 / DESIGN DECISIONS</small><h2>개발 과정에서 내린 세 가지 결정</h2>
      {decisions.map(([title,text])=><div className="decision" key={title}><h3>{title}</h3><p>{text}</p></div>)}
    </section>
    <section><small>04 / RETROSPECTIVE</small><h2>직접 정한 규칙을 플레이어의 입장에서 다시 보기</h2>
      <p>개발자인 저는 주황색 햄찌 두 마리가 만나면 어떤 햄찌가 나오는지 이미 알고 있습니다. 처음 플레이하는 사람에게는 첫 세 마리를 어떤 순서로 보여 주느냐가 곧 규칙을 배우는 과정이 됩니다.</p>
      <p>출시 후 판매량을 확인하면서 가장 궁금했던 건 첫 합성에 성공한 사람이 다음 판도 시작했는지였습니다. 판매 기록만으로는 그 질문에 답할 수 없었습니다. 다음 작업에서는 기획 의도를 확인할 방법까지 함께 설계하려 합니다.</p>
    </section>
    <section><small>05 / NEXT STEPS</small><h2>합성 점수와 해금 기준 조정</h2>
      <p>햄찌를 합칠 때마다 점수가 눈에 띄게 오르도록 합성 점수를 높일 계획입니다.</p>
      <p>점수가 빠르게 쌓이는 만큼 새 맵을 해금하는 데 필요한 점수도 높일 예정입니다. 첫 맵을 해금하기까지 몇 판이 걸리는지, 이후 맵 사이의 간격은 적당한지 직접 플레이하며 조정하겠습니다.</p>
    </section>
    {back}
  </article>;
}
