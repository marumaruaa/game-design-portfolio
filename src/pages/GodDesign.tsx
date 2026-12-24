import { DesignContents } from '../components/DesignContents';
import '../styles/hamster.css';
import '../styles/god-design.css';

const contents = [
  ['overview','게임 기획'], ['npc','NPC 설계'], ['play','플레이 흐름'],
  ['ending','결말 설계'], ['development','개발 방향']
];

export function GodDesign(){
  return <article className="section hd god-design">
    <DesignContents contents={contents}/>
    <section id="section-overview">
      <small>01 / GAME DESIGN</small><h2>신의 권력과 인간의 선택</h2>
      <p>플레이어는 기억을 잃은 채 석관에서 깨어나 신으로 추대됩니다. 봉쇄된 성당에서 여덟 명의 입회인과 14일을 살아남으며, 누구를 믿고 어떤 진실을 세상에 알릴지 결정합니다.</p>
      <blockquote>첫날 내 명령에 무릎을 꿇었던 사람이 마지막 날에도 나를 따를까?</blockquote>
    </section>
    <section id="section-npc">
      <small>02 / NPC SYSTEM</small><h2>각자의 기억과 판단을 가진 인물들</h2>
      <p>같은 명령을 내려도 인물의 성격, 이전에 겪은 사건, 다른 인물과의 관계에 따라 행동이 달라지도록 설계하고 있습니다.</p>
      <div className="hd-rules">
        <div><h3>복종</h3><p>명령을 따르는 이유가 충성심인지 두려움인지에 따라 다음 선택이 달라집니다.</p></div>
        <div><h3>저항</h3><p>명령을 받은 사람이 거부하거나 다른 인물이 가로막으면 명령이 실행되지 않을 수 있습니다.</p></div>
        <div><h3>공모</h3><p>이해관계가 맞는 인물들은 플레이어가 모르는 사이에 서로 손을 잡을 수 있습니다.</p></div>
      </div>
    </section>
    <section id="section-play">
      <small>03 / GAMEPLAY</small><h2>선택이 다음 상황을 만듭니다.</h2>
      <ol>{['성당 탐색','정보 수집','명령과 선택','인물의 반응','상황 변화'].map(step=><li key={step}>{step}</li>)}</ol>
      <p>첫날 카인에게 출입을 막으라고 명령할 수도, 누군가를 데려오라고 할 수도 있습니다. 카인이 자리를 옮기면 지나갈 수 있는 길과 현장에 남은 목격자가 달라집니다. 이 변화를 직접 보면서 다음 행동을 판단하도록 기획했습니다.</p>
    </section>
    <section id="section-ending">
      <small>04 / ENDING DESIGN</small><h2>14일의 선택이 만드는 결말</h2>
      <p>만월이 뜨는 날, 누가 교단을 이끌고 어떤 진실이 성당 밖으로 나갈지 결정됩니다. 플레이어가 쌓아 온 관계와 행동에 따라 기본 결말 8종과 숨겨진 결말 1종으로 이어지도록 기획했습니다.</p>
    </section>
    <section id="section-development">
      <small>05 / DEVELOPMENT</small><h2>개발 방향 및 담당 역할</h2>
      <p>2인 팀에서 개발을 담당하고 있습니다. Godot으로 인물의 행동과 상호작용, 선택에 따른 이벤트 분기를 구현할 계획입니다.</p>
      <p>첫 시제품은 첫날의 선택에 집중합니다. 별도 설명 없이도 플레이어가 명령에 따른 인물의 이동을 알아차리고, 누구에게 정보를 공개했는지에 따라 다음 선택이 달라진다는 점을 이해하는지 확인할 예정입니다.</p>
      <a className="text-link" href="./#projects">프로젝트 목록으로 돌아가기</a>
    </section>
  </article>;
}
