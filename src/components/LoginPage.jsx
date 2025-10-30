
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isSignup && !confirmPassword)) {
      setError('Please fill in all fields.');
      return;
    }
    if (isSignup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    // Simulate login/signup
    setTimeout(() => {
      navigate('/onboarding');
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-300 to-blue-950 px-4 py-6 sm:py-0">
      <div className="bg-black/40 p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-white">
          {isSignup ? 'Create your account' : 'Sign in to your account'}
        </h2>
        <p className="text-center text-sm sm:text-base text-white mb-6">
          {isSignup ? 'Sign up to get started with AutoInsta Agent' : 'Welcome back! Please login to continue.'}
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white mb-1 font-semibold">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg border text-white placeholder:text-gray-200 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoFocus
              required
            />
          </div>
          <div>
            <label className="block text-white mb-1 font-semibold">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-3 rounded-lg border text-white border-gray-200 r placeholder:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          {isSignup && (
            <div>
              <label className="block text-white mb-1">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <button
            type="submit"
            className="w-full bg-primary text-white font-semibold bg-blue-300 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all mt-2"
          >
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>
        <div className="mt-6 text-center text-white">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <button
            className="ml-2 text-primary font-semibold hover:underline"
            onClick={() => {
              setIsSignup(s => !s);
              setError('');
              setPassword('');
              setConfirmPassword('');
            }}
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}
