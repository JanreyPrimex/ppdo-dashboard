'use client'; // Must be at the very top for client-side code

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Landing() {
  const router = useRouter();

  useEffect(() => {
    // Get token from URL query
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      // Save token to localStorage
      localStorage.setItem('jwt_token', token);

      // Redirect to dashboard
      router.replace('/dashboard');
    } else {
      // If no token, maybe redirect to login or show message
      router.replace('/login'); // or wherever your login page is
    }
  }, []);

  return <p>Loading...</p>;
}
