import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { HistoryPage } from './pages/HistoryPage';
import { Navbar } from './components/layout/Navbar';
import { ToastProvider } from './components/ui/toast';

function App() {
  return (
    <Router>
      <ToastProvider>
        <div className="min-h-screen bg-black text-zinc-100 font-sans">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </div>
      </ToastProvider>
    </Router>
  );
}

export default App;
