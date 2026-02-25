import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Building, User, Mail, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { pageTransition, fadeSlideUp, hoverLift } from '../animations/variants';

export default function RegisterPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        company: '',
        name: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();
        if (!formData.company || !formData.name || !formData.email || !formData.password) {
            setError('Please complete all fields to proceed');
            return;
        }
        setError('');
        // Simulated auth delay + success state
        setSuccess(true);
        setTimeout(() => {
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <motion.div
            className="min-h-screen bg-slate-50 flex items-center justify-center p-6 py-12"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={pageTransition}
        >
            <motion.div
                variants={fadeSlideUp}
                className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-100"
            >
                <div className="p-8 pb-6 border-b border-slate-100">
                    <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                            <Building className="w-6 h-6 text-emerald-600" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-center text-slate-900 tracking-tight">
                        Enterprise Application
                    </h2>
                    <p className="text-center text-slate-500 mt-2 text-sm">
                        Create an account for your organization
                    </p>
                </div>

                <div className="p-8 relative">
                    <AnimatePresence>
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-8 text-center"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                >
                                    <CheckCircle2 className="w-20 h-20 text-emerald-500 mb-6" />
                                </motion.div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Application Received</h3>
                                <p className="text-slate-600">Setting up your secure workspace...</p>
                            </motion.div>
                        )}
                    </AnimatePresence>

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

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Organization Name</label>
                            <div className="relative group">
                                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="text"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                    placeholder="Acme Healthcare Corp"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                    placeholder="Jane Smith"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Work Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                    placeholder="jane@company.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                                    placeholder="Create a strong password"
                                />
                            </div>
                        </div>

                        <motion.button
                            type="submit"
                            whileHover="hover"
                            variants={hoverLift}
                            className="w-full mt-6 bg-emerald-600 text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg hover:bg-emerald-700 transition-colors"
                        >
                            Submit Application
                        </motion.button>
                    </form>
                </div>

                <div className="p-6 bg-slate-50 text-center border-t border-slate-100">
                    <p className="text-sm text-slate-600">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-700">
                            Sign in
                        </Link>
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}
