// src/pages/InviteAcceptPage.jsx
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const InviteAcceptPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    // Store the token for use after login
    localStorage.setItem('pendingInviteToken', token);

    // Redirect to login (with optional hint)
    navigate('/login?redirect=invite');
  }, [token, navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center space-y-6">
        <Loader2 className="w-12 h-12 animate-spin text-black mx-auto" />
        <h2 className="text-2xl font-bold text-gray-900">
          Preparing your invitation...
        </h2>
        <p className="text-lg text-gray-600 max-w-md">
          Redirecting you to log in or sign up to join the project.
        </p>
      </div>
    </div>
  );
};

export default InviteAcceptPage;