"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Webhook as WebhookIcon, Plus, CheckCircle2, XCircle, Trash2, Calendar, Link2, X } from "lucide-react";

export default function WebhooksPage() {
    const { webhooks, addWebhook } = useGlobalContext();
    const [isAdding, setIsAdding] = useState(false);

    // Form state
    const [url, setUrl] = useState("");
    const [selectedEvents, setSelectedEvents] = useState<string[]>([]);

    const availableEvents = [
        { id: "message.queued", label: "Message Queued" },
        { id: "message.delivered", label: "Message Delivered" },
        { id: "message.read", label: "Message Read" },
        { id: "message.failed", label: "Message Failed" },
        { id: "template.approved", label: "Template Approved" },
        { id: "template.rejected", label: "Template Rejected" },
        { id: "*", label: "All Events (Wildcard)" }
    ];

    const toggleEvent = (eventId: string) => {
        if (eventId === "*") {
            if (selectedEvents.includes("*")) {
                setSelectedEvents([]);
            } else {
                setSelectedEvents(["*"]);
            }
            return;
        }

        if (selectedEvents.includes("*")) {
            // Can't select individual if wildcard is on
            return;
        }

        setSelectedEvents(prev =>
            prev.includes(eventId)
                ? prev.filter(e => e !== eventId)
                : [...prev, eventId]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!url || selectedEvents.length === 0) return;

        addWebhook({ url, events: selectedEvents });
        setUrl("");
        setSelectedEvents([]);
        setIsAdding(false);
    };

    return (
        <div className="flex flex-col gap-8 pb-12 w-full max-w-5xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Delivery Receipts (Webhooks)</h1>
                    <p className="text-foreground/60 font-sans max-w-2xl">
                        Stream real-time terminal events to your own infrastructure. Configure endpoints to receive JSON payloads for delivery statuses and template changes.
                    </p>
                </div>
                <button
                    onClick={() => setIsAdding(true)}
                    className="bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors flex items-center gap-2"
                >
                    <Plus size={16} /> New Endpoint
                </button>
            </div>

            {/* List Webhooks */}
            <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl overflow-hidden shadow-sm">
                <div className="border-b border-tech/10 px-6 py-5 flex items-center justify-between bg-foreground/[0.02]">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                            <WebhookIcon size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold font-display">Active Endpoints</h2>
                            <p className="text-sm text-foreground/50">{webhooks.length} webhooks configured</p>
                        </div>
                    </div>
                </div>

                <div className="p-0 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-tech/10 bg-foreground/[0.02] text-xs font-semibold uppercase tracking-wider text-foreground/50">
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Endpoint URL</th>
                                <th className="px-6 py-4 font-medium">Subscribed Events</th>
                                <th className="px-6 py-4 font-medium">Last Delivery</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-tech/10 text-sm">
                            {webhooks.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-foreground/40">
                                        No webhooks configured yet. Let's build your first pipeline!
                                    </td>
                                </tr>
                            ) : (
                                webhooks.map((wh) => (
                                    <tr key={wh.id} className="hover:bg-foreground/[0.02] transition-colors group">
                                        <td className="px-6 py-4">
                                            {wh.status === "Active" ? (
                                                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                                    <CheckCircle2 size={12} /> Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                                                    <XCircle size={12} /> Failing
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Link2 size={14} className="text-foreground/40" />
                                                <span className="font-mono text-foreground/80">{wh.url}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                                                {wh.events.map(event => (
                                                    <span key={event} className="px-1.5 py-0.5 rounded bg-tech/10 border border-tech/20 text-[10px] font-mono whitespace-nowrap">
                                                        {event}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-foreground/50 whitespace-nowrap flex items-center gap-1.5">
                                            <Calendar size={14} /> {wh.lastDelivery}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-foreground/30 hover:text-accent p-2 rounded-lg hover:bg-accent/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Slide-over Add Modal */}
            <AnimatePresence>
                {isAdding && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
                            onClick={() => setIsAdding(false)}
                        />
                        <motion.div
                            initial={{ x: "100%", opacity: 0.5 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: "100%", opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 right-0 w-full max-w-md bg-background border-l border-tech/20 shadow-2xl z-50 flex flex-col"
                        >
                            <div className="px-6 py-5 border-b border-tech/20 flex items-center justify-between bg-foreground/[0.02]">
                                <div>
                                    <h2 className="text-lg font-display font-semibold flex items-center gap-2">
                                        <WebhookIcon size={18} className="text-primary" />
                                        Add Webhook Endpoint
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setIsAdding(false)}
                                    className="p-2 hover:bg-foreground/5 rounded-lg transition-colors text-foreground/60 hover:text-foreground"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6">
                                <form id="webhook-form" onSubmit={handleSubmit} className="space-y-8">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">Endpoint URL</label>
                                            <input
                                                type="url"
                                                required
                                                value={url}
                                                onChange={(e) => setUrl(e.target.value)}
                                                className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                                placeholder="https://api.yourcompany.com/yby-listener"
                                            />
                                            <p className="text-xs text-foreground/40 mt-2">Must be a valid HTTPS URL capable of receiving POST requests.</p>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-4">Events to subscribe</label>
                                        <div className="space-y-3">
                                            {availableEvents.map(event => (
                                                <label
                                                    key={event.id}
                                                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${selectedEvents.includes(event.id) ? 'bg-primary/5 border-primary/30' : 'bg-background hover:bg-foreground/[0.02] border-tech/20'}`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        className="mt-0.5 rounded border-tech/30 text-primary focus:ring-primary/20 bg-background/50"
                                                        checked={selectedEvents.includes(event.id)}
                                                        onChange={() => toggleEvent(event.id)}
                                                        disabled={selectedEvents.includes("*") && event.id !== "*"}
                                                    />
                                                    <div>
                                                        <div className="text-sm font-semibold">{event.label}</div>
                                                        <div className="text-xs text-foreground/50 font-mono mt-1">{event.id}</div>
                                                    </div>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </form>
                            </div>

                            <div className="p-6 border-t border-tech/20 bg-foreground/[0.02]">
                                <button
                                    type="submit"
                                    form="webhook-form"
                                    disabled={!url || selectedEvents.length === 0}
                                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-50"
                                >
                                    Create Webhook
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
