"use client";

import { Key, Plus } from "lucide-react";
import { useGlobalContext } from "@/context/GlobalContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, CheckCircle2, ShieldAlert } from "lucide-react";

export default function ApiKeysPage() {
    const { apiKeys, createApiKey } = useGlobalContext();
    const [isCreating, setIsCreating] = useState(false);

    // Form and Result State
    const [keyName, setKeyName] = useState("");
    const [environment, setEnvironment] = useState<"Production" | "Sandbox">("Production");
    const [createdKey, setCreatedKey] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const handleCreateKey = (e: React.FormEvent) => {
        e.preventDefault();
        if (!keyName) return;

        // Generate a random key for the mock
        const randomStr = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        const prefix = environment === "Production" ? "yby_prod_" : "yby_test_";
        const newKeySecret = prefix + randomStr;

        createApiKey(keyName);

        setCreatedKey(newKeySecret);
    };

    const handleCopy = () => {
        if (createdKey) {
            navigator.clipboard.writeText(createdKey);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleClose = () => {
        setIsCreating(false);
        setKeyName("");
        setCreatedKey(null);
    };
    return (
        <div className="flex flex-col gap-6 h-full">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-display font-medium tracking-tight mb-2">API Keys</h1>
                    <p className="text-foreground/60 font-sans">
                        Manage authentication tokens for the Yby REST API.
                    </p>
                </div>
                <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-4 py-2 rounded-lg transition-colors text-sm">
                    <Plus size={16} />
                    Create new key
                </button>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-tech/20 bg-foreground/5 text-xs font-semibold text-foreground/70 uppercase tracking-wider">
                            <th className="p-4 pl-6">Name</th>
                            <th className="p-4">Key Preview</th>
                            <th className="p-4">Created</th>
                            <th className="p-4 pr-6 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-tech/10">
                        <tr className="hover:bg-white/[0.02]">
                            <td className="p-4 pl-6 font-medium">Production Mailer</td>
                            <td className="p-4 font-mono text-sm text-foreground/70">yby_live_••••••••••••8f2a</td>
                            <td className="p-4 text-sm text-foreground/60">Oct 12, 2025</td>
                            <td className="p-4 pr-6 text-right">
                                <span className="inline-flex px-2 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">Active</span>
                            </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] opacity-60">
                            <td className="p-4 pl-6 font-medium">Old Staging Key</td>
                            <td className="p-4 font-mono text-sm text-foreground/70">yby_test_••••••••••••3b9c</td>
                            <td className="p-4 text-sm text-foreground/60">Jun 04, 2025</td>
                            <td className="p-4 pr-6 text-right">
                                <span className="inline-flex px-2 py-1 rounded-full text-xs font-semibold bg-tech/20 text-foreground/60">Revoked</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
