import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Project, NotFound } from './pages/Project';
import './styles/index.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="projects/:slug" element={<Project/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></HashRouter></React.StrictMode>);
