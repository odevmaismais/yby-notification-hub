"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGlobalContext } from "@/context/GlobalContext";
import {
    LayoutDashboard,
    MessageCircle,
    MessageSquare,
    Mail,
    Bell,
    Activity,
    Key,
    Webhook,
    BookOpen,
    Users,
    Contact,
    FileText,
    ActivitySquare,
    Settings,
    CloudLightning,
    LogOut
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

type NavItem = { name: string; href: string; icon: React.FC<any>; external?: boolean };
type NavGroup = { title: string; items: NavItem[] };

const navigationGroups: NavGroup[] = [
    {
        title: "OVERVIEW",
        items: [
            { name: "Overview", href: "/", icon: LayoutDashboard },
        ]
    },
    {
        title: "CHANNELS",
        items: [
            { name: "WhatsApp", href: "/channels/whatsapp", icon: MessageCircle },
            { name: "SMS", href: "/channels/sms", icon: MessageSquare },
            { name: "Emails", href: "/channels/email", icon: Mail },
            { name: "Push", href: "/channels/push", icon: Bell },
        ]
    },
    {
        title: "DEVELOPER",
        items: [
            { name: "Logs", href: "/logs", icon: Activity },
            { name: "API Keys", href: "/developer/api-keys", icon: Key },
            { name: "Webhooks", href: "/developer/webhooks", icon: Webhook },
            { name: "Documentation", href: "#", icon: BookOpen, external: true },
        ]
    },
    {
        title: "WORKSPACE",
        items: [
            { name: "Billing", href: "/workspace/billing", icon: CloudLightning },
            { name: "Team", href: "/workspace/team", icon: Users },
            { name: "Contacts", href: "/workspace/contacts", icon: Contact },
            { name: "Templates", href: "/workspace/templates", icon: FileText },
            { name: "Platform status", href: "/workspace/status", icon: ActivitySquare },
            { name: "Settings", href: "/settings", icon: Settings },
        ]
    }
];

export function Sidebar() {
    const pathname = usePathname();
    const { user, credits, isSandbox, logout } = useGlobalContext();
    const maxCredits = 150000;
    const creditsPercentage = Math.min((credits / maxCredits) * 100, 100);

    return (
        <div className="flex h-full w-[260px] flex-col bg-[#0A0A0A] border-r border-tech/10">
            {/* Header / Logo */}
            <div className="flex items-center justify-between px-4 py-5 mb-2">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white shadow-sm ring-1 ring-white/10">
                        <span className="font-display font-bold text-lg leading-none">Y</span>
                    </div>
                    <span className="font-display font-medium text-sm text-foreground/90">Yby Platform</span>
                </div>
            </div>

            {/* Navigation Lists */}
            <nav className="flex-1 overflow-y-auto px-3 space-y-6 pb-6 custom-scrollbar">
                {navigationGroups.map((group) => (
                    <div key={group.title} className="mb-8">
                        <h3 className="px-4 text-xs font-semibold text-foreground/40 uppercase tracking-wider mb-2">
                            {group.title}
                        </h3>
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        target={item.external ? "_blank" : undefined}
                                        rel={item.external ? "noopener noreferrer" : undefined}
                                        className={cn(
                                            "group flex items-center justify-between gap-3 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                                            isActive
                                                ? "bg-primary/10 text-primary"
                                                : "text-foreground/70 hover:bg-white/5 hover:text-foreground/90"
                                        )}
                                    >
                                        <div className="flex items-center gap-3">
                                            <item.icon
                                                size={16}
                                                strokeWidth={isActive ? 2.5 : 2}
                                                className={cn(
                                                    "transition-colors",
                                                    isActive ? "text-primary" : "text-foreground/40 group-hover:text-foreground/70"
                                                )}
                                            />
                                            {item.name}
                                        </div>
                                        {item.external && (
                                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground/40"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                            </div>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-tech/10 bg-[#0A0A0A] space-y-4">
                {/* Credits Progress */}
                <div className="bg-white/5 border border-white/5 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[11px] font-medium text-foreground/60 uppercase tracking-wider">Credits</span>
                        <span className="text-xs font-mono font-medium text-foreground/90">
                            {isSandbox ? "∞ (Sandbox)" : credits.toLocaleString()}
                        </span>
                    </div>
                    <div className="w-full h-1.5 bg-black rounded-full overflow-hidden mb-3">
                        <div
                            className={cn("h-full transition-all duration-1000", isSandbox ? "bg-accent" : "bg-primary")}
                            style={{ width: isSandbox ? '100%' : `${creditsPercentage}%` }}
                        ></div>
                    </div>

                    {/* User Profile */}
                    <div className="flex items-center justify-between border-t border-tech/10 pt-3">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-tech/20 overflow-hidden border border-white/10 shrink-0">
                                {user?.avatarUrl ? (
                                    <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-xs font-bold bg-primary text-white">
                                        {user?.name?.charAt(0) || "U"}
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col min-w-0">
                                <span className="text-sm font-medium text-foreground truncate max-w-[120px]">
                                    {user?.name || "Guest"}
                                </span>
                                <span className="text-[10px] font-mono text-foreground/50 truncate max-w-[120px]">
                                    {user?.email || "No email"}
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            title="Logout"
                            className="text-foreground/40 hover:text-foreground/90 transition-colors p-1"
                        >
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
