import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
function ReturnHome() {
  React.useEffect(() => {
    const anchor = window.location.hash.split('#')[2] || 'top';
    window.location.replace('./#' + (anchor === 'featured' ? 'projects' : anchor === 'home' ? 'top' : anchor));
  }, []);
  return null;
}
import { Project, NotFound } from './pages/Project';
import './styles/index.css';
import { HamsterReport } from './pages/HamsterReport';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><Routes><Route element={<Layout/>}><Route index element={<ReturnHome/>}/><Route path="projects/hamjji-hangadeuk/report" element={<HamsterReport/>}/><Route path="projects/:slug" element={<Project/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></HashRouter></React.StrictMode>);
