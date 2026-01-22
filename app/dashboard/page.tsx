'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('jwt_token');

    if (!token) {
      // No token → redirect to Laravel login
      window.location.href = 'http://localhost:8000/login';
    } else {
      // Token exists → show content
      setCheckingAuth(false);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('jwt_token');
    window.location.href = 'http://localhost:8000/login';
  };

  // While checking auth, render nothing (or a spinner)
  if (checkingAuth) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-2xl w-full text-center">
        

        {/* Title */}
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          PPDO Dashboard
        </h1>
        
        <p className="text-gray-600 mb-8 text-lg">
          Provincial Planning and Development Office
        </p>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Welcome Message */}
        <div className="mb-8">
          <p className="text-gray-700 text-lg">
            Welcome to your dashboard
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Manage your projects and planning activities
          </p>
        </div>

        {/* Logout Button */}
        <button 
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition duration-200"
        >
          Logout
        </button>

        {/* Quote Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 italic">
            "Building a better tomorrow for Tarlac, one system at a time."
          </p>
          <p className="text-xs text-gray-400 mt-2">
            — Gov. Christian Yap
          </p>
        </div>
      </div>
    </div>
  );
}