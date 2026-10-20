import { useEffect, useRef, useState } from 'react';
import type Hls from 'hls.js';
import type { Media } from '../data/types';

export function SteamTrailer({media,steam}:{media:Media;steam:string}) {
  const ref=useRef<HTMLVideoElement>(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const video=ref.current!;
    let player:Hls|undefined;
    let cancelled=false;
    setFailed(false);
    if(video.canPlayType('application/vnd.apple.mpegurl')) video.src=media.src;
    else import('hls.js').then(({default:Hls})=>{
      if(cancelled)return;
      if(!Hls.isSupported()){setFailed(true);return;}
      player=new Hls();
      player.on(Hls.Events.ERROR,(_event,data)=>{if(data.fatal){setFailed(true);player?.destroy();}});
      player.loadSource(media.src);
      player.attachMedia(video);
    }).catch(()=>{if(!cancelled)setFailed(true)});
    return ()=>{cancelled=true;player?.destroy();video.removeAttribute('src');video.load();};
  },[media.src]);
  return <div className="steam-trailer"><video ref={ref} controls playsInline preload="metadata" poster={media.poster} aria-label={media.alt} onError={()=>setFailed(true)}/><div className="trailer-caption"><span>{failed?'영상을 불러오지 못했습니다. Steam에서 시청해 주세요.':'OPERATION 1 · CINEMATIC TRAILER'}</span><a href={steam} target="_blank" rel="noreferrer">Steam에서 보기 ↗</a></div></div>;
}
