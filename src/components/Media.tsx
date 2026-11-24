import { useEffect, useRef, useState } from 'react';
import type { Media } from '../data/types';
export const asset = (path: string) => /^(https?:|data:|blob:)/.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//,'')}`;
export function Placeholder({title='MEDIA',compact=false}:{title?:string;compact?:boolean}) {
  return <div className={`placeholder ${compact?'compact':''}`} role="img" aria-label={`${title} 미디어 준비 중`}><div className="orbital"/><div className="cross c1">+</div><div className="cross c2">+</div><span className="visual-code">PROJECT ARCHIVE / {title.endsWith('2')?'02':'01'}</span><div className="visual-title">{title.startsWith('OPERATION')?<>OPERATION<span>{title.slice(-1).padStart(2,'0')}</span></>:title}</div><span className="visual-foot">미디어 준비 중 <i/> CONCEPT PLACEHOLDER</span></div>;
}
export function MediaView({media,hero=false}:{media:Media;hero?:boolean}) {
  const [failed,setFailed]=useState(false);
  useEffect(()=>setFailed(false),[media.src]);
  const [reduceMotion,setReduceMotion]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{const query=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduceMotion(query.matches);query.addEventListener('change',update);return ()=>query.removeEventListener('change',update)},[]);
  if(failed) return <Placeholder title="미디어를 불러올 수 없습니다" compact/>;
  if(media.type==='youtube') {
    const match=media.src.match(/(?:youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/);
    const id=match?.[1] ?? (/^[\w-]{11}$/.test(media.src)?media.src:'');
    return id?<iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={media.alt} loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/>:<p className="empty">올바른 YouTube 주소를 입력해 주세요.</p>;
  }
  return media.type==='video'?<video key={`${media.src}-${reduceMotion}`} src={asset(media.src)} poster={media.poster?asset(media.poster):undefined} controls={!hero} autoPlay={hero&&!reduceMotion} muted={hero} loop={hero&&!reduceMotion} playsInline preload="metadata" aria-label={media.alt} onError={()=>setFailed(true)}/>:<img src={asset(media.src)} alt={media.alt} loading={hero?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>;
}
export function Gallery({items}:{items:Media[]}) {
  const [index,setIndex]=useState<number|null>(null); const dialog=useRef<HTMLDialogElement>(null);
  const images=items.filter(m=>m.type==='image');
  useEffect(()=>{if(index===null)return; const d=dialog.current; const focused=document.activeElement as HTMLElement; d?.showModal(); const old=document.body.style.overflow; document.body.style.overflow='hidden'; return ()=>{d?.close();document.body.style.overflow=old;focused?.focus();};},[index===null]);
  const step=(n:number)=>setIndex(v=>v===null?null:(v+n+images.length)%images.length);
  if(!items.length)return <Placeholder title="SCREENSHOTS" compact/>;
  return <><div className="gallery">{items.map((m,i)=><figure key={`${m.src}-${i}`}>{m.type==='image'?<button className="gallery-trigger" aria-label={`${m.alt} 확대`} onClick={()=>setIndex(images.indexOf(m))}><MediaView media={m}/><span>확대 보기 ↗</span></button>:<MediaView media={m}/>}<figcaption>{m.caption||m.alt}</figcaption></figure>)}</div><dialog ref={dialog} className="lightbox" aria-label="이미지 갤러리" onCancel={()=>setIndex(null)} onClick={e=>{if(e.target===e.currentTarget)setIndex(null)}} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}><button className="close" onClick={()=>setIndex(null)} aria-label="갤러리 닫기">닫기 ×</button>{index!==null&&<><MediaView media={images[index]}/><div className="lightbox-controls"><button onClick={()=>step(-1)} aria-label="이전 이미지">←</button><p>{images[index].alt} · {index+1} / {images.length}</p><button onClick={()=>step(1)} aria-label="다음 이미지">→</button></div></>}</dialog></>;
}
export function Comparison({before,after}:{before:Media;after:Media}) {
  const [value,setValue]=useState(50);
  return <div className="comparison-wrap"><div className="comparison"><MediaView media={after}/><div className="before" style={{clipPath:`inset(0 ${100-value}% 0 0)`}}><MediaView media={before}/></div><div className="divider" style={{left:`${value}%`}}/><span className="before-label">BEFORE</span><span className="after-label">AFTER</span></div><label>개선 전후 비교 <input type="range" min="0" max="100" value={value} onChange={e=>setValue(Number(e.target.value))} aria-label="개선 전 이미지 표시 비율"/></label></div>;
}

export function ComingSoon(){return <div className="media-coming-soon" role="status">Coming Soon</div>;}
