import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, AlertCircle, Shield } from 'lucide-react';
import { pageTransition, fadeSlideUp, hoverLift } from '../animations/variants';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/rolePermissions';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState(ROLES.DOCTOR);
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }
        setError('');

        // Mock authentication
        const userData = {
            id: 'mock-user-123',
            name: email.split('@')[0],
            role: role
        };

        login(userData);

        setTimeout(() => {
            if (role === ROLES.DOCTOR) {
                navigate('/doctor-dashboard');
            } else {
                navigate('/parent-dashboard');
            }
        }, 600);
    };

    return (
        <motion.div
            className="min-h-screen bg-slate-50 flex items-center justify-center p-6"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={pageTransition}
        >
            <motion.div
                variants={fadeSlideUp}
                className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-100"
            >
                <div className="p-8 pb-6 border-b border-slate-100">
                    <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                            <Lock className="w-6 h-6 text-emerald-600" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-center text-slate-900 tracking-tight">
                        Welcome Back
                    </h2>
                    <p className="text-center text-slate-500 mt-2 text-sm">
                        Sign in to continue to NutriBalance Enterprise
                    </p>
                </div>

                <div className="p-8">
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-red-50 text-red-600 text-sm p-4 rounded-xl flex items-center gap-3 mb-6"
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Sign in as</label>
                            <div className="relative group">
                                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm appearance-none"
                                >
                                    <option value={ROLES.DOCTOR}>Doctor / Nutritionist</option>
                                    <option value={ROLES.PARENT}>Parent / Guardian</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-slate-700">Password</label>
                                <a href="#" className="text-sm font-medium text-emerald-600 hover:text-emerald-700">Forgot password?</a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <motion.button
                            type="submit"
                            whileHover="hover"
                            variants={hoverLift}
                            className="w-full mt-6 bg-emerald-600 text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg hover:bg-emerald-700 transition-colors flex justify-center items-center gap-2 group"
                        >
                            Sign In
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </form>
                </div>

                <div className="p-6 bg-slate-50 text-center border-t border-slate-100">
                    <p className="text-sm text-slate-600">
                        Don't have an enterprise account?{' '}
                        <Link to="/register" className="font-semibold text-emerald-600 hover:text-emerald-700">
                            Request access
                        </Link>
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}
