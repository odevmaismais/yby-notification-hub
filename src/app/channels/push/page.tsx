"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Smartphone, UploadCloud } from "lucide-react";

export default function PushChannel() {
    const { mobileApps, addMobileApp } = useGlobalContext();
    const [isAdding, setIsAdding] = useState(false);

    // Form State
    const [appName, setAppName] = useState("");
    const [bundleId, setBundleId] = useState("");
    const [platform, setPlatform] = useState<"iOS" | "Android">("iOS");
    const [fileName, setFileName] = useState<string | null>(null);

    const handleAddApp = (e: React.FormEvent) => {
        e.preventDefault();
        if (!appName || !bundleId) return;

        addMobileApp({ name: appName, bundleId, platform });

        setIsAdding(false);
        setAppName("");
        setBundleId("");
        setFileName(null);
    };
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Push Notifications</h1>
                <p className="text-foreground/60 font-sans">
                    Manage APNs (iOS) and FCM (Android) certificates.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl p-8 shadow-sm flex-1 flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {mobileApps.map(app => (
                        <div key={app.id} className="border border-tech/20 bg-background/50 p-5 rounded-2xl flex flex-col justify-between hover:border-tech/40 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${app.platform === 'iOS' ? 'bg-primary/10 text-primary' : 'bg-[#3DDC84]/10 text-[#3DDC84]'}`}>
                                    <Smartphone size={20} />
                                </div>
                                <span className="inline-flex px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-background border border-tech/20 text-foreground/70">
                                    {app.platform}
                                </span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-foreground mb-1">{app.name}</h4>
                                <p className="text-xs font-mono text-foreground/50 truncate" title={app.bundleId}>{app.bundleId}</p>
                            </div>
                        </div>
                    ))}

                    <button
                        onClick={() => setIsAdding(true)}
                        className="border border-dashed border-tech/30 bg-white/[0.02] hover:bg-white/[0.04] p-5 rounded-2xl flex flex-col items-center justify-center transition-colors min-h-[140px] gap-3"
                    >
                        <div className="w-10 h-10 rounded-full bg-tech/10 text-foreground/60 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                        </div>
                        <span className="text-sm font-medium text-foreground/80">Add Mobile App</span>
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
                            className="relative w-full max-w-md bg-[#0A0A0A] border border-tech/20 rounded-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="px-6 py-5 border-b border-tech/10 flex items-center justify-between">
                                <h2 className="text-lg font-display font-semibold">Configure Mobile Push</h2>
                                <button
                                    onClick={() => setIsAdding(false)}
                                    className="p-2 hover:bg-white/5 rounded-lg transition-colors text-foreground/60 hover:text-foreground"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6">
                                <form id="app-form" onSubmit={handleAddApp} className="space-y-5">
                                    <div className="grid grid-cols-2 gap-3 mb-2">
                                        <button
                                            type="button"
                                            onClick={() => setPlatform('iOS')}
                                            className={`py-2 px-4 rounded-lg text-sm font-medium border transition-colors flex items-center justify-center gap-2 ${platform === 'iOS' ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-background/50 border-tech/20 text-foreground/60 hover:border-tech/40'}`}
                                        >
                                            Apple iOS
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPlatform('Android')}
                                            className={`py-2 px-4 rounded-lg text-sm font-medium border transition-colors flex items-center justify-center gap-2 ${platform === 'Android' ? 'bg-[#3DDC84]/10 border-[#3DDC84]/30 text-[#3DDC84]' : 'bg-background/50 border-tech/20 text-foreground/60 hover:border-tech/40'}`}
                                        >
                                            Android (FCM)
                                        </button>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            App Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={appName}
                                            onChange={(e) => setAppName(e.target.value)}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                            placeholder="e.g. Globex Consumer App"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            {platform === 'iOS' ? 'Bundle ID' : 'Package Name'}
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={bundleId}
                                            onChange={(e) => setBundleId(e.target.value)}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                            placeholder={platform === 'iOS' ? 'com.company.app' : 'com.company.android.app'}
                                        />
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            {platform === 'iOS' ? 'APNs Auth Key (.p8)' : 'Service Account JSON'}
                                        </label>
                                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-tech/20 border-dashed rounded-xl hover:border-primary/50 transition-colors bg-white/[0.01] cursor-pointer group" onClick={() => {
                                            const fakeNames = platform === 'iOS' ? ['AuthKey_8J23ABCD.p8', 'Production_APNs.p8'] : ['firebase-adminsdk-v9x.json', 'google-services.json'];
                                            setFileName(fakeNames[Math.floor(Math.random() * fakeNames.length)]);
                                        }}>
                                            <div className="space-y-2 text-center">
                                                <UploadCloud className="mx-auto h-8 w-8 text-foreground/40 group-hover:text-primary transition-colors" />
                                                <div className="flex flex-col text-sm text-foreground/60">
                                                    {fileName ? (
                                                        <span className="font-mono text-primary truncate max-w-[200px]">{fileName}</span>
                                                    ) : (
                                                        <>
                                                            <span className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer">
                                                                Click to browse
                                                            </span>
                                                            <p className="text-xs">or drag and drop file here</p>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>

                            <div className="p-6 pt-4 border-t border-tech/10 bg-white/[0.02]">
                                <button
                                    type="submit"
                                    form="app-form"
                                    disabled={!appName || !bundleId || !fileName}
                                    className="w-full bg-[#052E16] hover:bg-[#052E16]/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    Register App
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
