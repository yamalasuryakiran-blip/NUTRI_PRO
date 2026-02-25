import React from 'react';
import { motion } from 'framer-motion';
import { Users, Droplets, HeartPulse, Download, FileText } from 'lucide-react';
import { fadeSlideUp, staggerContainer } from '../animations/variants';
import PatientNutrientHistoryChart from '../components/PatientNutrientHistoryChart';

export default function DoctorDashboard() {
    return (
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-8">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 leading-tight">Doctor Dashboard</h1>
                    <p className="text-slate-500 mt-1">Manage your patients and review their nutritional plans.</p>
                </div>
                <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition">
                    <Download className="w-4 h-4" /> Download Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Placeholder metric cards for doctors */}
                {[
                    { title: "Assigned Children", value: "24", icon: Users, color: "blue" },
                    { title: "Deficiency Alerts", value: "3", icon: HeartPulse, color: "amber" },
                    { title: "Pending Reviews", value: "8", icon: FileText, color: "emerald" },
                    { title: "Critical Updates", value: "1", icon: Droplets, color: "red" }
                ].map((stat, idx) => (
                    <motion.div key={idx} variants={fadeSlideUp} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-slate-500 mb-1">{stat.title}</p>
                            <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
                        </div>
                        <div className={`p-4 rounded-xl bg-${stat.color}-50 text-${stat.color}-500`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div variants={fadeSlideUp} className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Patient Nutrient History</h3>
                    <PatientNutrientHistoryChart />
                </motion.div>

                <motion.div variants={fadeSlideUp} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Add Recommendation</h3>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Patient</label>
                            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500/20">
                                <option>Select Patient...</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                            <textarea rows="4" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500/20" placeholder="Dietary adjustments..."></textarea>
                        </div>
                        <button className="w-full bg-emerald-600 text-white font-medium py-2.5 rounded-lg hover:bg-emerald-700">Submit</button>
                    </form>
                </motion.div>
            </div>
        </motion.div>
    );
}
