import { GodDesign } from './GodDesign';
import { HamsterDesign } from './HamsterDesign';
import { ScreenshotSlides } from '../components/ScreenshotSlides';
import { ContributionGallery } from '../components/ContributionGallery';
import { operation1Contributions } from '../data/operation1Contributions';
import { youtubeId } from '../components/ProjectGallery';
import { OverviewText } from '../components/OverviewText';
import { SteamTrailer } from '../components/SteamTrailer';
import { Link, Navigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { caseStudies } from '../data/caseStudies';
import { site } from '../data/site';
import { Gallery, MediaView, Placeholder, Comparison, ComingSoon } from '../components/Media';
import { Seo } from '../components/Seo';
import { External } from './Home';
export function NotFound(){return <section className="section not-found"><Seo title="페이지를 찾을 수 없습니다 | 조정훈"/><p className="eyebrow">404 / LOST IN PLAY</p><h1>잠시 경로를<br/>벗어났습니다<span>.</span></h1><p>존재하지 않거나 공개되지 않은 프로젝트입니다.</p><Link className="button primary" to="/">홈으로 돌아가기</Link></section>}
function HamsterScreens(){
  const screens = [
    ['garden','벚꽃 정원'], ['collection','햄찌 도감'], ['maps','배경 선택'],
    ['missions','오늘의 미션'], ['camp','캠핑장'], ['photo','기념사진']
  ];
  return <div className="hamster-screens">{screens.map(([name,label])=>{
    const src = './images/hamjji/'+name+'.png';
    return <a key={name} href={src} target="_blank" rel="noopener" title={label+' 원본 보기'}>
      <img src={src} alt={label} width="1125" height="2436" decoding="async"/>
    </a>;
  })}</div>;
}
export function Project(){const {slug}=useParams();const p=projects.find(p=>p.slug===slug&&p.visible!==false);if(slug==="real-or-fake")return <Navigate to="/#projects" replace/>;if(!p)return <NotFound/>;const videoId=youtubeId(p.youtube);const videoTime=videoId?new URL(p.youtube!).searchParams.get('t')??'0':'0';const videoStart=/^\d+s?$/.test(videoTime)?Math.min(parseInt(videoTime,10),86400):0;const cases=caseStudies.filter(c=>c.projectSlug===p.slug&&c.visible!==false);const sections=p.sections.filter(s=>s.visible!==false&&(s.text||s.groups?.length||s.items?.length||s.media||s.images?.length||(s.id==='gallery'&&p.gallery.length)||(s.id==='contributions'&&(p.myContributions.length||p.teamContributions.length||p.otherContributions?.length))||(s.id==='process'&&cases.length)||(p.featured&&site.showPlaceholders)));
return <><Seo title={`${p.title} | 조정훈 게임 기획 포트폴리오`} description={p.description}/><section className="detail-hero section"><Link className="text-link" to={p.featured?"/#projects":"/#archive"}>← 프로젝트 목록</Link><div className="detail-title"><div><p className="eyebrow">{p.featured?'GAME DEVELOPMENT':'다른 프로젝트'} / {p.status||p.engine}</p><h1>{p.title}<span className="silver-dot">.</span></h1><p>{p.subtitle}</p></div><div className="actions"><External url={p.appStore}>App Store에서 보기</External><External url={p.steam}>Steam에서 보기</External><External url={p.github}>GitHub</External>{videoId&&<External url={p.youtube}>YouTube에서 보기</External>}</div></div><div className="detail-cover">{p.slug==='hamjji-hangadeuk'?<HamsterScreens/>:p.trailer?<SteamTrailer media={p.trailer} steam={p.steam}/>:videoId?<iframe key={videoId} src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&start=${videoStart}`} title={`${p.title} 플레이 영상`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>:p.cover?<MediaView media={p.cover}/>:p.screenshots?.length?<ScreenshotSlides images={p.screenshots} title={p.title}/>:p.mediaComingSoon?<ComingSoon/>:<Placeholder title={p.title}/>}</div><dl className="facts">{[['장르',p.genre],['엔진',p.engine],['플랫폼',p.platform],['상태',p.status],['개발 기간',p.period],['개발 인원',p.team],['담당 역할',p.role]].filter(([,v])=>v).map(([k,v])=><div key={k} className={p.slug==='hamjji-hangadeuk' && k==='담당 역할'?'report-role':undefined}>
  <dt>{k}</dt><dd>{v}</dd>
  {p.slug==='hamjji-hangadeuk' && k==='담당 역할' && <dd className="report-action"><Link to="/projects/hamjji-hangadeuk/report">결과 및 보고서</Link></dd>}
</div>)}</dl></section>{p.slug==="hamjji-hangadeuk"?<HamsterDesign/>:p.slug==='you-are-not-god'?<GodDesign/>:<div className="detail-body section"><aside><span className="eyebrow">CONTENTS</span><nav aria-label="프로젝트 목차">{sections.map((s,i)=><a key={s.id} href={`#section-${s.id}`} onClick={e=>{e.preventDefault();document.getElementById(`section-${s.id}`)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}><span>{String(i+1).padStart(2,'0')}</span>{s.subtitle||s.title}</a>)}</nav></aside><article>{sections.map((s,i)=><section id={`section-${s.id}`} key={s.id} className="detail-section"><p className="eyebrow">{String(i+1).padStart(2,'0')} / {s.title.toUpperCase()}</p><h2>{s.subtitle||s.title}</h2>{s.text&&(s.id==='overview'?<OverviewText text={s.text}/>:<p className="prose">{s.text}</p>)}{s.items?.length?<ul>{s.items.map(t=><li key={t}>{t}</li>)}</ul>:null}{s.groups?.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}{s.media&&<MediaView media={s.media}/>}{!!s.images?.length&&<div className="section-images"><Gallery items={s.images}/></div>}
{s.id==='contributions'?<div className="contribution-grid">{[['다른 팀원들이 담당한 작업',p.otherContributions??[]],['내가 담당한 작업',p.myContributions],['팀 공동 작업',p.teamContributions]].map(([title,items])=><div key={title as string} className={title === '내가 담당한 작업' ? 'my-contribution' : undefined}><h3>{title as string}</h3>{p.slug==='operation-1'&&title==='내가 담당한 작업'?<ContributionGallery items={operation1Contributions}/>: (items as string[]).length?<ul>{(items as string[]).map(t=><li key={t}>{t}</li>)}</ul>:<p className="muted">실제 담당 내용을 정리 중입니다.</p>}</div>)}</div>:s.id==='gallery'?<Gallery items={p.gallery}/>:s.id==='process'&&cases.length?<div className="case-studies">{cases.map(c=><div className="case-study" key={c.id}><p className="eyebrow">GAME DESIGN CASE STUDY</p><h3>{c.title}</h3><div className={c.media?'case-columns':''}><div>{c.steps.filter(t=>t.text).map((t,j)=><div className="case-step" key={j}><h4>{String(j+1).padStart(2,'0')} / {t.title}</h4><p className="prose">{t.text}</p></div>)}</div>{c.media&&<MediaView media={c.media}/>}</div>{c.before&&c.after&&<Comparison before={c.before} after={c.after}/>}</div>)}</div>:!s.text&&!s.groups?.length&&!s.items?.length&&!s.media&&!s.images?.length?<div className="empty"><span>CONTENTS IN PROGRESS</span><p>이 프로젝트의 {s.subtitle||s.title} 내용을 준비하고 있습니다.</p></div>:null}</section>)}{!sections.some(s=>s.id==='gallery')&&p.gallery.length>0&&<section className="detail-section"><h2>Media Gallery</h2><Gallery items={p.gallery}/></section>}</article></div>}<div className="section detail-end"><p>조정훈의 포트폴리오</p><Link className="button primary" to="/#projects">모든 프로젝트 보기</Link></div></>;
}






