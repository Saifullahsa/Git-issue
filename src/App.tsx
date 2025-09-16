import React from 'react';
import logo from './logo.svg';
import './App.css';
import Git_issue from './Page/Git_issue';
import IssueList from './Page/Issue'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Git_issue />} />
        <Route path="/issues" element={<IssueList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
