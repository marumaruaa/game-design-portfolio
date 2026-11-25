import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';
export function Layout(){
 const [open,setOpen]=useState(false);const location=useLocation();
 useEffect(()=>{setOpen(false);requestAnimationFrame(()=>{const id=location.hash.slice(1);if(id)document.getElementById(id)?.scrollIntoView();else window.scrollTo(0,0);});},[location]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:0.07});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));return ()=>observer.disconnect()},[location.pathname]);
 return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus();document.getElementById('main')?.scrollIntoView()}}>본문으로 건너뛰기</a><header className="header"><Link to="/" className="brand" aria-label="조정훈 홈">JH<span className="brand-dot">.</span><span className="brand-description">CHO JUNG HUN<br/><small>GAME DESIGNER</small></span></Link><button className="menu-toggle" aria-label={open?'메뉴 닫기':'메뉴 열기'} aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'닫기 ×':'메뉴 ☰'}</button><nav id="navigation" className={open?'open':''} onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);(document.querySelector('.menu-toggle') as HTMLElement)?.focus()}}}><Link to="/#home">Home</Link><Link to="/#featured">Projects</Link><Link to="/#about">About</Link></nav></header><main id="main" tabIndex={-1}><Outlet/></main><footer><Link to="/">{profile.englishName}<span>GAME DESIGN PORTFOLIO</span></Link><p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p><button onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>BACK TO TOP ↑</button></footer></>;
}


