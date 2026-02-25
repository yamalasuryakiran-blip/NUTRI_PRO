import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'Protein', value: 85, color: '#3b82f6' }, // blue-500
    { name: 'Carbs', value: 210, color: '#f59e0b' },  // amber-500
    { name: 'Fats', value: 55, color: '#ef4444' },    // red-500
];

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 rounded-xl shadow-lg border border-slate-100 flex items-center gap-3">
                <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: payload[0].payload.color }}
                />
                <p className="font-semibold text-slate-900">
                    {payload[0].name}: <span className="font-bold">{payload[0].value}g</span>
                </p>
            </div>
        );
    }
    return null;
};

export default function MacroDistributionChart() {
    return (
        <div className="h-full w-full min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                        animationDuration={1500}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        formatter={(value, entry) => <span className="text-sm font-medium text-slate-700 ml-1">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
