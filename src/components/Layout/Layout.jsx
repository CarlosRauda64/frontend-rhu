import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import Navbar from '../Navbar/Navbar';
import { isAuthenticated } from '../../features/Auth/services/authService';

export default function Layout({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  );
}
