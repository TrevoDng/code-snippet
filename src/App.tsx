// src/App.tsx
//import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SnippetPage from './components/snippet/SnippetPage';
import './App.css';

function App() {
  return (
    <Router basename="/code-snippet">
      <div className="App">
        <Routes>
          <Route path="/" element={<SnippetPage />} />
          <Route path="/snippet" element={<SnippetPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;