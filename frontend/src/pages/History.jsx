import React from 'react';
import { Clock, CheckCircle, AlertTriangle, FileText, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const History = () => {
    // Mock Data
    const historyData = [
        { id: '#8X92-LM', date: '2024-03-15', file: 'Software_Engineer_Google.pdf', status: 'REAL', confidence: 98.2 },
        { id: '#7B21-KZ', date: '2024-03-14', file: 'Data_Entry_Urgent.docx', status: 'FAKE', confidence: 94.5 },
        { id: '#9C33-OP', date: '2024-03-12', file: 'Amazon_Warehouse_Manager.pdf', status: 'REAL', confidence: 89.1 },
        { id: '#2A11-QR', date: '2024-03-10', file: 'Work_From_Home_Easy.txt', status: 'FAKE', confidence: 99.8 },
        { id: '#5F55-ST', date: '2024-03-08', file: 'Senior_React_Dev.docx', status: 'REAL', confidence: 92.4 },
    ];

    return (
        <div className="min-h-screen pt-12 pb-20">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                            <Clock className="text-indigo-400" /> Analysis History
                        </h1>
                        <p className="text-slate-400">View past predictions and detailed reports.</p>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            className="bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 w-64"
                        />
                    </div>
                </div>

                <div className="glass-panel overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-800/50 border-b border-slate-700 text-slate-400 text-sm uppercase tracking-wider">
                                    <th className="p-4 font-semibold">Analysis ID</th>
                                    <th className="p-4 font-semibold">Date</th>
                                    <th className="p-4 font-semibold">File / Job Title</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold">Confidence</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50 text-slate-300">
                                {historyData.map((item, index) => (
                                    <motion.tr
                                        key={item.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="hover:bg-slate-800/30 transition-colors"
                                    >
                                        <td className="p-4 font-mono text-slate-500">{item.id}</td>
                                        <td className="p-4">{item.date}</td>
                                        <td className="p-4 flex items-center gap-2">
                                            <FileText size={16} className="text-slate-500" />
                                            {item.file}
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${item.status === 'REAL'
                                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                                : 'bg-red-500/10 text-red-400 border-red-500/20'
                                                }`}>
                                                {item.status === 'REAL' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="p-4 font-medium text-white">{item.confidence}%</td>
                                        <td className="p-4 text-right">
                                            <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">View Report</button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default History;
