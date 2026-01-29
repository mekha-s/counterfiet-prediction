import React from 'react';
import { ShieldAlert, AlertTriangle, Info } from 'lucide-react';

const TrustPanel = () => {
    return (
        <div className="hidden lg:block w-80 space-y-6">
            <div className="glass-panel p-8 border-l-4 border-l-amber-500">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <AlertTriangle className="text-amber-500" size={20} />
                    Scam Warning Signs
                </h3>
                <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                        <span className="text-amber-500 mt-1">•</span>
                        <span>Requesting payment for "registration", "training", or "equipment".</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-amber-500 mt-1">•</span>
                        <span>Use of personal emails (gmail/yahoo) instead of company domains.</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-amber-500 mt-1">•</span>
                        <span>Urgency or pressure to accept the offer immediately.</span>
                    </li>
                </ul>
            </div>

            <div className="glass-panel p-8 border-l-4 border-l-blue-500">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <ShieldAlert className="text-blue-500" size={20} />
                    Safety Tips
                </h3>
                <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                        <Info className="text-blue-500 flex-shrink-0 mt-0.5" size={16} />
                        <span>Always verify the company on official websites or LinkedIn.</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <Info className="text-blue-500 flex-shrink-0 mt-0.5" size={16} />
                        <span>Never share sensitive banking info (OTP, PIN) early in the process.</span>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default TrustPanel;
