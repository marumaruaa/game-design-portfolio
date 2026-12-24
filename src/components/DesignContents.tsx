import { useEffect, useState } from 'react';

export function DesignContents({contents}:{contents:string[][]}) {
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
  }, [contents]);
  return <nav className="hd-contents" aria-label="프로젝트 목차">
    {contents.map(([id,label],i) => <button type="button" key={id}
      aria-current={active===id?'location':undefined} aria-controls={'section-'+id}
      onClick={()=>document.getElementById('section-'+id)?.scrollIntoView({
        behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
      })}><b>0{i+1}</b>{label}</button>)}
  </nav>;
}
