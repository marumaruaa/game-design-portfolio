import { useEffect, useState } from 'react';
import { asset } from './Media';

export function ScreenshotSlides({ images, title }: {
  images: { src: string; alt: string }[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setTimeout(() => setIndex((index + 1) % images.length), 5000);
    return () => window.clearTimeout(timer);
  }, [index, images.length]);

  return <div className="screenshot-slides" role="group" aria-label={title + ' 스크린샷'}>
    {images.map((image, i) => <img key={image.src} src={asset(image.src)} alt={image.alt}
      aria-hidden={i !== index} className={i === index ? 'is-visible' : undefined} />)}
    <button className="slide-prev" type="button" aria-label="이전 스크린샷"
      onClick={() => setIndex((index + images.length - 1) % images.length)}>‹</button>
    <button className="slide-next" type="button" aria-label="다음 스크린샷"
      onClick={() => setIndex((index + 1) % images.length)}>›</button>
    <div className="slide-dots">{images.map((image, i) =>
      <button type="button" key={image.src} aria-label={`${i + 1}번째 스크린샷`}
        aria-current={i === index} onClick={() => setIndex(i)} />
    )}</div>
  </div>;
}
