import React from 'react';

const HighlightedText = ({ text, highlights }) => {
    // simple implementation: split by space and check if word is in highlights
    // In a real app, this would need more robust string matching (indices based)

    if (!text) return null;

    const words = text.split(/\s+/);

    return (
        <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 text-slate-300 leading-relaxed max-h-60 overflow-y-auto">
            {words.map((word, index) => {
                const cleanWord = word.replace(/[^\w]/g, ''); // remove punctuation for checking
                const isSuspicious = highlights.some(h => cleanWord.toLowerCase().includes(h.toLowerCase()));

                return (
                    <span key={index}>
                        {isSuspicious ? (
                            <span className="bg-red-500/30 text-red-200 px-1 rounded border-b border-red-500" title="Suspicious Term">
                                {word}
                            </span>
                        ) : (
                            <span>{word}</span>
                        )}
                        {' '}
                    </span>
                );
            })}
        </div>
    );
};

export default HighlightedText;
