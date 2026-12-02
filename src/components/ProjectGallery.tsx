import { ScreenshotSlides } from './ScreenshotSlides';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/types';
import { asset, MediaView, Placeholder, ComingSoon } from './Media';

export function youtubeId(value = ''): string | null {
  try {
    const url = new URL(value);
    if (!['https:', 'http:'].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    let id: string | null = null;
    if (host === 'youtu.be') id = url.pathname.split('/')[1];
    else if (['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      const parts = url.pathname.split('/');
      id = parts[1] === 'watch' ? url.searchParams.get('v') : ['embed', 'shorts', 'live'].includes(parts[1]) ? parts[2] : null;
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}

function Thumbnail({ project, id }: { project: Project; id: string | null }) {
  const custom = project.thumbnail || (project.cover?.type === 'image' ? project.cover.src : '');
  const fallback = id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '';
  const [src, setSrc] = useState(custom ? asset(custom) : fallback);
  useEffect(() => setSrc(custom ? asset(custom) : fallback), [custom, fallback]);
  if (src) return <img src={src} alt={`${project.title} 썸네일`} loading="lazy" decoding="async" onError={() => setSrc(src !== fallback ? fallback : '')} />;
  if (project.mediaComingSoon && !project.cover) return <ComingSoon/>;
  return project.cover && !id && !custom ? <MediaView media={project.cover} /> : <Placeholder title={project.title} compact />;
}

export function ProjectGallery({ items }: { items: Project[] }) {
  const [selected, setSelected] = useState<{ title: string; id: string; start: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!selected) return;
    const focused = document.activeElement as HTMLElement | null;
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';
    return () => { element?.close(); document.body.style.overflow = overflow; focused?.focus(); };
  }, [selected]);

  return <>
    <div className="project-grid video-project-grid">
      {items.map((project, index) => {
        const id = youtubeId(project.youtube);
        const time = id ? new URL(project.youtube!).searchParams.get('t') ?? '0' : '0';
        const start = /^\d+s?$/.test(time) ? Math.min(parseInt(time, 10), 86400) : 0;
        const visual = <><Thumbnail key={`${project.slug}-${project.youtube}-${project.thumbnail}`} project={project} id={id} />{project.status && <span className="status">{project.status}</span>}{id && <span className="video-play" aria-hidden="true">▶</span>}</>;
        const info = <div className="card-info"><p className="eyebrow">PROJECT / {String(index + 2).padStart(2, '0')}{project.year && ` · ${project.year}`}</p><h3>{project.title}<span>↗</span></h3><p>{project.description}</p><div className="tags">{project.genre && <span>{project.genre}</span>}{project.engine && <span>{project.engine}</span>}</div></div>;
        if (project.screenshots?.length) return <article className="project-card" key={project.slug}>
          <div className="card-media">
            <ScreenshotSlides images={project.screenshots} title={project.title} />
            {project.status && <span className="status">{project.status}</span>}
          </div>
          <Link to={`/projects/${project.slug}`}>{info}</Link>
        </article>;
        return id ? <article className="project-card video-project" key={project.slug}>
          <button className="card-media video-trigger" onClick={() => setSelected({ title: project.title, id, start })} aria-label={`${project.title} 영상 재생`}>{visual}</button>
          {info}
          <div className="video-card-actions"><Link className="text-link" to={`/projects/${project.slug}`}>프로젝트 상세 ↗</Link><a className="button secondary" href={`https://www.youtube.com/watch?v=${id}&t=${start}s`} target="_blank" rel="noreferrer">YouTube에서 보기 ↗</a></div>
        </article> : <Link className="project-card" key={project.slug} to={`/projects/${project.slug}`}><div className="card-media">{visual}</div>{info}</Link>;
      })}
    </div>
    <dialog ref={dialog} className="video-dialog" aria-labelledby="video-dialog-title" onCancel={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) setSelected(null); }}>
      <div className="video-dialog-header"><h2 id="video-dialog-title">{selected?.title}</h2><button onClick={() => setSelected(null)} aria-label="영상 닫기">닫기 ×</button></div>
      {selected && <><iframe key={selected.id} src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&rel=0&start=${selected.start}`} title={`${selected.title} 플레이 영상`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /><div className="video-dialog-footer"><p>영상이 재생되지 않으면 YouTube에서 확인해 주세요.</p><a className="button secondary" href={`https://www.youtube.com/watch?v=${selected.id}&t=${selected.start}s`} target="_blank" rel="noreferrer">YouTube에서 보기 ↗</a></div></>}
    </dialog>
  </>;
}

