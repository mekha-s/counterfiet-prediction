import React from 'react';
import { Activity, ShieldCheck, Database, Cpu, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Admin = () => {
    return (
        <div className="min-h-screen pt-12 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                        <ShieldCheck className="text-purple-400" /> Admin Dashboard
                    </h1>
                    <p className="text-slate-400">System performance, model metrics, and dataset overview.</p>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <KpiCard icon={Activity} label="Model Accuracy" value="94.2%" color="text-emerald-400" border="border-emerald-500/30" />
                    <KpiCard icon={Database} label="Log Entries" value="1,248" color="text-blue-400" border="border-blue-500/30" />
                    <KpiCard icon={Cpu} label="Avg Latency" value="240ms" color="text-indigo-400" border="border-indigo-500/30" />
                    <KpiCard icon={AlertTriangle} label="Scams Caught" value="387" color="text-red-400" border="border-red-500/30" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Model Config */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-panel p-8"
                    >
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Cpu size={20} className="text-slate-400" /> Model Configuration
                        </h2>

                        <div className="space-y-4">
                            <ModelSpec label="Architecture" value="DistilBERT (distilbert-base-uncased)" />
                            <ModelSpec label="Parameters" value="66 Million" />
                            <ModelSpec label="OCR Engine" value="Tesseract v5.0 (LSTM)" />
                            <ModelSpec label="Explainability" value="LIME (Local Interpretable Model-agnostic Explanations)" />
                            <ModelSpec label="Training Dataset" value="JobScamNet-20K (Custom Aggregated)" />
                            <ModelSpec label="Last Retrained" value="2024-02-28" />
                        </div>
                    </motion.div>

                    {/* Performance Charts Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-panel p-8"
                    >
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <BarChart2 size={20} className="text-slate-400" /> Confusion Matrix (Validation)
                        </h2>

                        <div className="flex items-center justify-center h-64 bg-slate-900/50 rounded-lg border border-slate-700 border-dashed">
                            <div className="text-center">
                                <div className="grid grid-cols-2 gap-2 mb-2 font-mono text-sm">
                                    <div className="bg-emerald-500/20 p-4 rounded text-emerald-400 border border-emerald-500/20">
                                        <div className="text-xs text-slate-500 uppercase">True Positive</div>
                                        <div className="text-2xl font-bold">920</div>
                                    </div>
                                    <div className="bg-red-500/10 p-4 rounded text-red-300 border border-red-500/10">
                                        <div className="text-xs text-slate-500 uppercase">False Positive</div>
                                        <div className="text-2xl font-bold">42</div>
                                    </div>
                                    <div className="bg-red-500/10 p-4 rounded text-red-300 border border-red-500/10">
                                        <div className="text-xs text-slate-500 uppercase">False Negative</div>
                                        <div className="text-2xl font-bold">58</div>
                                    </div>
                                    <div className="bg-emerald-500/20 p-4 rounded text-emerald-400 border border-emerald-500/20">
                                        <div className="text-xs text-slate-500 uppercase">True Negative</div>
                                        <div className="text-2xl font-bold">880</div>
                                    </div>
                                </div>
                                <span className="text-slate-500 text-xs">Based on 1,900 sample validation set</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const KpiCard = ({ icon: Icon, label, value, color, border }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className={`glass-panel p-8 border-l-4 ${border.replace('border', 'border-l')}`}
    >
        <div className="flex justify-between items-start mb-2">
            <div>
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{label}</p>
                <h3 className="text-3xl font-bold mt-1">{value}</h3>
            </div>
            <div className={`p-2 rounded-lg bg-slate-800 ${color}`}>
                <Icon size={24} />
            </div>
        </div>
    </motion.div>
);

const ModelSpec = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-slate-700 last:border-0">
        <span className="text-slate-400">{label}</span>
        <span className="font-mono text-indigo-200 font-medium text-right">{value}</span>
    </div>
);

import { AlertTriangle } from 'lucide-react'; // Late import fix
export default Admin;
