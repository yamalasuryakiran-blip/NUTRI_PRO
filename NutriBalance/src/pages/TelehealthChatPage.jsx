import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Video, MoreVertical, CheckCheck } from 'lucide-react';
import { staggerContainer, fadeSlideUp } from '../animations/variants';

const initialMessages = [
    { id: 1, sender: 'Doctor', text: 'Hi! I reviewed Jason\'s nutritional logs from this week. Great job hitting the protein targets!', time: '10:00 AM', isOwn: false },
    { id: 2, sender: 'Parent', text: 'Thank you! He\'s been enjoying the new chicken recipes. But I noticed his water intake is a bit low. Any tips?', time: '10:05 AM', isOwn: true },
    { id: 3, sender: 'Doctor', text: 'Try adding a slice of lemon or cucumber to his water bottle to make it more appealing. Also, the new Gamification tasks should help remind him!', time: '10:12 AM', isOwn: false }
];

export default function TelehealthChatPage() {
    const [messages, setMessages] = useState(initialMessages);
    const [newMessage, setNewMessage] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        setMessages([...messages, {
            id: Date.now(),
            sender: 'Parent',
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isOwn: true
        }]);
        setNewMessage('');

        // Simulate doctor response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                sender: 'Doctor',
                text: "Thanks for the update. I'll make a note of that on his chart.",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isOwn: false
            }]);
        }, 2000);
    };

    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="h-[calc(100vh-140px)] flex flex-col"
        >
            <div className="flex justify-between items-end mb-4 shrink-0">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 leading-tight">Telehealth Chat</h1>
                    <p className="text-slate-500 mt-1">Direct communication with your nutritionist.</p>
                </div>
            </div>

            <motion.div variants={fadeSlideUp} className="bg-white rounded-2xl shadow-sm border border-slate-100 flex-1 flex flex-col overflow-hidden relative">

                {/* Chat Header */}
                <div className="h-16 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between px-6 shrink-0 z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold">
                            DR
                        </div>
                        <div>
                            <h2 className="font-bold text-slate-900 text-sm">Dr. Sarah Jenkins</h2>
                            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Online
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-slate-400">
                        <button className="hover:text-emerald-600 transition-colors"><Phone className="w-5 h-5" /></button>
                        <button className="hover:text-emerald-600 transition-colors"><Video className="w-5 h-5" /></button>
                        <div className="w-px h-6 bg-slate-200"></div>
                        <button className="hover:text-slate-600 transition-colors"><MoreVertical className="w-5 h-5" /></button>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
                    {messages.map((msg) => (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={msg.id}
                            className={`flex flex-col ${msg.isOwn ? 'items-end' : 'items-start'}`}
                        >
                            <span className="text-xs text-slate-400 font-medium mb-1 px-1">{msg.sender} &bull; {msg.time}</span>
                            <div className={`px-5 py-3 rounded-2xl max-w-[70%] shadow-sm text-sm leading-relaxed ${msg.isOwn
                                    ? 'bg-emerald-600 text-white rounded-tr-none'
                                    : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                                }`}>
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-100 shrink-0 z-10">
                    <form onSubmit={handleSend} className="flex items-center gap-3">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium text-slate-700"
                            placeholder="Type your message here..."
                        />
                        <button
                            type="submit"
                            disabled={!newMessage.trim()}
                            className="bg-emerald-600 text-white w-12 h-12 rounded-xl flex items-center justify-center hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shrink-0"
                        >
                            <Send className="w-5 h-5 ml-1" />
                        </button>
                    </form>
                </div>

            </motion.div>
        </motion.div>
    );
}
