import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/register';
import Home from './pages/home';
import './App.css';

function App() {
  const isAuthenticated = localStorage.getItem('user_id') !== null;

  return (
    <Router>
      <Routes>
        {/* Iyo winjiye (user_id ibonetse), ujya kuri Home */}
        <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Niba ushaka route ya /home na yo */}
        <Route path="/home" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;