import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

export function Layout(){
 const location=useLocation();
 useEffect(()=>{requestAnimationFrame(()=>{const id=location.hash.slice(1);if(id)document.getElementById(id)?.scrollIntoView();else window.scrollTo(0,0);});},[location]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:0.07});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));return ()=>observer.disconnect()},[location.pathname]);
 return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus();document.getElementById('main')?.scrollIntoView()}}>본문으로 건너뛰기</a>
  <header className="studio-header">
    <a href="./" className="studio-logo"><img src="./bot.svg" alt=""/><span>JUNG HUN<b>.</b></span></a>
    <nav aria-label="포트폴리오">
      <a href="./#projects">프로젝트</a><a href="./#skills">기술 경험</a>
      <a href="./#experience">경험</a><a href="./#certificates">자격증</a>
    </nav>
    <a className="studio-mail" href="./#contact">연락하기　↗</a>
  </header>
  <main id="main" tabIndex={-1}><Outlet/></main>
  <footer className="studio-footer">© {new Date().getFullYear()} Cho Jung Hun
    <button onClick={()=>window.scrollTo({top:0})}>맨 위로 ↑</button>
  </footer></>;
}
