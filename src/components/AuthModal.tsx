
import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, loginWithOTP, register, sendOTP } = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'phone' | 'otp' | 'admin'>('login');
  const [form, setForm] = useState({ email: '', password: '', name: '', phone: '', otp: '', adminEmail: '', adminPassword: '' });
  const [tab, setTab] = useState<'login' | 'register' | 'phone' | 'admin'>('login');
  const [otpError, setOtpError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setMode('login');
      setForm({ email: '', password: '', name: '', phone: '', otp: '', adminEmail: '', adminPassword: '' });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSendOTP = async () => {
    setOtpError(null);
    if (!form.phone || !/^\+91\d{10}$/.test(form.phone)) {
      setOtpError('Enter a valid Indian phone number in +91XXXXXXXXXX format.');
      return;
    }
    try {
      const ok = await sendOTP(form.phone);
      if (ok) {
        setMode('otp');
        setOtpError(null);
      } else {
        setOtpError('Failed to send OTP. Please check your phone number format, Recaptcha, and Firebase configuration. See browser console for details.');
      }
    } catch (err: any) {
      console.error('sendOTP error', err);
      setOtpError('Failed to send OTP. ' + (err?.message || 'See browser console for details.'));
    }
  };

  const handleOTPVerify = async () => {
    if (!form.otp || !form.phone) return;
    try {
      const ok = await loginWithOTP(form.phone, form.otp);
      if (ok) onClose(); else alert('Invalid OTP');
    } catch (err) {
      console.error('OTP verify error', err);
      alert('OTP verification failed. See console.');
    }
  };

  const handleEmailLogin = async () => {
    if (!form.email || !form.password) return;
    try {
      const ok = await login(form.email, form.password);
      if (ok) onClose(); else alert('Invalid credentials');
    } catch (err) {
      console.error('email login error', err);
      alert('Login failed. See console.');
    }
  };

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) return alert('Provide name, email, and password');
    try {
      const ok = await register({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      if (ok) { alert('Registered! Please login.'); setTab('login'); setMode('login'); } else alert('Registration failed');
    } catch (err) {
      console.error('register error', err);
      alert('Registration failed. See console.');
    }
  };

  const handleAdminLogin = async () => {
    if (!form.adminEmail || !form.adminPassword) return;
    try {
      const ok = await login(form.adminEmail, form.adminPassword, 'admin');
      if (ok) onClose(); else alert('Invalid admin credentials');
    } catch (err) {
      console.error('admin login error', err);
      alert('Admin login failed. See console.');
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex justify-end items-start transition-all duration-300 ${isOpen ? '' : 'pointer-events-none'}`}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40" onClick={onClose} />

      {/* Slide-in panel */}
      <aside className={`relative h-full w-full max-w-md transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} style={{ boxShadow: '0 0 40px 0 rgba(0,0,0,0.2)' }}>
        <div className="h-full bg-white dark:bg-slate-900 shadow-2xl overflow-y-auto rounded-l-2xl">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-amber-200">
                {tab === 'login' ? 'Sign in' : tab === 'register' ? 'Create account' : tab === 'phone' ? 'Phone Registration (OTP)' : 'Admin Login'}
              </h2>
              <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 shadow"><X className="w-5 h-5" /></button>
            </div>

            <div id="recaptcha-container" />
            {otpError && (
              <div className="text-red-500 text-sm mt-2">{otpError}</div>
            )}

            <div className="mb-4 flex gap-2">
              <button onClick={() => { setTab('login'); setMode('login'); }} className={`flex-1 py-2 rounded ${tab === 'login' ? 'bg-amber-500 text-white' : 'bg-gray-100 dark:bg-slate-800'}`}>Login</button>
              <button onClick={() => { setTab('register'); setMode('register'); }} className={`flex-1 py-2 rounded ${tab === 'register' ? 'bg-green-600 text-white' : 'bg-gray-100 dark:bg-slate-800'}`}>Email Registration</button>
              <button onClick={() => { setTab('phone'); setMode('phone'); }} className={`flex-1 py-2 rounded ${tab === 'phone' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-slate-800'}`}>Phone Registration (OTP)</button>
              <button onClick={() => { setTab('admin'); setMode('admin'); }} className={`py-2 rounded ${tab === 'admin' ? 'bg-red-600 text-white' : 'bg-gray-100 dark:bg-slate-800'}`}>Admin</button>
            </div>

            {/* Login Tab */}
            {tab === 'login' && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full py-2 border rounded" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Password</label>
                  <input name="password" type="password" value={form.password} onChange={handleChange} className="w-full py-2 border rounded" />
                </div>
                <button onClick={handleEmailLogin} className="w-full py-2 bg-amber-500 text-white rounded">Sign in</button>
              </div>
            )}

            {/* Email Registration Tab */}
            {tab === 'register' && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Full name</label>
                  <input name="name" value={form.name} onChange={handleChange} className="w-full py-2 border rounded" />
                </div>
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Email address</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full py-2 border rounded" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Password</label>
                  <input name="password" type="password" value={form.password} onChange={handleChange} className="w-full py-2 border rounded" />
                </div>
                <button onClick={handleRegister} className="w-full py-2 bg-green-600 text-white rounded">Create Account</button>
              </div>
            )}

            {/* Phone Registration Tab */}
            {tab === 'phone' && mode === 'phone' && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Full name</label>
                  <input name="name" value={form.name} onChange={handleChange} className="w-full py-2 border rounded" />
                </div>
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Phone (India, +91XXXXXXXXXX)</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} className="w-full py-2 border rounded" placeholder="+91XXXXXXXXXX" pattern="^\+91\d{10}$" />
                  <span className="text-xs text-gray-500">Example: +91 9515855625</span>
                </div>
                <button onClick={handleSendOTP} className="w-full py-2 bg-blue-600 text-white rounded">Send OTP</button>
              </div>
            )}

            {/* OTP Verification Tab */}
            {mode === 'otp' && tab === 'phone' && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} className="w-full py-2 border rounded" placeholder="+91XXXXXXXXXX" />
                </div>
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">OTP</label>
                  <input name="otp" value={form.otp} onChange={handleChange} className="w-full py-2 border rounded" placeholder="Enter OTP" />
                </div>
                <button onClick={handleOTPVerify} className="w-full py-2 bg-amber-500 text-white rounded">Verify OTP</button>
              </div>
            )}

            {/* Admin Login Tab */}
            {tab === 'admin' && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Admin Email</label>
                  <input name="adminEmail" type="email" value={form.adminEmail} onChange={handleChange} className="w-full py-2 border rounded" placeholder="admin@email.com" />
                </div>
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-300">Admin Password</label>
                  <input name="adminPassword" type="password" value={form.adminPassword} onChange={handleChange} className="w-full py-2 border rounded" />
                </div>
                <button onClick={handleAdminLogin} className="w-full py-2 bg-red-600 text-white rounded">Admin Sign In</button>
              </div>
            )}

          </div>
        </div>
      </aside>
    </div>
  );
};

export default AuthModal;


