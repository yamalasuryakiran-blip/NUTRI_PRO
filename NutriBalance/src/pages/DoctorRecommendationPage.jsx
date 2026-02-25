import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, FileHeart, UserCircle } from 'lucide-react';
import { staggerContainer, fadeSlideUp, hoverLift } from '../animations/variants';

export default function DoctorRecommendationPage() {
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('Sent successfully!');
        setTimeout(() => setStatus(''), 3000);
    };

    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8 max-w-4xl"
        >
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 leading-tight">Add Recommendation</h1>
                    <p className="text-slate-500 mt-1">Send personalized guidance to your patients.</p>
                </div>
            </div>

            <motion.div variants={fadeSlideUp} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                <UserCircle className="w-4 h-4 text-emerald-600" /> Patient
                            </label>
                            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium text-slate-700 appearance-none">
                                <option>Select Patient...</option>
                                <option>John Doe</option>
                                <option>Jane Smith</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                <FileHeart className="w-4 h-4 text-emerald-600" /> Category
                            </label>
                            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium text-slate-700 appearance-none">
                                <option>Dietary Adjustment</option>
                                <option>Lifestyle Change</option>
                                <option>Medication</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Detailed Notes</label>
                        <textarea
                            rows="6"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-700 font-medium resize-none placeholder:text-slate-400"
                            placeholder="Write comprehensive guidance for the patient..."
                        ></textarea>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-emerald-600">{status}</span>
                        <motion.button
                            variants={hoverLift}
                            whileHover="hover"
                            className="bg-emerald-600 text-white font-semibold flex items-center gap-2 px-8 py-3.5 rounded-xl hover:bg-emerald-700 shadow-sm transition-colors"
                        >
                            <Send className="w-4 h-4" /> Send Recommendation
                        </motion.button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
}
