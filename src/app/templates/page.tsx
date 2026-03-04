"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { LayoutTemplate, Search, Filter, MessageSquare, Mail, Smartphone, CheckCircle2, Clock, XCircle } from "lucide-react";
import Link from "next/link";

export default function TemplatesPage() {
    const { templates } = useGlobalContext();

    const getChannelIcon = (channel: string) => {
        switch (channel) {
            case "Email": return <Mail size={16} />;
            case "SMS": return <MessageSquare size={16} />;
            case "WhatsApp": return <Smartphone size={16} />;
            default: return <LayoutTemplate size={16} />;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Approved": return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                    <CheckCircle2 size={12} /> Approved
                </span>
            );
            case "Pending": return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    <Clock size={12} /> Pending Review
                </span>
            );
            case "Rejected": return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                    <XCircle size={12} /> Rejected
                </span>
            );
            default: return null;
        }
    };

    return (
        <div className="flex flex-col gap-8 pb-12 w-full max-w-6xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Message Templates</h1>
                    <p className="text-foreground/60 font-sans max-w-2xl">
                        Manage your multi-channel Liquid templates. Provider approvals for WhatsApp and SMS are synced automatically.
                    </p>
                </div>
                <Link href="/templates/new" className="bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors">
                    Create Template
                </Link>
            </div>

            <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl overflow-hidden shadow-sm">
                <div className="border-b border-tech/10 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-foreground/[0.02]">
                    <div className="relative w-full sm:w-96 rounded-lg overflow-hidden border border-tech/20 bg-background/50 focus-within:border-primary/50 transition-colors">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={16} className="text-foreground/40" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search templates by ID or name..."
                            className="block w-full pl-10 pr-3 py-2.5 bg-transparent border-none text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-0"
                        />
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-tech/20 rounded-lg hover:bg-foreground/5 transition-colors text-foreground/70">
                        <Filter size={16} /> Filters
                    </button>
                </div>

                <div className="p-0 overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="border-b border-tech/10 bg-foreground/[0.02] text-xs font-semibold uppercase tracking-wider text-foreground/50">
                                <th className="px-6 py-4 font-medium">Template Details</th>
                                <th className="px-6 py-4 font-medium">Channel</th>
                                <th className="px-6 py-4 font-medium">Provider Status</th>
                                <th className="px-6 py-4 font-medium">Last Updated</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-tech/10 text-sm">
                            {templates.map((tpl) => (
                                <tr key={tpl.id} className="hover:bg-foreground/[0.02] transition-colors group cursor-pointer">
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-foreground">{tpl.name}</div>
                                        <div className="font-mono text-xs text-foreground/40 mt-1">{tpl.id}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-foreground/70">
                                            {getChannelIcon(tpl.channel)}
                                            {tpl.channel}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(tpl.status)}
                                    </td>
                                    <td className="px-6 py-4 text-foreground/50">
                                        {tpl.updatedAt}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
