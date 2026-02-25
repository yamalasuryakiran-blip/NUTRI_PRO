import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, AlertTriangle, Zap, Droplets, Apple, ActivitySquare, Watch, ShieldAlert, AlertCircle } from 'lucide-react';
import { pageTransition, staggerContainer, fadeSlideUp, hoverLift } from '../animations/variants';
import WeeklyProgressChart from '../components/WeeklyProgressChart';
import MacroDistributionChart from '../components/MacroDistributionChart';

const nutrients = [
    { name: 'Calories', current: 1850, target: 2200, unit: 'kcal', icon: Zap, color: 'emerald' },
    { name: 'Protein', current: 85, target: 120, unit: 'g', icon: Apple, color: 'blue' },
    { name: 'Water', current: 1.5, target: 2.5, unit: 'L', icon: Droplets, color: 'cyan' },
];

export default function ParentDashboard() {
    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
        >
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 leading-tight">Parent Dashboard</h1>
                    <p className="text-slate-500 mt-1">Here's your child's nutritional summary for today.</p>
                </div>
                <div className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
                    Today, Oct 14
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {nutrients.map((n, idx) => (
                    <motion.div
                        key={idx}
                        variants={fadeSlideUp}
                        whileHover="hover"
                        className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl bg-${n.color}-50 text-${n.color}-600`}>
                                <n.icon className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{n.name}</span>
                        </div>
                        <div className="flex items-baseline gap-1 mb-3">
                            <span className="text-3xl font-bold text-slate-900">{n.current}</span>
                            <span className="text-slate-500 font-medium">/ {n.target} {n.unit}</span>
                        </div>

                        {/* Animated Progress Bar */}
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(n.current / n.target) * 100}%` }}
                                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 + (idx * 0.1) }}
                                className={`h-full bg-${n.color}-500 rounded-full`}
                            />
                        </div>
                        <p className="mt-3 text-sm font-medium text-slate-500 text-right">
                            {Math.round((n.current / n.target) * 100)}%
                        </p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart Area Placeholder */}
                <motion.div
                    variants={fadeSlideUp}
                    className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-lg font-bold text-slate-900">Weekly Progress</h2>
                        <button className="text-sm text-emerald-600 font-medium hover:text-emerald-700 transition-colors">
                            View Detailed Report
                        </button>
                    </div>
                    <WeeklyProgressChart />
                </motion.div>

                <div className="space-y-6">
                    <motion.div
                        variants={fadeSlideUp}
                        className="bg-white rounded-2xl p-6 border border-slate-100 flex flex-col"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-slate-900">Today's Macros</h3>
                        </div>
                        <MacroDistributionChart />
                    </motion.div>

                    {/* Deficiency Alert Section */}
                    <motion.div
                        variants={fadeSlideUp}
                        className="bg-amber-50 rounded-2xl p-6 border border-amber-100 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <AlertTriangle className="w-24 h-24 text-amber-500" />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3">
                                <AlertTriangle className="w-5 h-5 text-amber-600" />
                                <h3 className="font-bold text-amber-900">Action Required</h3>
                            </div>
                            <p className="text-amber-800 text-sm leading-relaxed mb-4">
                                Your Iron and Vitamin D intake are currently below the recommended daily targets.
                            </p>
                            <button className="bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-amber-700 transition-colors">
                                View Recommendations
                            </button>
                        </div>
                    </motion.div>

                    {/* AI Insight Card */}
                    <motion.div
                        variants={fadeSlideUp}
                        className="bg-emerald-600 rounded-2xl p-6 shadow-lg shadow-emerald-600/20 text-white relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-20">
                            <Target className="w-24 h-24 text-white" />
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-bold text-emerald-50 mb-2 flex items-center gap-2">
                                <Z className="w-5 h-5" /> AI Insight
                            </h3>
                            <p className="text-emerald-100 text-sm leading-relaxed">
                                Based on your recent workout logs, increasing your post-workout protein intake by 15g can significantly improve muscle recovery times.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Wearables and Allergies Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Wearable Device Integration */}
                <motion.div variants={fadeSlideUp} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                <ActivitySquare className="w-5 h-5 text-indigo-500" /> Connected Devices
                            </h2>
                            <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Synced Just Now
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 mb-6">Apple Watch Series 8</p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Steps</span>
                                <div className="text-2xl font-black text-slate-800">8,432</div>
                                <span className="text-xs font-medium text-emerald-500">Target: 10,000</span>
                            </div>
                            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Active Cals</span>
                                <div className="text-2xl font-black text-slate-800">340</div>
                                <span className="text-xs font-medium text-indigo-400">Target: 400</span>
                            </div>
                        </div>
                    </div>
                    <button className="w-full mt-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2">
                        <Watch className="w-4 h-4" /> Manage Devices
                    </button>
                </motion.div>

                {/* Allergy & Reaction Tracking */}
                <motion.div variants={fadeSlideUp} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <ShieldAlert className="w-5 h-5 text-rose-500" /> Allergy Tracker
                        </h2>
                        <button className="text-sm font-semibold text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg hover:bg-rose-100 transition-colors">
                            + Add Record
                        </button>
                    </div>

                    <div className="space-y-3 flex-1 overflow-y-auto pr-2">
                        <div className="border border-slate-100 rounded-xl p-3 flex items-start gap-3 bg-slate-50/50">
                            <div className="bg-rose-100 text-rose-600 p-2 rounded-lg shrink-0">
                                <AlertCircle className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Peanuts</h4>
                                <p className="text-xs text-slate-500 mt-1">Severe Reaction (Anaphylaxis). Requires EpiPen immediately.</p>
                            </div>
                        </div>
                        <div className="border border-slate-100 rounded-xl p-3 flex items-start gap-3 bg-slate-50/50">
                            <div className="bg-amber-100 text-amber-600 p-2 rounded-lg shrink-0">
                                <AlertCircle className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Dairy / Lactose</h4>
                                <p className="text-xs text-slate-500 mt-1">Mild Reaction. Causes stomach ache and bloating.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>

        </motion.div>
    );
}

const Z = ({ className }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
)
