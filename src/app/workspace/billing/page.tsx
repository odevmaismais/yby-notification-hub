"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGlobalContext } from "@/context/GlobalContext";
import { CreditCard, Zap, CheckCircle2, AlertCircle, Plus, X } from "lucide-react";

export default function BillingPage() {
    const { credits, addCredits, isSandbox } = useGlobalContext();
    const [isTopUpOpen, setIsTopUpOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [successMsg, setSuccessMsg] = useState(false);

    const handleTopUp = () => {
        setIsProcessing(true);
        // Simulate network/checkout delay
        setTimeout(() => {
            setIsProcessing(false);
            addCredits(50000);
            setSuccessMsg(true);
            setTimeout(() => {
                setSuccessMsg(false);
                setIsTopUpOpen(false);
            }, 2000);
        }, 1500);
    };

    return (
        <div className="flex flex-col gap-8 pb-12 w-full max-w-5xl">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Billing & Orchestration</h1>
                <p className="text-foreground/60 font-sans">
                    Manage your universal orchestration credits and active usage.
                </p>
            </div>

            {/* Current Balance */}
            <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-[-50%] right-[-10%] w-[40%] h-[200%] rounded-full bg-primary/10 blur-[80px] pointer-events-none" />

                <div className="relative z-10">
                    <h2 className="text-sm font-semibold text-foreground/50 uppercase tracking-wider mb-2">Available Credits</h2>
                    <div className="flex items-end gap-3">
                        <span className="text-5xl font-display font-bold">
                            {isSandbox ? "Infinite" : credits.toLocaleString()}
                        </span>
                        {!isSandbox && <span className="text-foreground/50 text-sm mb-1.5 shrink-0">≈ 12 days remaining</span>}
                    </div>
                </div>

                <div className="relative z-10 w-full md:w-auto">
                    <button
                        onClick={() => setIsTopUpOpen(true)}
                        className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white rounded-lg px-6 py-3 font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                        <Plus size={18} />
                        Top Up Balance
                    </button>
                    {isSandbox && (
                        <p className="text-[10px] text-accent mt-2 max-w-[150px] leading-tight text-center md:text-right">
                            * Sandbox mode: Billing is bypassed. Top-ups add virtual test credits.
                        </p>
                    )}
                </div>
            </div>

            {/* Orchestration Weights table */}
            <div>
                <h3 className="text-lg font-display font-semibold mb-4 flex items-center gap-2">
                    <Zap size={18} className="text-accent" />
                    Orchestration Weights
                </h3>
                <div className="bg-[#0A0A0A] border border-tech/20 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-tech/10 bg-white/5">
                                <th className="px-6 py-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Channel</th>
                                <th className="px-6 py-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Unit Type</th>
                                <th className="px-6 py-4 text-xs font-semibold text-foreground/50 uppercase tracking-wider">Credits Cost</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-tech/10">
                            <tr className="hover:bg-white/[0.02] transition-colors">
                                <td className="px-6 py-4 font-medium">Email</td>
                                <td className="px-6 py-4 text-foreground/60 text-sm">Per message sent</td>
                                <td className="px-6 py-4 font-mono font-bold text-tech">1</td>
                            </tr>
                            <tr className="hover:bg-white/[0.02] transition-colors">
                                <td className="px-6 py-4 font-medium">Push Notification</td>
                                <td className="px-6 py-4 text-foreground/60 text-sm">Per delivery attempt</td>
                                <td className="px-6 py-4 font-mono font-bold text-tech">5</td>
                            </tr>
                            <tr className="hover:bg-white/[0.02] transition-colors">
                                <td className="px-6 py-4 font-medium">SMS</td>
                                <td className="px-6 py-4 text-foreground/60 text-sm">Per 160 characters</td>
                                <td className="px-6 py-4 font-mono font-bold text-tech">20</td>
                            </tr>
                            <tr className="hover:bg-white/[0.02] transition-colors">
                                <td className="px-6 py-4 font-medium">WhatsApp Marketing</td>
                                <td className="px-6 py-4 text-foreground/60 text-sm">Per 24h conversation</td>
                                <td className="px-6 py-4 font-mono font-bold text-primary">150</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Invoices (Mock data) */}
            <div>
                <h3 className="text-lg font-display font-semibold mb-4 mt-4">Recent Invoices</h3>
                <div className="bg-[#0A0A0A] border border-tech/20 rounded-xl p-8 text-center flex flex-col items-center justify-center shadow-sm">
                    <div className="w-12 h-12 rounded-full bg-tech/10 flex items-center justify-center text-foreground/40 mb-3">
                        <CreditCard size={20} />
                    </div>
                    <h4 className="font-medium">No recent billing activity</h4>
                    <p className="text-sm text-foreground/50 mt-1 max-w-sm">
                        You are currently operating on the initial granted quota.
                    </p>
                </div>
            </div>

            {/* Top Up Modal */}
            <AnimatePresence>
                {isTopUpOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                            onClick={() => !isProcessing && !successMsg && setIsTopUpOpen(false)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-md bg-[#0A0A0A] border border-tech/30 rounded-2xl shadow-2xl relative z-10 overflow-hidden"
                        >
                            <div className="p-6 border-b border-tech/10 flex justify-between items-center">
                                <h2 className="text-xl font-display font-semibold">Purchase Credits</h2>
                                <button
                                    onClick={() => setIsTopUpOpen(false)}
                                    disabled={isProcessing || successMsg}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="p-6">
                                {successMsg ? (
                                    <div className="flex flex-col items-center justify-center py-8 text-center">
                                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4">
                                            <CheckCircle2 size={32} />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2">Payment Successful!</h3>
                                        <p className="text-sm text-foreground/60">+50,000 orchestration credits added to your workspace.</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex justify-between items-end bg-tech/5 border border-tech/20 rounded-xl p-4 mb-6">
                                            <div>
                                                <div className="text-xs text-foreground/50 uppercase tracking-wider font-semibold mb-1">Package</div>
                                                <div className="font-medium text-lg">Enterprise Tier Refill</div>
                                                <div className="text-sm text-primary font-mono mt-1">+50,000 Credits</div>
                                            </div>
                                            <div className="text-2xl font-bold font-display">$ 250.00</div>
                                        </div>

                                        <div className="space-y-3 mb-8">
                                            <div className="flex items-center gap-3 bg-background/50 border border-tech/20 p-3 rounded-lg opacity-80 cursor-not-allowed">
                                                <CreditCard className="text-foreground/50" />
                                                <div className="flex-1">
                                                    <div className="text-sm">Mastercard ending in •••• 4242</div>
                                                    <div className="text-xs text-foreground/50">Expires 12/28</div>
                                                </div>
                                            </div>
                                            <div className="flex gap-2 items-start opacity-70 mt-2">
                                                <AlertCircle size={14} className="text-tech shrink-0 mt-0.5" />
                                                <p className="text-[10px] leading-tight">By confirming, you agree to immediately charge the default payment method. Non-refundable.</p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={handleTopUp}
                                            disabled={isProcessing}
                                            className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-3.5 font-semibold transition-colors flex items-center justify-center gap-2"
                                        >
                                            {isProcessing ? (
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                "Confirm Payment - $250"
                                            )}
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
