import { useId, useState } from 'react';
import type { ContributionMaterial } from '../data/operation1Contributions';
import { Comparison, Gallery } from './Media';

function MaterialPanel({ item }: { item: ContributionMaterial }) {
  const media = item.media.filter(m => m.src.trim());
  const images = [item.before, item.after].filter(
    (m): m is NonNullable<typeof m> => !!m?.src.trim()
  );
  return <div className="contribution-materials">
    {item.before?.src && item.after?.src && <Comparison before={item.before} after={item.after}/>}
    {!!images.length && <Gallery items={images}/>}
    {!!media.length && <Gallery items={media}/>}
    {!images.length && !media.length && <div className="contribution-placeholder">
      <span aria-hidden="true">▧</span><p>{item.title}</p><small>자료 준비 중</small>
    </div>}
    <p className="contribution-caption">{item.title}</p>
    {item.description.trim() && <p className="prose">{item.description}</p>}
  </div>;
}

export function ContributionGallery({ items }: { items: ContributionMaterial[] }) {
  const [selected, setSelected] = useState<number | null>(items.length ? 0 : null);
  const id = useId();
  return <div className="contribution-browser">
    <div className="contribution-list">
      {items.map((item, index) => <button key={item.title}
        id={`${id}-button-${index}`} className="contribution-toggle"
        aria-expanded={selected === index} aria-controls={`${id}-panel`}
        onClick={() => setSelected(value => value === index ? null : index)}>
        <span className="contribution-icon" aria-hidden="true">{item.media.some(m => m.type !== 'image') ? '▶' : '▧'}</span>
        <span className="contribution-label">{item.title}</span>
        <span className="contribution-chevron" aria-hidden="true">{selected === index ? '⌄' : '›'}</span>
      </button>)}
    </div>
    <div id={`${id}-panel`} role="region" hidden={selected === null}
      aria-labelledby={selected === null ? undefined : `${id}-button-${selected}`}>
      {selected !== null && items[selected] && <MaterialPanel key={selected} item={items[selected]}/>}
    </div>
  </div>;
}
