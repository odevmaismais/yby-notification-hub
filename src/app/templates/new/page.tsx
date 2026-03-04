"use client";

import { useGlobalContext, Channel } from "@/context/GlobalContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Code, Smartphone, Mail, MessageSquare, Bell } from "lucide-react";
import Link from "next/link";

export default function NewTemplatePage() {
    const { addTemplate } = useGlobalContext();
    const router = useRouter();

    const [name, setName] = useState("");
    const [channel, setChannel] = useState<Channel>("WhatsApp");
    const [content, setContent] = useState("");

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;

        addTemplate({ name, channel });
        router.push("/templates");
    };

    const channels: { id: Channel, icon: React.ReactNode, label: string }[] = [
        { id: "WhatsApp", icon: <Smartphone size={18} />, label: "WhatsApp" },
        { id: "Email", icon: <Mail size={18} />, label: "Email" },
        { id: "SMS", icon: <MessageSquare size={18} />, label: "SMS" },
        { id: "Push", icon: <Bell size={18} />, label: "Mobile Push" }
    ];

    return (
        <div className="flex flex-col gap-6 h-full w-full max-w-5xl mx-auto pb-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/templates" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-foreground/70 hover:text-foreground border border-white/5">
                        <ArrowLeft size={18} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-display font-semibold">Create New Template</h1>
                        <p className="text-sm text-foreground/60">Design a personalized template using Liquid syntax.</p>
                    </div>
                </div>
                <button
                    onClick={handleSave}
                    disabled={!name || !content}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Save size={18} /> Save Template
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-sm font-semibold mb-4 text-foreground/80 uppercase tracking-wider">Template Details</h3>

                        <div className="space-y-5">
                            <div>
                                <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                    Template Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                    placeholder="e.g. Password Reset"
                                />
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                    Delivery Channel
                                </label>
                                <div className="flex flex-col gap-2">
                                    {channels.map(c => (
                                        <button
                                            key={c.id}
                                            onClick={() => setChannel(c.id)}
                                            className={`flex items-center gap-3 w-full p-3 rounded-xl border text-left transition-colors ${channel === c.id ? 'bg-primary/10 border-primary/50 text-primary' : 'bg-background/50 border-tech/20 text-foreground/70 hover:bg-white/[0.02]'}`}
                                        >
                                            <div className={`p-1.5 rounded-lg ${channel === c.id ? 'bg-primary/20 text-primary' : 'bg-white/5'}`}>
                                                {c.icon}
                                            </div>
                                            <span className="font-medium text-sm">{c.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 flex flex-col">
                    <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl shadow-sm flex flex-col h-[600px] overflow-hidden">
                        <div className="border-b border-tech/10 px-4 py-3 bg-white/[0.02] flex items-center gap-2">
                            <Code size={16} className="text-tech" />
                            <span className="text-sm font-medium font-mono text-foreground/80">Liquid Editor</span>
                        </div>
                        <div className="flex-1 relative p-4">
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="Hi {{ user.name }},&#10;&#10;Welcome to Yby Notification Hub!&#10;Your activation pin is: {{ code }}"
                                className="w-full h-full bg-transparent border-none resize-none font-mono text-sm leading-relaxed text-foreground/90 placeholder:text-foreground/20 focus:outline-none focus:ring-0"
                                spellCheck={false}
                            />
                        </div>
                        <div className="border-t border-tech/10 px-4 py-3 bg-white/[0.02] flex justify-between items-center text-xs text-foreground/40 font-mono">
                            <span>{content.length} characters</span>
                            <span>Liquid Templating Engine (v5.0)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
