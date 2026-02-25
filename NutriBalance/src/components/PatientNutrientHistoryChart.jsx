import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', Protein: 45, Carbs: 150, Fat: 30 },
    { name: 'Tue', Protein: 50, Carbs: 130, Fat: 35 },
    { name: 'Wed', Protein: 60, Carbs: 140, Fat: 40 },
    { name: 'Thu', Protein: 40, Carbs: 160, Fat: 25 },
    { name: 'Fri', Protein: 55, Carbs: 145, Fat: 35 },
    { name: 'Sat', Protein: 65, Carbs: 155, Fat: 45 },
    { name: 'Sun', Protein: 50, Carbs: 135, Fat: 30 },
];

export default function PatientNutrientHistoryChart() {
    return (
        <div className="h-full w-full min-h-[250px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                        dataKey="name"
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
                    <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontWeight: '500' }}
                        cursor={{ fill: '#f8fafc' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px', color: '#64748b' }} />
                    <Bar dataKey="Protein" stackId="a" fill="#3b82f6" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="Carbs" stackId="a" fill="#10b981" />
                    <Bar dataKey="Fat" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
