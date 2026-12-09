import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router";
import Search from './pages/Search.tsx';
import Metagames from './pages/Metagame.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Search />} />
        <Route path="/metagame/:metagameId" element={<Metagames />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
