"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Key, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    const handleComplete = () => {
        setIsLoading(true);
        setTimeout(() => {
            router.push("/");
        }, 1200);
    };

    return (
        <div className="flex min-h-screen w-full items-center justify-center p-4 bg-background">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-3xl bg-[#0A0A0A] border border-tech/20 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
                {/* Left Side: Brand Visuals */}
                <div className="w-full md:w-2/5 bg-primary/10 border-r border-tech/10 p-8 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-[-20%] left-[-20%] w-[70%] h-[70%] rounded-full bg-primary/20 blur-[80px]" />

                    <div className="relative z-10">
                        <h2 className="text-xl font-display font-bold mb-2">Bring Your Own License</h2>
                        <p className="text-sm text-foreground/60">
                            Yby orchestrates your existing provider keys without lock-in.
                        </p>
                    </div>

                    <div className="relative z-10 mt-12">
                        <div className="flex flex-col gap-6">
                            <div className={`flex gap-3 items-center transition-opacity ${step >= 1 ? 'opacity-100' : 'opacity-30'}`}>
                                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary"><Key size={14} /></div>
                                <span className="text-sm font-semibold">Connect Twilio SID</span>
                            </div>
                            <div className={`flex gap-3 items-center transition-opacity ${step >= 2 ? 'opacity-100' : 'opacity-30'}`}>
                                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary"><ShieldCheck size={14} /></div>
                                <span className="text-sm font-semibold">Meta WhatsApp Token</span>
                            </div>
                            <div className={`flex gap-3 items-center transition-opacity ${step >= 3 ? 'opacity-100' : 'opacity-30'}`}>
                                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary"><CheckCircle2 size={14} /></div>
                                <span className="text-sm font-semibold">Orchestration Ready</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form Content */}
                <div className="w-full md:w-3/5 p-8 relative">
                    {step === 1 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="h-full flex flex-col justify-center">
                            <h3 className="text-2xl font-display font-semibold mb-6">Initial Setup: SMS Provider</h3>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2 block">Twilio Account SID</label>
                                    <input type="text" placeholder="ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX" className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono placeholder:text-foreground/30 focus:border-primary focus:outline-none" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2 block">Auth Token</label>
                                    <input type="password" placeholder="••••••••••••••••••••••••••••••••" className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono placeholder:text-foreground/30 focus:border-primary focus:outline-none" />
                                </div>
                            </div>

                            <button onClick={() => setStep(2)} className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors mt-auto">
                                Continue to WhatsApp
                            </button>
                            <button onClick={() => router.push('/')} className="w-full mt-3 text-sm text-foreground/50 hover:text-foreground transition-colors">
                                Skip for now
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="h-full flex flex-col justify-center">
                            <h3 className="text-2xl font-display font-semibold mb-6">Meta Cloud API Setup</h3>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2 block">Permanent Access Token</label>
                                    <textarea rows={3} placeholder="EAA..." className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono placeholder:text-foreground/30 focus:border-primary focus:outline-none resize-none" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2 block">Phone Number ID</label>
                                    <input type="text" placeholder="1029384756" className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono placeholder:text-foreground/30 focus:border-primary focus:outline-none" />
                                </div>
                            </div>

                            <div className="flex gap-3 mt-auto">
                                <button onClick={() => setStep(1)} className="w-1/3 border border-tech/30 hover:bg-tech/10 rounded-lg px-4 py-3 text-sm font-semibold transition-colors">
                                    Back
                                </button>
                                <button onClick={() => setStep(3)} className="w-2/3 bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors">
                                    Finalize Setup
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex flex-col justify-center items-center text-center">
                            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                                <CheckCircle2 size={40} />
                            </div>
                            <h3 className="text-2xl font-display font-semibold mb-2">Systems Configured</h3>
                            <p className="text-foreground/60 mb-8 max-w-[250px]">
                                Your providers have been securely connected to the Orchestration Engine.
                            </p>

                            <button
                                onClick={handleComplete}
                                disabled={isLoading}
                                className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-70 flex justify-center items-center"
                            >
                                {isLoading ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : "Go to Dashboard"}
                            </button>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
