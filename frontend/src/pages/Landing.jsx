import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, FileSearch, Eye, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

const Landing = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="container relative z-10 text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="max-w-4xl mx-auto"
                    >
                        <motion.div variants={itemVariants} className="inline-block mb-4 px-4 py-1.5 rounded-full glass-panel border-indigo-500/30 text-indigo-300 font-medium text-sm">
                            Next Gen AI Detection System
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Detect <span className="primary-gradient">Fake Content</span> with Precision
                        </motion.h1>


                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/upload">
                                <Button variant="primary" icon={ArrowRight} className="text-lg px-8 py-4">
                                    Start Analysis
                                </Button>
                            </Link>

                        </motion.div>
                    </motion.div>
                </div>

                {/* Background Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[100px] z-0" />
            </section>

            {/* Core Tech Section */}
            <section className="py-20 bg-slate-900/50" id="technology">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Powered by Advanced Tech</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Our triple-layer verification system ensures maximum accuracy by analyzing text, visual layout, and contextual patterns.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={FileSearch}
                            title="NLP Analysis"
                            color="text-blue-400"
                        />
                        <FeatureCard
                            icon={Eye}
                            title="OCR Recognition"
                            color="text-purple-400"
                        />
                        <FeatureCard
                            icon={Shield}
                            title="Explainable AI"
                            color="text-pink-400"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, color }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="glass-panel p-8 text-center hover:bg-slate-800/50 transition-colors"
    >
        <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-slate-800 flex items-center justify-center ${color}`}>
            <Icon size={32} />
        </div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
    </motion.div>
);

export default Landing;
