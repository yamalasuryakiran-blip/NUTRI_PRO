import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { day: 'Mon', calories: 1950, target: 2200 },
    { day: 'Tue', calories: 2100, target: 2200 },
    { day: 'Wed', calories: 1800, target: 2200 },
    { day: 'Thu', calories: 2350, target: 2200 },
    { day: 'Fri', calories: 2000, target: 2200 },
    { day: 'Sat', calories: 2500, target: 2200 },
    { day: 'Sun', calories: 1850, target: 2200 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-100">
                <p className="font-semibold text-slate-900 mb-2 border-b border-slate-100 pb-2">{label}</p>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-emerald-600">
                        Intake: <span className="font-bold">{payload[0].value}</span> kcal
                    </p>
                    <p className="text-sm font-medium text-slate-400">
                        Target: <span className="font-bold">{payload[1].value}</span> kcal
                    </p>
                </div>
            </div>
        );
    }
    return null;
};

export default function WeeklyProgressChart() {
    return (
        <div className="h-full w-full min-h-[250px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#cbd5e1" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#cbd5e1" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#f1f5f9', strokeWidth: 2, fill: 'transparent' }} />
                    <Area
                        type="monotone"
                        dataKey="target"
                        stroke="#cbd5e1"
                        strokeDasharray="5 5"
                        fillOpacity={1}
                        fill="url(#colorTarget)"
                        name="Daily Target"
                    />
                    <Area
                        type="monotone"
                        dataKey="calories"
                        stroke="#10b981"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorCalories)"
                        activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
                        name="Actual Intake"
                        animationDuration={1500}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
