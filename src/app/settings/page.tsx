"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { Settings, ShieldAlert, Mail, Trash2, Plus, Info } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function SettingsPage() {
    const { isSandbox } = useGlobalContext();
    const [catchAllEmail, setCatchAllEmail] = useState("tests@acme.corp");
    const [whitelist, setWhitelist] = useState(["+55 11 99999-1234", "+1 415 555-0198", "admin@acme.corp"]);
    const [newWhitelistString, setNewWhitelistString] = useState("");

    const handleAddWhitelist = (e: React.FormEvent) => {
        e.preventDefault();
        if (newWhitelistString.trim()) {
            setWhitelist([...whitelist, newWhitelistString.trim()]);
            setNewWhitelistString("");
        }
    };

    const removeWhitelist = (index: number) => {
        const updated = [...whitelist];
        updated.splice(index, 1);
        setWhitelist(updated);
    };

    return (
        <div className="flex flex-col gap-8 pb-12 w-full max-w-5xl">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2 flex items-center gap-3">
                    <Settings className="text-foreground/50" /> Settings
                </h1>
                <p className="text-foreground/60 font-sans">
                    Configure your workspace parameters and environment rules.
                </p>
            </div>

            {/* Test Mode / Sandbox Panel */}
            <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl overflow-hidden shadow-sm">
                <div className="border-b border-tech/10 px-6 py-5 flex items-center justify-between bg-foreground/[0.02]">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSandbox ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'}`}>
                            <ShieldAlert size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold font-display">Test Mode (Sandbox) Configuration</h2>
                            <p className="text-sm text-foreground/50">Rules applied when Sandbox mode is active</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-semibold uppercase tracking-wider text-foreground/40 block mb-1">Status</span>
                        {isSandbox ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                                Active
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-foreground/10 text-foreground/60 border border-foreground/20">
                                Inactive
                            </span>
                        )}
                    </div>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                    {/* Catch-all Routing */}
                    <div className="max-w-2xl">
                        <h3 className="text-md font-semibold mb-2 flex items-center gap-2">
                            <Mail size={16} className="text-foreground/60" /> Catch-all Routing
                        </h3>
                        <p className="text-sm text-foreground/60 mb-4 leading-relaxed">
                            When testing email templates, specify an address where all outbound emails will be securely redirected instead of sending to the real recipients.
                        </p>
                        <div className="flex gap-3">
                            <input
                                type="email"
                                value={catchAllEmail}
                                onChange={(e) => setCatchAllEmail(e.target.value)}
                                className="flex-1 max-w-md bg-background/50 border border-tech/30 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                            <button className="bg-tech/10 hover:bg-tech/20 border border-tech/20 rounded-lg px-4 py-2 text-sm font-medium transition-colors">
                                Update
                            </button>
                        </div>
                    </div>

                    <div className="w-full h-px bg-tech/10" />

                    {/* Safe List (Whitelist) */}
                    <div className="max-w-2xl">
                        <h3 className="text-md font-semibold mb-2">Recipient Whitelist</h3>
                        <div className="flex items-start gap-2 text-sm text-foreground/60 mb-6 bg-accent/5 border border-accent/10 p-3 rounded-lg">
                            <Info size={16} className="text-accent shrink-0 mt-0.5" />
                            <p>
                                In Sandbox mode, only phones and emails explicitly listed here will receive real deliveries
                                (e.g. your testing devices). All other payloads return a mock "Sent" status and don't deduct credits.
                            </p>
                        </div>

                        <form onSubmit={handleAddWhitelist} className="flex gap-3 mb-6">
                            <input
                                type="text"
                                placeholder="Add email or phone (+CC...)"
                                value={newWhitelistString}
                                onChange={(e) => setNewWhitelistString(e.target.value)}
                                className="flex-1 bg-background/50 border border-tech/30 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30"
                            />
                            <button
                                type="submit"
                                disabled={!newWhitelistString.trim()}
                                className="bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-1.5"
                            >
                                <Plus size={16} /> Add
                            </button>
                        </form>

                        <div className="bg-background/50 border border-tech/20 rounded-xl overflow-hidden">
                            {whitelist.length === 0 ? (
                                <div className="p-4 text-center text-sm text-foreground/40">Whitelist is empty.</div>
                            ) : (
                                <ul className="divide-y divide-tech/10">
                                    {whitelist.map((item, i) => (
                                        <motion.li
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            key={i}
                                            className="flex items-center justify-between p-3 px-4 hover:bg-foreground/[0.02]"
                                        >
                                            <span className="text-sm font-mono">{item}</span>
                                            <button
                                                onClick={() => removeWhitelist(i)}
                                                className="text-foreground/40 hover:text-accent p-1.5 rounded-md hover:bg-accent/10 transition-colors"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </motion.li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* General Preferences Placeholder */}
            <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl p-6 shadow-sm opacity-60">
                <h2 className="text-lg font-semibold font-display mb-2">Workspace Preferences</h2>
                <p className="text-sm text-foreground/50">Additional standard settings (timezone, date formats) would be configured here.</p>
            </div>
        </div>
    );
}
