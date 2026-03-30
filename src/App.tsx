import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LeadershipApp from './LeadershipApp';
import Home from './pages/Home';
import Modules from './pages/Modules';
import ModuleDetail from './pages/ModuleDetail';
import About from './pages/About';
import Apply from './pages/Apply';
import Impact from './pages/Impact';
import PilotProgram from './pages/PilotProgram';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LeadershipApp />}>
          <Route index element={<Home />} />
          <Route path="modules" element={<Modules />} />
          <Route path="modules/:id" element={<ModuleDetail />} />
          <Route path="about" element={<About />} />
          <Route path="apply" element={<Apply />} />
          <Route path="impact" element={<Impact />} />
          <Route path="pilot-program" element={<PilotProgram />} />
        </Route>
      </Routes>
      <Toaster position="top-center" expand={true} richColors />
    </BrowserRouter>
  );
}

export default App;