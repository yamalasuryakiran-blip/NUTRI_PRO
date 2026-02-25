import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, PlayCircle, Award, Search, CheckCircle2, Star } from 'lucide-react';
import { staggerContainer, fadeSlideUp, hoverLift } from '../animations/variants';

const courses = [
    { id: 1, title: 'Understanding Macronutrients', description: 'A fun guide to Proteins, Carbs, and Fats for kids.', type: 'Video', duration: '5 min', points: 50, color: 'blue', icon: PlayCircle, completed: true },
    { id: 2, title: 'Why Hydration Matters', description: 'The science behind drinking water and staying active.', type: 'Article', duration: '3 min read', points: 30, color: 'emerald', icon: BookOpen, completed: false },
    { id: 3, title: 'Spotting Hidden Sugars', description: 'Interactive quiz on finding sneaky sugars in snacks.', type: 'Quiz', duration: '10 Qs', points: 100, color: 'amber', icon: Award, completed: false },
    { id: 4, title: 'Building a Colorful Plate', description: 'Learn why eating the rainbow keeps you strong.', type: 'Video', duration: '7 min', points: 75, color: 'purple', icon: PlayCircle, completed: false },
];

export default function EducationHubPage() {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
        >
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 leading-tight">Education Hub</h1>
                    <p className="text-slate-500 mt-1">Learn about nutrition and earn bonus points!</p>
                </div>

                <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search topics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-700 font-medium shadow-sm"
                    />
                </div>
            </div>

            <motion.div variants={fadeSlideUp} className="bg-emerald-600 rounded-[2rem] p-8 shadow-lg shadow-emerald-600/20 relative overflow-hidden text-white flex flex-col md:flex-row items-center gap-8 justify-between">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <BookOpen className="w-48 h-48" />
                </div>
                <div className="relative z-10 max-w-xl">
                    <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block shadow-sm">Featured Course</span>
                    <h2 className="text-3xl font-black mb-3">The Super Power of Vegetables</h2>
                    <p className="text-emerald-50 text-lg mb-6 leading-relaxed text-opacity-90">Join Captain Carrot on an animated adventure through the digestive system and discover why veggies give you super strength!</p>
                    <button className="bg-white text-emerald-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                        <PlayCircle className="w-5 h-5" /> Start Watching (8 mins)
                    </button>
                </div>
                <div className="relative z-10 bg-emerald-700/50 p-6 rounded-2xl backdrop-blur-sm border border-emerald-500/30 text-center shrink-0">
                    <p className="text-emerald-100 font-bold text-sm mb-1 uppercase tracking-widest">Reward</p>
                    <div className="flex items-center justify-center gap-2 text-4xl font-black text-yellow-400">
                        +150 <Star className="w-8 h-8 fill-yellow-400" />
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredCourses.map((course) => (
                    <motion.div
                        key={course.id}
                        variants={fadeSlideUp}
                        whileHover="hover"
                        className={`bg-white rounded-2xl border-2 transition-all p-6 flex flex-col h-full cursor-pointer relative group ${course.completed ? 'border-slate-100 opacity-60' : `border-${course.color}-100 hover:border-${course.color}-300 hover:shadow-md`
                            }`}
                    >
                        {course.completed && (
                            <div className="absolute -top-3 -right-3 bg-emerald-500 text-white p-1 rounded-full shadow-sm z-10">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                        )}
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${course.completed ? 'bg-slate-100 text-slate-400' : `bg-${course.color}-50 text-${course.color}-600 shadow-inner`
                            }`}>
                            <course.icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">{course.type} &bull; {course.duration}</span>
                        <h3 className={`font-bold text-lg leading-tight mb-2 ${course.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                            {course.title}
                        </h3>
                        <p className={`text-sm flex-1 leading-relaxed ${course.completed ? 'text-slate-400' : 'text-slate-600'}`}>
                            {course.description}
                        </p>

                        <div className={`mt-6 pt-4 border-t border-slate-100 flex items-center justify-between font-bold ${course.completed ? 'text-slate-300' : 'text-yellow-500'}`}>
                            <span className="text-xs uppercase tracking-wider text-slate-400">Reward</span>
                            <span className="flex items-center gap-1">
                                +{course.points} <Star className="w-4 h-4 fill-current" />
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
