import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload as UploadIcon, FileText, CheckCircle, AlertTriangle, X, Type, Image as ImageIcon, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import TrustPanel from '../components/TrustPanel';
import HighlightedText from '../components/HighlightedText';

const Upload = () => {
    const [inputMode, setInputMode] = useState('file'); // 'file' or 'text'
    const [file, setFile] = useState(null);
    const [textInput, setTextInput] = useState('');
    const [step, setStep] = useState('input'); // 'input', 'preview', 'analyzing', 'result'
    const [result, setResult] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    // ... (keep drag handlers)
    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
            setStep('preview');
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setStep('preview');
        }
    };

    const handleTextSubmit = () => {
        if (textInput.trim().length > 10) {
            setStep('preview');
        }
    };

    const handleAnalyze = () => {
        setStep('analyzing');

        // Mock API call
        setTimeout(() => {
            setStep('result');
            // Randomly determine result for demo purposes
            const isReal = Math.random() > 0.5;
            const score = (Math.random() * (99 - 85) + 85).toFixed(0);

            setResult({
                status: isReal ? 'REAL' : 'FAKE',
                score: score,
                trustLevel: parseInt(score) > 90 ? 'High' : 'Medium',
                factors: [
                    "Presence of company name and role clarity",
                    "Professional and formal language",
                    "Clear job responsibilities",
                    "Valid contact or application process"
                ],
                explanation: "This job posting has been verified as authentic. It contains clear role definitions, uses professional language, and provides a valid application process without any suspicious requests for payment or personal sensitive information.",
                // Legacy details for FAKE/Graph if needed
                details: {
                    nlpScore: (Math.random() * (99 - 80) + 80).toFixed(1),
                    ocrMatch: (Math.random() * (99 - 80) + 80).toFixed(1),
                }
            });
        }, 3000);
    };

    const reset = () => {
        setFile(null);
        setTextInput('');
        setResult(null);
        setStep('input');
    };

    return (
        <div className="min-h-screen pt-12 pb-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold mb-4 text-white">Analyze Job Description (Updated)</h1>
                    <p className="text-slate-200">
                        Upload a file or paste text to detect authenticity.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
                    {/* Main Content Area */}
                    <div className="w-full max-w-4xl">
                        <div className="glass-panel p-8 relative overflow-hidden min-h-[500px]">

                            {/* Step 1: Input Selection (Tabs) */}
                            {step === 'input' && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full flex flex-col"
                                >
                                    <div className="flex bg-slate-900/80 p-1.5 rounded-full mb-8 w-fit mx-auto border border-slate-700/50 backdrop-blur-sm">
                                        <button
                                            onClick={() => setInputMode('file')}
                                            className={`w-48 px-6 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 font-medium ${inputMode === 'file' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25 scale-105 ring-1 ring-indigo-400/50' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                                        >
                                            <UploadIcon size={18} /> Upload File
                                        </button>
                                        <button
                                            onClick={() => setInputMode('text')}
                                            className={`w-48 px-6 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 font-medium ${inputMode === 'text' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25 scale-105 ring-1 ring-indigo-400/50' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                                        >
                                            <Type size={18} /> Paste Text
                                        </button>
                                    </div>

                                    {inputMode === 'file' ? (
                                        <div
                                            className={`w-full rounded-xl text-center transition-all flex flex-col items-center justify-center py-8 ${dragActive ? 'bg-indigo-500/10' : ''}`}
                                            onDragEnter={handleDrag}
                                            onDragLeave={handleDrag}
                                            onDragOver={handleDrag}
                                            onDrop={handleDrop}
                                        >
                                            <input
                                                type="file"
                                                id="file-upload"
                                                style={{ display: 'none' }}
                                                onChange={handleChange}
                                                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                            />
                                            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center w-full h-full justify-center group">
                                                <div className="w-16 h-16 rounded-full bg-slate-800 group-hover:bg-slate-700 transition-colors flex items-center justify-center mb-2 text-indigo-400 group-hover:text-indigo-300">
                                                    <UploadIcon size={32} />
                                                </div>
                                                <div className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition-all transform group-hover:scale-105 mb-2 flex items-center gap-2">
                                                    <UploadIcon size={18} />
                                                    Click to Upload
                                                </div>
                                                <span className="text-slate-400 mb-0">or drag & drop files here</span>
                                                <span className="text-xs text-slate-500">PDF, DOCX, PNG, JPG (Max 10MB)</span>
                                            </label>
                                        </div>
                                    ) : (
                                        <div className="flex-1 flex flex-col">
                                            <textarea
                                                value={textInput}
                                                onChange={(e) => setTextInput(e.target.value)}
                                                className="w-full flex-1 bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:border-indigo-500 resize-none mb-4"
                                                placeholder="Paste the job description or email content here..."
                                                rows={10}
                                            />
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-slate-300">{textInput.trim().split(/\s+/).filter(w => w).length} words</span>
                                                <Button onClick={handleTextSubmit} disabled={textInput.trim().length < 10}>
                                                    Next Step <ArrowRight size={18} />
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {/* Step 2: Preview & OCR Check */}
                            {step === 'preview' && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="h-full flex flex-col"
                                >
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl font-bold flex items-center gap-2">
                                            <ImageIcon size={24} className="text-indigo-400" />
                                            <ImageIcon size={24} className="text-indigo-400" />
                                            <span className="text-white">Content Preview</span>
                                        </h3>
                                        <button onClick={reset} className="text-slate-300 hover:text-white">
                                            <X size={20} />
                                        </button>
                                    </div>

                                    <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 mb-6 flex-1 overflow-auto">
                                        {/* Mock OCR extraction preview */}
                                        <div className="mb-4">
                                            <span className="text-xs uppercase tracking-wider text-slate-300 font-bold mb-2 block">
                                                {file ? "Extracted Text (OCR)" : "Input Text"}
                                            </span>
                                            <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">
                                                {file ? "Mock extracted text from image...\n(This would be the real specific text extracted by Tesseract/EasyOCR from the uploaded file in the full backend implementation.)" : textInput}
                                            </p>
                                        </div>

                                        {file && file.type.startsWith('image/') && (
                                            <div className="mt-4 border-t border-slate-700 pt-4">
                                                <span className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-2 block">Source Image</span>
                                                <img src={URL.createObjectURL(file)} alt="Preview" className="max-h-48 rounded-lg border border-slate-700 mx-auto" />
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex justify-end gap-4">
                                        <Button variant="outline" onClick={() => setStep('input')}>Back</Button>
                                        <Button onClick={handleAnalyze}>Proceed to Analysis</Button>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 3: Analyzing State */}
                            {step === 'analyzing' && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center z-20 flex-col"
                                >
                                    <div className="w-20 h-20 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                                    <h3 className="text-2xl font-bold mb-2 text-white">Analyzing Content...</h3>
                                    <div className="flex flex-col gap-2 text-slate-300 text-center">
                                        <motion.span
                                            animate={{ opacity: [0, 1, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.5, 1] }}
                                        >Running OCR extraction...</motion.span>
                                        <motion.span
                                            animate={{ opacity: [0, 1, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5, times: [0, 0.5, 1] }}
                                        >Checking Scam Database...</motion.span>
                                        <motion.span
                                            animate={{ opacity: [0, 1, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity, delay: 1, times: [0, 0.5, 1] }}
                                        >Analyzing Linguistic Patterns...</motion.span>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 4: Results (Reusing existing Result UI structure with minor tweaks) */}
                            {result && step === 'result' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="h-full"
                                >
                                    <div className={`h-full flex flex-col ${result.status === 'REAL' ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${result.status === 'REAL' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                                                    {result.status === 'REAL' ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
                                                </div>
                                                <div>
                                                    <h2 className="text-2xl font-bold">{result.status === 'REAL' ? 'Authentic Job' : 'Potential Scam'}</h2>
                                                    {result.status === 'FAKE' && <p className="text-slate-400">Confidence: <span className="text-white font-semibold">{result.details.nlpScore}%</span></p>}
                                                </div>
                                            </div>
                                            <button onClick={reset} className="text-slate-400 hover:text-white">New Analysis</button>
                                        </div>

                                        {result.status === 'REAL' ? (
                                            <div className="bg-slate-900/40 p-6 rounded-lg border border-slate-700/50 flex-1 overflow-y-auto">
                                                <div className="space-y-6">
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-white mb-2">Job Status: <span className="text-emerald-400">Real</span></h3>
                                                        <div className="flex gap-8">
                                                            <div>
                                                                <p className="text-slate-400 text-sm">Authenticity Score</p>
                                                                <p className="text-3xl font-bold text-white">{result.score}%</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-slate-400 text-sm">Trust Level</p>
                                                                <p className={`text-3xl font-bold ${result.trustLevel === 'High' ? 'text-emerald-400' : 'text-yellow-400'}`}>{result.trustLevel}</p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <h4 className="text-md font-semibold text-indigo-300 mb-3">Key Authenticity Factors:</h4>
                                                        <ul className="space-y-2">
                                                            {result.factors.map((factor, index) => (
                                                                <li key={index} className="flex items-start gap-2 text-slate-300">
                                                                    <CheckCircle size={18} className="text-emerald-500 mt-1 shrink-0" />
                                                                    <span>{factor}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    <div>
                                                        <h4 className="text-md font-semibold text-indigo-300 mb-2">Final Explanation:</h4>
                                                        <p className="text-slate-300 leading-relaxed">
                                                            {result.explanation}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            /* Existing FAKE Job UI */
                                            <>
                                                <div className="grid grid-cols-2 gap-4 mb-6">
                                                    <div className="bg-slate-800/50 p-4 rounded-lg">
                                                        <div className="flex justify-between mb-2 text-sm">
                                                            <span className="text-slate-400">Content Score</span>
                                                            <span className="font-bold">{result.details.nlpScore}%</span>
                                                        </div>
                                                        <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                                                            <div className="bg-blue-500 h-full" style={{ width: `${result.details.nlpScore}%` }}></div>
                                                        </div>
                                                    </div>
                                                    <div className="bg-slate-800/50 p-4 rounded-lg">
                                                        <div className="flex justify-between mb-2 text-sm">
                                                            <span className="text-slate-400">Visual Legitimacy</span>
                                                            <span className="font-bold">{result.details.ocrMatch}%</span>
                                                        </div>
                                                        <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                                                            <div className="bg-purple-500 h-full" style={{ width: `${result.details.ocrMatch}%` }}></div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="bg-slate-900/40 p-5 rounded-lg border border-slate-700/50 flex-1">
                                                    <h4 className="font-semibold mb-3 flex items-center gap-2 text-indigo-300">
                                                        <Type size={18} />
                                                        AI Explanation & Highlights
                                                    </h4>

                                                    <div className="mb-4">
                                                        <p className="text-sm text-slate-400 mb-2">
                                                            We detected several high-risk keywords often associated with job scams. See highlighted terms below:
                                                        </p>

                                                        <div className="text-sm">
                                                            <HighlightedText
                                                                text={textInput || "Job Description: We are looking for immediate joining. Registration fee required. Contact via WhatsApp only for urgent hiring."}
                                                                highlights={['urgent', 'hiring', 'whatsapp', 'fee', 'registration', 'bank', 'initial']}
                                                            />
                                                        </div>
                                                    </div>

                                                    <p className="text-xs text-slate-500 border-t border-slate-700/50 pt-3">
                                                        * Analysis based on LIME/SHAP interpretability model.
                                                    </p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Side Panel */}
                    <TrustPanel />

                </div>
            </div>
        </div>
    );
};

export default Upload;
