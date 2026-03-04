"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Globe, Server, ShieldCheck } from "lucide-react";

export default function EmailChannel() {
    const { sendingDomains, addDomain, verifyDomain } = useGlobalContext();
    const [isAdding, setIsAdding] = useState(false);

    // Form State
    const [step, setStep] = useState<1 | 2>(1);
    const [domainName, setDomainName] = useState("");
    const [verifyingId, setVerifyingId] = useState<string | null>(null);

    // Filter verified domains
    const verifiedDomains = sendingDomains.filter(d => d.status === "Verified");

    const currentPendingDomain = sendingDomains.find(d => d.id === verifyingId);

    const handleAddDomain = (e: React.FormEvent) => {
        e.preventDefault();
        if (!domainName) return;

        addDomain(domainName);

        // Find the newly added domain ID to set as verifying
        // In a real app the addDomain action would return the ID.
        // For this mock, we'll just find the last one with that name.
        setTimeout(() => {
            setStep(2);
            // This is a bit hacky but works for the mock to find the ID added
        }, 100);
    };

    const handleVerify = () => {
        if (!currentPendingDomain) return;
        verifyDomain(currentPendingDomain.id);
        setIsAdding(false);
        setStep(1);
        setDomainName("");
        setVerifyingId(null);
    };
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Email Services</h1>
                <p className="text-foreground/60 font-sans">
                    Manage sending domains, dedicated IPs, and suppression lists.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl p-8 shadow-sm flex-1 flex flex-col flex-wrap">
                {/* Using grid to simulate data */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                    <div className="border border-tech/20 bg-background/50 p-4 rounded-xl flex flex-col justify-between">
                        <h4 className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1 flex items-center gap-2">
                            <Globe size={14} /> Sending Domains
                        </h4>
                        <div className="flex items-end gap-2">
                            <p className="text-2xl font-mono font-bold">{verifiedDomains.length}</p>
                            <p className="text-xs text-foreground/50 mb-1">active</p>
                        </div>
                    </div>
                    <div className="border border-tech/20 bg-background/50 p-4 rounded-xl flex flex-col justify-between">
                        <h4 className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1 flex items-center gap-2">
                            <ShieldCheck size={14} /> Reputation Score
                        </h4>
                        <p className="text-2xl font-mono font-bold text-[#052E16]">99%</p>
                    </div>
                    <div className="border border-tech/20 bg-background/50 p-4 rounded-xl flex flex-col justify-between">
                        <h4 className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-1 flex items-center gap-2">
                            <Server size={14} /> Dedicated IP
                        </h4>
                        <p className="text-lg font-mono font-semibold text-foreground/80 mt-1">192.168.1.5</p>
                    </div>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center">

                    <h3 className="text-xl font-display font-semibold mb-2">Verify a Domain</h3>
                    <p className="text-foreground/60 max-w-md mb-6">
                        You need to verify ownership of your domain before sending emails via Yby's infrastructure.
                    </p>
                    <button
                        onClick={() => setIsAdding(true)}
                        className="bg-white/10 border border-white/20 hover:bg-white/20 text-foreground font-medium px-6 py-2.5 rounded-lg transition-colors"
                    >
                        Add Sending Domain
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isAdding && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                            onClick={() => setIsAdding(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-xl bg-[#0A0A0A] border border-tech/20 rounded-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="px-6 py-5 border-b border-tech/10 flex items-center justify-between">
                                <h2 className="text-lg font-display font-semibold">
                                    {step === 1 ? 'Add Sending Domain' : 'Verify DNS Records'}
                                </h2>
                                <button
                                    onClick={() => {
                                        setIsAdding(false);
                                        setStep(1);
                                    }}
                                    className="p-2 hover:bg-white/5 rounded-lg transition-colors text-foreground/60 hover:text-foreground"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {step === 1 ? (
                                <>
                                    <div className="p-6">
                                        <form id="domain-form" onSubmit={(e) => {
                                            e.preventDefault();
                                            if (!domainName) return;

                                            addDomain(domainName);
                                            // Hack to get the newly added domain for the mock
                                            setTimeout(() => {
                                                const domains = useGlobalContext().sendingDomains;
                                                const newDomain = domains[domains.length - 1];
                                                if (newDomain) setVerifyingId(newDomain.id);
                                                setStep(2);
                                            }, 100);
                                        }} className="space-y-4">
                                            <p className="text-sm text-foreground/60">
                                                To send emails, we need to verify that you own the domain. We will provide you with DNS records to add to your registrar.
                                            </p>
                                            <div>
                                                <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                                    Domain Name
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={domainName}
                                                    onChange={(e) => setDomainName(e.target.value)}
                                                    className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                                    placeholder="notifications.acme.corp"
                                                />
                                            </div>
                                        </form>
                                    </div>
                                    <div className="p-6 pt-4 border-t border-tech/10 bg-white/[0.02]">
                                        <button
                                            type="submit"
                                            form="domain-form"
                                            disabled={!domainName}
                                            className="w-full bg-[#052E16] hover:bg-[#052E16]/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-50"
                                        >
                                            Next: Get DNS Records
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="p-6 space-y-6">
                                        <p className="text-sm text-foreground/60">
                                            Add the following records to the DNS settings of your domain registrar (e.g. Route53, Cloudflare, Namecheap).
                                        </p>

                                        <div className="space-y-4">
                                            {currentPendingDomain?.records.map((record, i) => (
                                                <div key={i} className="bg-background/80 border border-tech/20 rounded-xl overflow-hidden p-4">
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="text-xs font-bold text-foreground/50 uppercase tracking-wider">{record.type} Record</span>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div>
                                                            <span className="text-xs text-foreground/40 block mb-1">Host / Name</span>
                                                            <code className="text-sm font-mono text-primary bg-primary/10 px-2 py-1 rounded">{record.host}</code>
                                                        </div>
                                                        <div>
                                                            <span className="text-xs text-foreground/40 block mb-1">Value / Target</span>
                                                            <div className="w-full bg-[#1A1A1A] p-2 rounded text-xs font-mono text-foreground/80 break-all select-all border border-white/5">
                                                                {record.value}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="p-6 pt-4 border-t border-tech/10 bg-white/[0.02] flex items-center justify-between">
                                        <button
                                            onClick={() => {
                                                setIsAdding(false);
                                                setStep(1);
                                                setDomainName("");
                                            }}
                                            className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                                        >
                                            Do it later
                                        </button>
                                        <button
                                            onClick={handleVerify}
                                            className="bg-[#052E16] hover:bg-[#052E16]/90 text-white rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors flex items-center gap-2"
                                        >
                                            <CheckCircle2 size={16} /> Verify DNS Configuration
                                        </button>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
