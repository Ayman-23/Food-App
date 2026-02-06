import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Header.css';

export default function Header() {
  const [user, setUser] = useState(null);

  // On component mount, check if user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <header className="header">
      <h1 className="logo">Daizy's</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>

        {!user && <Link to="/login">Login</Link>}

        {user && (
          <>
            <span style={{ marginRight: '10px' }}>Hello, {user.username}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </nav>
    </header>
  );
}
