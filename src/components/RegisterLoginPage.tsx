import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const RegisterLoginPage: React.FC = () => {
  const { login, loginWithOTP, register, sendOTP } = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'otp'>('login');
  const [form, setForm] = useState({
    name: '',
    identifier: '', // email or phone
    password: '',
    otp: ''
  });
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Clean up phone input: remove spaces, dashes, etc.
  const cleanIdentifier = form.identifier.replace(/\s|-/g, '');
  const isEmail = cleanIdentifier.includes('@');
  // Strict E.164: +91XXXXXXXXXX (no spaces, 10 digits for India)
  const isPhone = !isEmail && /^\+91\d{10}$/.test(cleanIdentifier);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage('');
  };

  const handleRegister = async () => {
    setLoading(true);
    setMessage('');
    if (isEmail) {
      if (!form.name || !cleanIdentifier || !form.password) {
        setMessage('Please fill all fields.');
        setLoading(false);
        return;
      }
      const success = await register({
        name: form.name,
        email: cleanIdentifier,
        password: form.password
      });
      if (success) {
        setMessage('Registration successful! Check your email for verification.');
        setMode('login');
        setForm({ name: '', identifier: '', password: '', otp: '' });
      } else {
        setMessage('Registration failed. Email may already be in use or invalid.');
      }
    } else if (isPhone) {
      if (!form.name || !cleanIdentifier) {
        setMessage('Please enter your name and phone.');
        setLoading(false);
        return;
      }
      const sent = await sendOTP(cleanIdentifier);
      if (sent) {
        setOtpSent(true);
        setMode('otp');
        setMessage('OTP sent to your phone.');
      } else {
        setMessage('Failed to send OTP. Check phone format (+91XXXXXXXXXX, no spaces).');
      }
    } else {
      setMessage('Enter a valid email or phone (+91XXXXXXXXXX, no spaces).');
    }
    setLoading(false);
  };

  const handleLogin = async () => {
    setLoading(true);
    setMessage('');
    if (isEmail) {
      if (!cleanIdentifier || !form.password) {
        setMessage('Please enter email and password.');
        setLoading(false);
        return;
      }
      const success = await login(cleanIdentifier, form.password);
      if (success) {
        setMessage('Login successful!');
        setForm({ name: '', identifier: '', password: '', otp: '' });
      } else {
        setMessage('Invalid credentials.');
      }
    } else if (isPhone) {
      if (!cleanIdentifier) {
        setMessage('Please enter your phone.');
        setLoading(false);
        return;
      }
      const sent = await sendOTP(cleanIdentifier);
      if (sent) {
        setOtpSent(true);
        setMode('otp');
        setMessage('OTP sent to your phone.');
      } else {
        setMessage('Failed to send OTP. Check phone format (+91XXXXXXXXXX, no spaces).');
      }
    } else {
      setMessage('Enter a valid email or phone (+91XXXXXXXXXX, no spaces).');
    }
    setLoading(false);
  };

  const handleOTPLogin = async () => {
    setLoading(true);
    setMessage('');
    if (!form.identifier || !form.otp) {
      setMessage('Enter phone and OTP.');
      setLoading(false);
      return;
    }
    const success = await loginWithOTP(form.identifier, form.otp);
    if (success) {
      setMessage('Login successful!');
      setForm({ name: '', identifier: '', password: '', otp: '' });
      setMode('login');
      setOtpSent(false);
    } else {
      setMessage('Invalid OTP.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-100 to-orange-100 dark:from-slate-900 dark:to-slate-800">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-amber-700 dark:text-amber-200 mb-6">
          {mode === 'register' ? 'Create Account' : mode === 'login' ? 'Login' : 'OTP Verification'}
        </h2>
        <div className="flex justify-center mb-6 gap-4">
          <button
            className={`px-4 py-2 rounded-lg font-bold transition-all ${mode === 'login' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-900 dark:bg-slate-800 dark:text-white'}`}
            onClick={() => { setMode('login'); setOtpSent(false); setMessage(''); }}
          >Login</button>
          <button
            className={`px-4 py-2 rounded-lg font-bold transition-all ${mode === 'register' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-900 dark:bg-slate-800 dark:text-white'}`}
            onClick={() => { setMode('register'); setOtpSent(false); setMessage(''); }}
          >Register</button>
        </div>
        {message && <div className="mb-4 text-center text-sm font-medium text-red-600 dark:text-red-400">{message}</div>}
        {mode === 'register' && (
          <>
            <input
              className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 bg-white text-gray-900 dark:bg-slate-800 dark:text-white"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              disabled={loading}
            />
          </>
        )}
        {(mode === 'register' || mode === 'login') && (
          <input
            className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 bg-white text-gray-900 dark:bg-slate-800 dark:text-white"
            name="identifier"
            placeholder="Email or Phone (+91XXXXXXXXXX)"
            value={form.identifier}
            onChange={handleChange}
            disabled={loading}
          />
        )}
        {/* Password only for email */}
        {(mode === 'register' || mode === 'login') && isEmail && (
          <input
            className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 bg-white text-gray-900 dark:bg-slate-800 dark:text-white"
            name="password"
            type="password"
            placeholder="Password (min 6 chars)"
            value={form.password}
            onChange={handleChange}
            disabled={loading}
          />
        )}
        {/* OTP input for phone */}
        {mode === 'otp' && (
          <input
            className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-400 bg-white text-gray-900 dark:bg-slate-800 dark:text-white"
            name="otp"
            placeholder="Enter OTP"
            value={form.otp}
            onChange={handleChange}
            disabled={loading}
          />
        )}
        {/* Recaptcha container for Firebase phone OTP */}
        <div id="recaptcha-container" />
        <button
          className="w-full py-2 mt-2 rounded-lg font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg hover:shadow-xl transition-all"
          onClick={
            mode === 'register' ? handleRegister :
            mode === 'login' ? handleLogin :
            handleOTPLogin
          }
          disabled={loading}
        >
          {loading ? 'Please wait...' :
            mode === 'register' ? (isPhone ? (otpSent ? 'Verify OTP' : 'Register with OTP') : 'Create Account') :
            mode === 'login' ? (isPhone ? (otpSent ? 'Verify OTP' : 'Login with OTP') : 'Login') :
            'Verify OTP'}
        </button>
        {(mode === 'login' || mode === 'register') && isPhone && !otpSent && (
          <button
            className="w-full py-2 mt-3 rounded-lg font-bold bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 transition-all"
            onClick={async () => {
              setLoading(true);
              setMessage('');
              // Validate phone format strictly before sending OTP
              if (!/^\+91\d{10}$/.test(cleanIdentifier)) {
                setMessage('Invalid phone format. Use +91XXXXXXXXXX (10 digits, no spaces).');
                setLoading(false);
                return;
              }
              const sent = await sendOTP(cleanIdentifier);
              if (sent) {
                setOtpSent(true);
                setMode('otp');
                setMessage('OTP sent to your phone.');
              } else {
                setMessage('Failed to send OTP. Check phone format (+91XXXXXXXXXX, no spaces).');
              }
              setLoading(false);
            }}
            disabled={loading}
          >
            Send OTP
          </button>
        )}
      </div>
    </div>
  );
};
