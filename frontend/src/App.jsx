import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import './App.css';

function App() {
  // Reba niba umukoresha yinjiye (afite user_id muri localStorage)
  const isAuthenticated = localStorage.getItem('user_id') !== null;

  return (
    <Router>
      <Routes>
        {/* Niba yinjiye ajya kuri Home, niba atinjiye ajya kuri Login */}
        <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;