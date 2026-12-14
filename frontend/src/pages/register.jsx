import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Banza wuzuze ibintu byose!");
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, name: username })
      });
      const data = await response.json();

      if (response.ok) {
        alert("Kwiyandikisha byagenze neza! Ubu ushobora kwinjira.");
        navigate('/login');
      } else {
        alert("Ikibazo: " + (data.error || "Ntibyakunze"));
      }
    } catch (error) {
      alert("Server ntibashije kuboneka.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Judy.</h1>
        <form onSubmit={handleRegister}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">Sign Up</button>
        </form>
        <p>Have an account? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}
export default Register;