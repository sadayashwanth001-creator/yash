import { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export default function App() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('medivault_user');
    if (stored) setUsername(stored);
  }, []);

  const handleLogin = (user: string) => {
    localStorage.setItem('medivault_user', user);
    setUsername(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('medivault_user');
    setUsername(null);
  };

  if (!username) {
    return <Login onLogin={handleLogin} />;
  }

  return <Dashboard username={username} onLogout={handleLogout} />;
}
