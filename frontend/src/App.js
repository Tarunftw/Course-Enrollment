import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CourseCatalog from './components/CourseCatalog';
import StudentDashboard from './components/StudentDashboard';
import './App.css';

function App() {
  // Simple user simulation - in real app, this would come from authentication
  const [currentUser] = useState('user123');

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Course Enrollment Platform</h1>
          <nav>
            <Link to="/" className="nav-link">Course Catalog</Link>
            <Link to="/dashboard" className="nav-link">My Dashboard</Link>
          </nav>
        </header>

        <main className="App-main">
          <Routes>
            <Route path="/" element={<CourseCatalog userId={currentUser} />} />
            <Route path="/dashboard" element={<StudentDashboard userId={currentUser} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;