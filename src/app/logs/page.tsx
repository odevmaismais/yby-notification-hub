"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    Terminal,
    GitBranch,
    Server,
    AlertTriangle,
    RefreshCw,
    Clock,
    CheckCircle2,
    Phone,
    Mail,
    MessageSquare
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useGlobalContext, LogEntry, LogStatus, Channel } from "@/context/GlobalContext";

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}
export default function LogsPage() {
    const { logs } = useGlobalContext();
    const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);

    return (
        <div className="flex flex-col gap-6 h-full relative">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Activity Feed & Logs</h1>
                <p className="text-foreground/60 font-sans">
                    Real-time observability and delivery telemetry.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-tech/20 bg-foreground/5 text-xs font-semibold text-foreground/70 uppercase tracking-wider">
                                <th className="p-4 pl-6">Timestamp / ID</th>
                                <th className="p-4">Channel</th>
                                <th className="p-4">Template / Tenant</th>
                                <th className="p-4">Recipient</th>
                                <th className="p-4 pr-6 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-tech/10">
                            {logs.map((log) => (
                                <tr
                                    key={log.id}
                                    onClick={() => setSelectedLog(log)}
                                    className="hover:bg-foreground/[0.02] cursor-pointer transition-colors group"
                                >
                                    <td className="p-4 pl-6">
                                        <div className="text-sm font-medium">{log.timestamp.split(' ')[1]}</div>
                                        <div className="text-xs font-mono text-foreground/50 mt-1">{log.id}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <ChannelIcon channel={log.channel} />
                                            <span className="text-sm">{log.channel}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-medium">{log.templateId}</div>
                                        <div className="text-xs text-foreground/50 mt-1 font-mono">{log.tenantId}</div>
                                    </td>
                                    <td className="p-4 text-sm font-mono">{log.recipient}</td>
                                    <td className="p-4 pr-6 text-right">
                                        <StatusBadge status={log.status} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Side Panel Drawer */}
            <AnimatePresence>
                {selectedLog && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-background/40 backdrop-blur-sm z-40"
                            onClick={() => setSelectedLog(null)}
                        />
                        <motion.div
                            initial={{ x: "100%", opacity: 0.5 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: "100%", opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 right-0 w-[600px] bg-background border-l border-tech/20 shadow-2xl z-50 flex flex-col"
                        >
                            <LogDrawerContent log={selectedLog} onClose={() => setSelectedLog(null)} />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}

function ChannelIcon({ channel }: { channel: Channel }) {
    if (channel === "WhatsApp") return <MessageSquare size={16} className="text-[#25D366]" />;
    if (channel === "Email") return <Mail size={16} className="text-tech" />;
    if (channel === "SMS") return <Phone size={16} className="text-accent" />;
    return null;
}

function StatusBadge({ status }: { status: LogStatus }) {
    if (status === "Delivered") {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                <CheckCircle2 size={12} /> Delivered
            </span>
        );
    }
    if (status === "Retrying") {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-600 border border-yellow-500/20">
                <Clock size={12} /> Retrying
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
            <AlertTriangle size={12} /> Failed
        </span>
    );
}

function LogDrawerContent({ log, onClose }: { log: LogEntry; onClose: () => void }) {
    const { retryLog } = useGlobalContext();
    const [activeTab, setActiveTab] = useState<"requests" | "executions" | "provider">("requests");
    const [editedPayload, setEditedPayload] = useState(log.payload);
    const [isRetrying, setIsRetrying] = useState(false);

    // Live check if the current log is failed (so if we retry and succeed, this updates)
    const isDlqError = log.status === "Failed" && log.error?.includes("DLQ");

    const handleRetry = async () => {
        setIsRetrying(true);
        await retryLog(log.id, editedPayload);
        setIsRetrying(false);
        // We do not close the drawer immediately so the user can see the status badge turn green!
    };

    return (
        <div className="flex flex-col h-full bg-background overflow-hidden relative">
            {/* Background organic glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            {/* Header */}
            <div className="px-6 py-5 border-b border-tech/20 flex items-center justify-between bg-background/80 backdrop-blur z-10">
                <div>
                    <h2 className="text-lg font-display font-semibold flex items-center gap-3">
                        Message Details
                        <StatusBadge status={log.status} />
                    </h2>
                    <div className="text-sm font-mono text-foreground/50 mt-1">{log.id}</div>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-foreground/5 rounded-lg transition-colors text-foreground/60 hover:text-foreground"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Tabs */}
            <div className="flex px-6 border-b border-tech/10 z-10 bg-background/80 backdrop-blur">
                {[
                    { id: "requests", label: "Requests", icon: Terminal },
                    { id: "executions", label: "Executions", icon: GitBranch },
                    { id: "provider", label: "Provider Status", icon: Server },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as "requests" | "executions" | "provider")}
                        className={cn(
                            "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors",
                            activeTab === tab.id
                                ? "border-primary text-primary"
                                : "border-transparent text-foreground/60 hover:text-foreground hover:border-tech/30"
                        )}
                    >
                        <tab.icon size={16} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 z-10 min-h-0">
                {activeTab === "requests" && (
                    <div className="space-y-6">
                        {isDlqError && (
                            <div className="bg-accent/10 border border-accent/30 rounded-xl p-4 flex gap-4">
                                <AlertTriangle className="text-accent shrink-0 mt-0.5" size={20} />
                                <div>
                                    <h4 className="text-accent font-semibold text-sm mb-1">Atenção: Falha de validação</h4>
                                    <p className="text-foreground/80 text-sm mb-4 leading-relaxed">
                                        {log.error}
                                    </p>

                                    {/* Smart Retry UI */}
                                    <div className="bg-background rounded-lg border border-tech/20 overflow-hidden">
                                        <div className="bg-foreground/5 px-4 py-2 text-xs font-mono font-medium text-foreground/70 border-b border-tech/20">
                                            Edit Payload (JSON)
                                        </div>
                                        <textarea
                                            value={editedPayload}
                                            onChange={(e) => setEditedPayload(e.target.value)}
                                            className="w-full h-40 bg-transparent p-4 text-sm font-mono text-foreground focus:outline-none resize-none"
                                        />
                                        <div className="px-4 py-3 bg-foreground/5 border-t border-tech/20 flex justify-end">
                                            <button
                                                onClick={handleRetry}
                                                disabled={isRetrying}
                                                className="flex items-center gap-2 bg-accent hover:bg-accent/90 disabled:opacity-70 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                                            >
                                                {isRetrying ? (
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                ) : (
                                                    <RefreshCw size={16} />
                                                )}
                                                {isRetrying ? "Retrying..." : "Retry Transaction"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {!isDlqError && (
                            <div>
                                <div className="bg-foreground/5 border border-tech/20 rounded-xl overflow-hidden">
                                    <div className="px-4 py-2 bg-foreground/[0.03] text-xs font-mono font-medium text-foreground/70 border-b border-tech/20 flex justify-between">
                                        <span>Ingestion Payload</span>
                                        <span>POST /v1/messages</span>
                                    </div>
                                    <pre className="p-4 text-sm font-mono text-foreground/80 overflow-x-auto whitespace-pre-wrap">
                                        {log.payload}
                                    </pre>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "executions" && (
                    <div className="space-y-8">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Routing Timeline</h3>
                        <div className="relative border-l border-tech/30 ml-3 space-y-8">
                            <TimelineEvent
                                title="Request Ingested"
                                desc="Payload validated and enqueued via MassTransit."
                                time="10:39:18.102"
                                success
                            />
                            <TimelineEvent
                                title="Channel Routing: Fallback sequence"
                                desc="User prefers WhatsApp. Delivery attempted."
                                time="10:39:18.305"
                                success
                            />
                            {log.status === "Retrying" && (
                                <TimelineEvent
                                    title="Policy: Exponential Backoff"
                                    desc="Provider returned 429 Too Many Requests. Retrying in 3m."
                                    time="10:39:19.400"
                                    warning
                                />
                            )}
                            {isDlqError && (
                                <TimelineEvent
                                    title="Routing Failed (DLQ)"
                                    desc="Validation failed before sending to Provider. Missing variables."
                                    time="10:39:18.891"
                                    error
                                />
                            )}
                        </div>
                    </div>
                )}

                {activeTab === "provider" && (
                    <div className="space-y-6">
                        {!isDlqError ? (
                            <div className="bg-foreground/5 border border-tech/20 rounded-xl p-6 flex flex-col items-center justify-center text-center min-h-[200px]">
                                <Server className="text-foreground/30 mb-3" size={32} />
                                <h3 className="text-foreground/70 font-medium mb-1">Webhook Trace</h3>
                                <p className="text-sm text-foreground/50 max-w-sm">
                                    {log.status === "Retrying"
                                        ? "Waiting for provider final status..."
                                        : "Final webhook received successfully from Twilio/SendGrid."}
                                </p>
                            </div>
                        ) : (
                            <div className="bg-foreground/5 border border-tech/20 rounded-xl p-6 flex flex-col items-center justify-center text-center min-h-[200px]">
                                <AlertTriangle className="text-accent/50 mb-3" size={32} />
                                <h3 className="text-foreground/70 font-medium mb-1">No Provider Data</h3>
                                <p className="text-sm text-foreground/50 max-w-sm">
                                    The message never reached the provider due to an Application DLQ validation error.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

interface TimelineEventProps {
    title: string;
    desc: string;
    time: string;
    success?: boolean;
    warning?: boolean;
    error?: boolean;
}

function TimelineEvent({ title, desc, time, success, warning, error }: TimelineEventProps) {
    return (
        <div className="relative pl-6">
            <div className={cn(
                "absolute -left-1.5 top-1 w-3 h-3 rounded-full border-2 border-background",
                success ? "bg-primary" : warning ? "bg-yellow-500" : error ? "bg-accent" : "bg-tech"
            )} />
            <div className="flex justify-between items-start mb-1">
                <h4 className="text-sm font-semibold">{title}</h4>
                <span className="text-xs font-mono text-foreground/50">{time}</span>
            </div>
            <p className="text-sm text-foreground/60">{desc}</p>
        </div>
    );
}
