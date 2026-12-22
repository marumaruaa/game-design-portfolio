import { useEffect, useRef, useState } from 'react';
import '../styles/hamster.css';

type Note = [string, string, number, number, number, number, number];
const play: Note[] = [
  ['두 수 앞까지 보기','점수 옆에 다음 햄찌를 표시했습니다. 지금 든 햄찌를 놓기 전에 다음 한 마리의 자리까지 정할 수 있습니다.',165,87,71,36,66],
  ['가로선은 위험 신호','남은 높이를 가늠할 수 있도록 위험선을 가로로 그었습니다. 낙하 경로와 겹쳐도 구분되도록 색을 달리했습니다.',17,209,266,17,177],
  ['세로선은 낙하 경로','손가락을 움직이면 점선도 함께 이동합니다. 햄찌가 빽빽하게 쌓여도 어느 틈으로 떨어질지 짐작할 수 있습니다.',116,195,17,103,322],
  ['합성 순서는 맨 아래에','11단계를 작은 순서대로 늘어놓았습니다. 아래쪽에 쌓인 햄찌와 바로 비교할 수 있고, 순서를 확인하러 퍼즐을 멈출 필요가 없습니다.',11,563,278,44,545]
];
const camp: Note[] = [
  ['텐트로 데려가기','햄찌를 0.3초간 누른 뒤 텐트로 끌어 놓습니다. 짧게 눌러 반응을 보는 동작과 구분했습니다.',5,190,109,72,138],
  ['모닥불과 통나무','불꽃과 통나무를 서로 다른 위치에 두어 어디에 햄찌를 놓는지에 따라 다른 반응을 살펴볼 수 있습니다.',121,203,60,63,260],
  ['점수 부담 없이 놀기','친구에게 햄찌를 옮기거나 방 안에서 자유롭게 놀아도 퍼즐 점수와 해금 기록은 바뀌지 않습니다.',31,306,142,99,410],
  ['기다리면 달라지는 밤하늘','입장 후 45~90초 사이에 첫 별똥별이 나타납니다. 이후에는 60~110초 간격으로 다시 찾아옵니다.',191,130,104,62,78]
];

const galaxy: Note[] = [
  ['은하수 놀이터의 손님','행성 사이로 UFO가 나타납니다. 중앙에 자리한 우주 친구와 아래로 퍼지는 빛이 시선을 햄찌 쪽으로 이끕니다.',104,159,92,49,105],
  ['햄찌의 한마디','“우주 친구다!”라는 말풍선으로 햄찌가 무엇을 발견했는지 알려 줍니다.',99,261,94,29,274],
  ['빛 속에 떠오른 햄찌','UFO 아래에서 햄찌가 공중에 떠오릅니다. 표정과 주변의 반짝임을 함께 바꿔 놀란 순간을 표현했습니다.',133,297,35,44,416]
];

const contents = [
  ['overview','화면 설계'], ['rules','합성 규칙'], ['balance','난이도 설계'],
  ['content','수집 요소'], ['room','상호작용'], ['events','맵별 이벤트']
];

function DesignContents() {
  const [active, setActive] = useState('overview');
  useEffect(() => {
    const sections = contents.map(([id]) => document.getElementById('section-' + id)!);
    const update = () => {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 225).pop();
      setActive(current?.id.slice(8) ?? 'overview');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <nav className="hd-contents" aria-label="프로젝트 목차">
    {contents.map(([id,label],i) => <button type="button" key={id}
      aria-current={active===id?'location':undefined} aria-controls={'section-'+id}
      onClick={()=>document.getElementById('section-'+id)?.scrollIntoView({
        behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
      })}><b>0{i+1}</b>{label}</button>)}
  </nav>;
}
const asset = (name:string) => './images/hamjji/'+name+(name==='galaxy'?'.jpeg':'.png');
function AnnotatedScreen({name, notes, alt}:{name:string;notes:Note[];alt:string}) {
  const [selected,select]=useState<number|null>(null);
  const [hover,highlight]=useState<number|null>(null);
  const figure=useRef<HTMLElement>(null);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){entry.target.classList.add('shown');observer.disconnect()}
    });
    observer.observe(figure.current!);
    return ()=>observer.disconnect();
  },[]);
  const active=hover??selected;
  return <figure ref={figure} className="hd-diagram" onMouseLeave={()=>highlight(null)}>
    <div className="hd-screen">
      <img src={asset(name)} width="1125" height="2436" alt={alt}/>
      <svg viewBox="0 0 500 650" aria-hidden="true">
        {notes.map(([, ,x,y,w,h,start],i)=>{
          const right=i%2===1;
          const end=100+(right?x+w:x);
          const mid=y+h/2;
          const dir=right?1:-1;
          return <g key={i} className={active===i?'on':active===null?'':'dim'}>
            <rect x={100+x} y={y} width={w} height={h} rx="10"/>
            <path d={`M${right?480:20} ${start} H${right?421:79} L${end+dir*16} ${mid} H${end+dir*2} m${dir*8} -6 l${-dir*8} 6 l${dir*8} 6`}/>
          </g>
        })}
      </svg>
      {notes.map(([title,,,,,,start],i)=><button type="button" key={title} className="hd-pin" aria-label={title} aria-pressed={active===i}
        style={{top:start/6.5+'%',left:i%2?'96%':'4%'}} onMouseEnter={()=>highlight(i)} onMouseLeave={()=>highlight(null)}
        onClick={()=>select(selected===i?null:i)}>{i+1}</button>)}
    </div>
    {notes.map(([title,body,,,,,start],i)=><button key={title} type="button" className={'hd-note '+(i%2?'right':'left')}
      style={{top:start/6.5+'%'}} aria-pressed={active===i} onMouseEnter={()=>highlight(i)} onMouseLeave={()=>highlight(null)}
      onClick={()=>select(selected===i?null:i)}><strong><b>0{i+1}</b>{title}</strong>{body}</button>)}
  </figure>
}

const levels=[['0~29점',70],['30~99점',45],['100~249점',20],['250점 이상',0]] as const;
const loop=[
  ['missions','오늘의 목표','합체 횟수와 목표 단계를 미션으로 제시해 이번 판에 도전할 일을 정합니다.'],
  ['collection','새 친구 수집','새 단계를 만들면 도감이 채워집니다. 잠긴 칸과 수집 수로 남은 목표를 보여줍니다.'],
  ['maps','배경 고르기','벚꽃 정원부터 캠핑장까지, 해금한 배경 중 햄찌와 함께 지낼 장소를 고릅니다.'],
  ['photo','기록 남기기','함께 찍은 기념사진을 저장하고, 다음에는 아직 만나지 못한 햄찌를 모으러 돌아갑니다.']
];
const seedRate = 0.02;
const trials = 10000;
const cumulative = (n: number) => 100 * (1 - (1 - seedRate) ** n);
const curve = Array.from({ length: 201 }, (_, n) =>
  (n ? 'L' : 'M') + n + ' ' + (100 - cumulative(n))
).join(' ');

function SeedCurve() {
  const [count, setCount] = useState(50);
  const chance = cumulative(count).toFixed(2);
  return <section className="seed-panel">
    <small>02 / 누적 확률</small>
    <h3>해바라기씨가 나올 확률이 2%라면, 50번 안에 꼭 만날까?</h3>
    <p>첫 세 마리는 고정입니다. 네 번째부터 매번 독립적으로 2% 확률로 씨앗을 뽑는다고 가정하면, 50번을 뽑아도 약 36%는 씨앗을 한 번도 만나지 못합니다.</p>
    <div className="seed-readout">{count}회 안에 한 번 이상 <strong>{chance}%</strong></div>
    <div className="seed-plot">
      {[0,25,50,75,100].map(y=><span key={y} style={{bottom:y+'%'}}>{y}%</span>)}
      {[0,50,100,150,200].map(n=><i key={n} style={{left:n/2+'%'}}>{n}회</i>)}
      <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="seed-fill" x2="0" y2="1">
          <stop stopColor="#ffcb62" stopOpacity=".24"/><stop offset="1" stopColor="#ffcb62" stopOpacity="0"/>
        </linearGradient></defs>
        <path d={curve+' L200 100 Z'} fill="url(#seed-fill)"/>
        <path d={curve} fill="none" stroke="#ffcb62" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
      </svg>
      {[50,100,200,count].map((n,i)=><b key={i} style={{left:n/2+'%',bottom:cumulative(n)+'%'}}/>)}
      <input type="range" min="0" max="200" value={count} aria-label="씨앗 추첨 횟수" aria-valuetext={count+'회, '+chance+'%'}
        onChange={e=>setCount(+e.target.value)}
        onPointerMove={e=>{
          if(e.pointerType!=='mouse') return;
          const box=e.currentTarget.getBoundingClientRect();
          setCount(Math.max(0,Math.min(200,Math.round(200*(e.clientX-box.left)/box.width))));
        }}/>
    </div>
    <div className="seed-stops">{[50,100,200].map(n=><button type="button" key={n} aria-pressed={count===n} onClick={()=>setCount(n)}>
      {n}회 <strong>{cumulative(n).toFixed(2)}%</strong></button>)}</div>
    <p>그래프를 움직여 확인해 보세요. 누적 확률은 1 − 0.98<sup>추첨 횟수</sup>로 계산합니다. 몇 번을 기다려도 다음 한 번의 확률은 2%입니다.</p>
  </section>
}

function simulateSeeds() {
  let hits = 0;
  for(let i=0;i<trials;i++) if(Math.random()<seedRate) hits++;
  return hits;
}

function SeedSimulation() {
  const [hits, setHits] = useState(simulateSeeds);
  const [runs, setRuns] = useState(1);
  const diff = hits - trials * seedRate;
  return <section className="seed-panel">
    <small>03 / 확률 시뮬레이션</small>
    <h3>10,000번 뽑으면 씨앗은 몇 번 나올까?</h3>
    <p>씨앗이 나올 수 있는 차례만 10,000번 가상으로 추첨합니다. 기대 횟수는 200회지만, 무작위 추첨이므로 실행할 때마다 결과가 달라질 수 있습니다.</p>
    <div className="seed-bars" aria-live="polite">
      {[trials*seedRate,hits].map((value,i)=><div key={i}>
        {i ? '가상 추첨 '+runs+'회차' : '이론 기댓값'}<strong>{value}회 · {(100*value/trials).toFixed(2)}%</strong>
        <span><i style={{width:100*value/Math.max(300,hits)+'%'}}/></span>
      </div>)}
      <p>기댓값과의 차이　{diff>0?'+':''}{diff}회</p>
    </div>
    <button type="button" onClick={()=>{setHits(simulateSeeds());setRuns(r=>r+1)}}>10,000회 다시 추첨하기</button>
  </section>
}
function Balance(){
  const [index,set]=useState(0);
  return <>
    <div className="hd-chart">
    <div><small>01 / 햄찌가 뽑혔을 때</small><h3>점수별 우선 추첨 확률</h3>
      {levels.map(([label,value],i)=><button type="button" key={label} aria-pressed={index===i} onClick={()=>set(i)}>
        {label}<span><i style={{width:value+'%'}}/></span><b>{value}%</b></button>)}
    </div>
    <div aria-live="polite"><small>{levels[index][0]} · 우선 추첨</small><strong>{levels[index][1]}%</strong>
      <p>{['초반에는 위가 비어 있는 햄찌와 같은 단계를 자주 뽑아 합성을 익힐 기회를 줍니다.','우선 추첨 확률을 절반 아래로 낮춥니다. 다음 햄찌가 들어갈 공간을 남기는 판단이 중요해집니다.','다섯 번 중 한 번꼴로만 우선 추첨합니다. 지금 합칠지, 나중을 위해 쌓아 둘지 선택하게 됩니다.','우선 추첨을 끄고 1~4단계를 같은 확률로 뽑습니다. 이미 쌓인 햄찌와 같은 단계가 나올 수도 있습니다.'][index]}</p>
    </div>
  </div>
  <div className="hd-example" aria-live="polite">
    <h3>2단계 햄찌 한 마리만 위가 비어 있다면?</h3>
    <p>햄찌가 나올 차례에 2단계가 뽑히는 경로는 두 가지입니다. 우선 추첨에서 바로 선택되거나, 나머지 경우에 1~4단계 중 하나로 뽑힙니다.</p>
    <div><span>우선 추첨 <b>{levels[index][1]}%</b></span> + <span>균등 추첨 <b>{100-levels[index][1]}% × ¼</b></span> = <strong>{25+levels[index][1]*0.75}%</strong></div>
    <p>{levels[index][0]} 구간에서 2단계가 나올 확률입니다. 실제 합성 여부는 떨어뜨린 위치와 주변 햄찌의 움직임에 따라 달라집니다.</p>
  </div>
  </>
}

export function HamsterDesign(){
  return <article className="section hd">
    <DesignContents/>
    <section id="section-overview">
      <small>01 / UI · UX DESIGN</small><h2>어디에 떨어뜨릴지 한눈에 판단하도록</h2>
      <p>중앙은 햄찌가 쌓이는 공간으로 남겨 두고, 다음 수를 계획하는 정보는 위에, 합성 순서를 확인하는 정보는 아래에 배치했습니다. 번호를 선택하면 해당 위치가 강조됩니다.</p>
      <AnnotatedScreen name="play" notes={play} alt="다음 햄찌와 낙하 경로, 위험선, 합성 순서가 표시된 퍼즐 화면"/>
    </section>
    <section id="section-rules">
      <small>02 / GAME LOGIC</small><h2>첫 세 마리로 배우는 합성 규칙</h2>
      <p>첫 두 마리는 주황색, 세 번째는 흰색으로 고정했습니다. 첫 두 마리를 합치면 바로 다음 햄찌와 한 번 더 합칠 기회가 생깁니다.</p>
      <div className="hd-equation" aria-label="1단계 두 마리가 만나 2단계로 합성">
        <div><i/>1단계</div><span>+</span><div><i/>1단계</div><span>→</span><div><i/>2단계</div>
      </div>
      <div className="hd-rules">
        <div><h3>같은 단계가 닿으면</h3><p>손을 놓은 위치에서 햄찌가 떨어집니다. 같은 단계끼리 만나면 한 단계 커지고, 주변 햄찌와 이어서 합쳐지면 연쇄 보너스를 줍니다.</p></div>
        <div><h3>11단계 두 마리가 만나면</h3><p>더 커지는 대신 둘 다 사라집니다. 기본 66점과 연쇄 보너스를 얻고, 비워진 공간으로 위쪽 햄찌가 떨어집니다.</p></div>
        <div><h3>위험선을 넘으면</h3><p>튀어 오른 순간에 바로 끝나지 않도록, 위험선 위에 쌓인 상태가 1.6초간 이어질 때만 게임을 종료합니다.</p></div>
      </div>
    </section>
    <section id="section-balance">
      <small>03 / BALANCE DESIGN</small><h2>확률로 플레이 경험을 설계했습니다</h2>
      <p>이미 보여 준 다음 햄찌는 바꾸지 않고, 새로 뽑을 때만 점수를 반영합니다. 아래 점수 구간을 눌러 차이를 비교해 보세요.</p>
      <Balance/>
      <p>우선 추첨 대상은 위가 비어 있는 1~4단계입니다. 후보가 없으면 손에 든 햄찌와 같은 단계를 우선합니다.</p>
      <SeedCurve/>
      <SeedSimulation/>
    </section>
    <section id="section-content">
      <small>04 / CONTENT DESIGN</small><h2>한 판이 끝나도 남는 수집의 재미</h2>
      <p>점수 외에도 다음 판을 시작할 이유를 만들고 싶었습니다. 퍼즐에서 만난 햄찌가 도감과 방, 기념사진에 이어지도록 구성했습니다.</p>
      <div className="hd-loop">{loop.map(([file,title,body],i)=><div key={file}>
        <a href={asset(file)} target="_blank" rel="noopener"><img src={asset(file)} alt={title+' 원본 보기'} width="1125" height="2436"/></a>
        <h3><b>0{i+1}</b>{title}</h3><p>{body}</p></div>)}</div>
    </section>
    <section id="section-room">
      <small>05 / INTERACTION DESIGN</small><h2>햄찌를 어디에 놓을까?</h2>
      <p>‘햄찌의 하루’에서는 퍼즐의 놓기 동작을 놀이로 바꿨습니다. 캠핑장에서는 햄찌를 직접 옮기거나 가만히 밤하늘을 바라봐도 작은 변화가 생깁니다.</p>
      <AnnotatedScreen name="camp" notes={camp} alt="별빛 캠핑장의 텐트와 모닥불, 햄찌들"/>
    </section>
    <section id="section-events">
      <small>06 / MAP EVENTS</small><h2>맵마다 숨겨 둔 이벤트</h2>
      <p>맵을 바꿀 때마다 새로운 장면을 발견할 수 있도록 각 맵에 고유한 이벤트를 넣었습니다. 별빛 캠핑장에서는 밤하늘에 별똥별이 지나가고, 은하수 놀이터에서는 UFO를 탄 우주 친구가 찾아옵니다.</p>
      <AnnotatedScreen name="galaxy" notes={galaxy} alt="은하수 놀이터에서 UFO의 빛을 따라 햄찌가 떠오르고 우주 친구다! 말풍선이 나타난 모습"/>
    </section>
  </article>
}
