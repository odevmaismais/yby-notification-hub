"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

// --- Types ---

export type LogStatus = "Delivered" | "Retrying" | "Failed";
export type Channel = "WhatsApp" | "Email" | "SMS" | "Push";

export interface LogEntry {
    id: string;
    tenantId: string;
    templateId: string;
    recipient: string;
    channel: Channel;
    status: LogStatus;
    timestamp: string;
    error?: string;
    payload: string;
}

export interface User {
    name: string;
    email: string;
    avatarUrl: string;
}

export type ProviderStatus = "Connected" | "Disconnected";

export interface Provider {
    id: string;
    name: "SendGrid" | "Twilio" | "Meta WhatsApp" | "Push (FCM/APNS)";
    channel: Channel;
    status: ProviderStatus;
    keys?: string; // masked keys
}

export interface Webhook {
    id: string;
    url: string;
    events: string[];
    status: "Active" | "Failed";
    lastDelivery: string;
}

export interface Template {
    id: string;
    name: string;
    channel: Channel;
    status: "Approved" | "Pending" | "Rejected";
    updatedAt: string;
}

export interface ApiKey {
    id: string;
    name: string;
    keyPreview: string;
    createdAt: string;
    status: "Active" | "Revoked";
}

export interface SendingDomain {
    id: string;
    domain: string;
    status: "Verified" | "Pending";
    records: { type: string; host: string; value: string }[];
}

export interface MobileApp {
    id: string;
    name: string;
    bundleId: string;
    platform: "iOS" | "Android";
}

export interface GlobalState {
    user: User | null;
    credits: number;
    isSandbox: boolean;
    logs: LogEntry[];
    providers: Provider[];
    webhooks: Webhook[];
    templates: Template[];
    apiKeys: ApiKey[];
    sendingDomains: SendingDomain[];
    mobileApps: MobileApp[];

    // Actions
    login: (user: User) => void;
    logout: () => void;
    addCredits: (amount: number) => void;
    toggleEnvironment: () => void;
    retryLog: (id: string, newPayload: string) => Promise<void>;
    connectProvider: (id: string, keys: string) => void;
    addWebhook: (webhook: Omit<Webhook, "id" | "status" | "lastDelivery">) => void;
    createApiKey: (name: string) => string; // Returns the full key temporarily
    addDomain: (domain: string) => void;
    verifyDomain: (id: string) => void;
    addMobileApp: (app: Omit<MobileApp, "id">) => void;
    addTemplate: (template: Omit<Template, "id" | "status" | "updatedAt">) => void;
}

// --- Initial Mock Data ---

const initialLogs: LogEntry[] = [
    {
        id: "req_8f7b2c9a",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_order_placed",
        recipient: "+55 11 99999-1234",
        channel: "WhatsApp",
        status: "Delivered",
        timestamp: "2026-03-04 10:45:12.304",
        payload: `{\n  "template_id": "tpl_order_placed",\n  "recipient": "+55 11 99999-1234",\n  "variables": {\n    "nome_cliente": "Ana Silva",\n    "pedido_id": "#43891"\n  }\n}`
    },
    {
        id: "req_3d5a1b8c",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_welcome_user",
        recipient: "user@example.com",
        channel: "Email",
        status: "Retrying",
        timestamp: "2026-03-04 10:42:05.122",
        error: "Soft Bounce: Mailbox full or temporarily unavailable. Retrying in 3m.",
        payload: `{\n  "template_id": "tpl_welcome_user",\n  "recipient": "user@example.com",\n  "variables": {\n    "nome_cliente": "João Souza"\n  }\n}`
    },
    {
        id: "req_9e4c2f1d",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_payment_reminder",
        recipient: "+55 21 98888-5678",
        channel: "SMS",
        status: "Failed",
        timestamp: "2026-03-04 10:39:18.891",
        error: "Application DLQ: Falha da validação. Variável 'nome_cliente' ausente no payload original.",
        payload: `{\n  "template_id": "tpl_payment_reminder",\n  "recipient": "+55 21 98888-5678",\n  "variables": {\n    "valor_fatura": "R$ 150,00",\n    "vencimento": "05/03/2026"\n    // "nome_cliente" is missing\n  }\n}`
    },
    {
        id: "req_1a2b3c4d",
        tenantId: "tnt_globex",
        templateId: "tpl_auth_otp",
        recipient: "+1 415 555-0198",
        channel: "WhatsApp",
        status: "Delivered",
        timestamp: "2026-03-04 10:35:44.012",
        payload: `{\n  "template_id": "tpl_auth_otp",\n  "recipient": "+1 415 555-0198",\n  "variables": {\n    "code": "849201"\n  }\n}`
    },
    {
        id: "req_5f6e7d8c",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_marketing_promo",
        recipient: "mario@example.com",
        channel: "Email",
        status: "Delivered",
        timestamp: "2026-03-04 10:30:11.942",
        payload: `{\n  "template_id": "tpl_marketing_promo",\n  "recipient": "mario@example.com",\n  "variables": {\n    "discount": "20%",\n    "expire_date": "10/03/2026"\n  }\n}`
    },
    {
        id: "req_2a3b4c5d",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_marketing_promo",
        recipient: "invalid-email@domain.com",
        channel: "Email",
        status: "Failed",
        timestamp: "2026-03-04 10:30:11.942",
        error: "Hard Bounce: Recipient email address is permanently invalid.",
        payload: `{\n  "template_id": "tpl_marketing_promo",\n  "recipient": "invalid-email@domain.com",\n  "variables": {\n    "discount": "20%",\n    "expire_date": "10/03/2026"\n  }\n}`
    },
    {
        id: "req_7g8h9i0j",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_shipping_update",
        recipient: "+55 11 97777-4321",
        channel: "SMS",
        status: "Delivered",
        timestamp: "2026-03-04 09:15:22.111",
        payload: `{\n  "template_id": "tpl_shipping_update",\n  "recipient": "+55 11 97777-4321",\n  "variables": {\n    "tracking_code": "BR987654321Correios",\n    "status": "Em rota de entrega"\n  }\n}`
    },
    {
        id: "req_9k8j7h6g",
        tenantId: "tnt_globex",
        templateId: "tpl_system_alert",
        recipient: "devops@globex.inc",
        channel: "Email",
        status: "Delivered",
        timestamp: "2026-03-04 08:05:01.000",
        payload: `{\n  "template_id": "tpl_system_alert",\n  "recipient": "devops@globex.inc",\n  "variables": {\n    "severity": "CRITICAL",\n    "message": "Database write latency exceeding 5s."\n  }\n}`
    },
    {
        id: "req_1z2x3c4v",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_appointment_reminder",
        recipient: "+1 212 555-4000",
        channel: "WhatsApp",
        status: "Retrying",
        timestamp: "2026-03-04 07:30:45.555",
        error: "Meta API Rate Limit Exceeded. Backoff active.",
        payload: `{\n  "template_id": "tpl_appointment_reminder",\n  "recipient": "+1 212 555-4000",\n  "variables": {\n    "date": "05/03/2026",\n    "time": "14:30 EST"\n  }\n}`
    },
    {
        id: "req_5b6n7m8m",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_cart_abandonment",
        recipient: "claire@example.com",
        channel: "Email",
        status: "Delivered",
        timestamp: "2026-03-03 23:45:10.101",
        payload: `{\n  "template_id": "tpl_cart_abandonment",\n  "recipient": "claire@example.com",\n  "variables": {\n    "cart_url": "https://store.acme.corp/cart/recover?id=8891",\n    "item_count": "3"\n  }\n}`
    },
    {
        id: "req_8m7n6b5v",
        tenantId: "tnt_globex",
        templateId: "tpl_login_alert",
        recipient: "user99@globex.inc",
        channel: "Push",
        status: "Delivered",
        timestamp: "2026-03-03 20:12:33.444",
        payload: `{\n  "template_id": "tpl_login_alert",\n  "recipient": "device_token_xyz987",\n  "variables": {\n    "device": "iPhone 15 Pro",\n    "location": "São Paulo, BR"\n  }\n}`
    },
    {
        id: "req_4c3x2z1a",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_newsletter_march",
        recipient: "subscriber@domain.com",
        channel: "Email",
        status: "Delivered",
        timestamp: "2026-03-03 15:00:00.000",
        payload: `{\n  "template_id": "tpl_newsletter_march",\n  "recipient": "subscriber@domain.com",\n  "variables": {}\n}`
    },
    {
        id: "req_0p9o8i7u",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_password_reset",
        recipient: "+55 21 96666-5555",
        channel: "SMS",
        status: "Failed",
        timestamp: "2026-03-03 14:22:11.999",
        error: "Carrier Delivery Failed: Number unreachable or blocked.",
        payload: `{\n  "template_id": "tpl_password_reset",\n  "recipient": "+55 21 96666-5555",\n  "variables": {\n    "reset_link": "https://acme.corp/reset/xyz123"\n  }\n}`
    },
    {
        id: "req_1q2w3e4r",
        tenantId: "tnt_globex",
        templateId: "tpl_auth_otp",
        recipient: "+44 7700 900077",
        channel: "WhatsApp",
        status: "Delivered",
        timestamp: "2026-03-03 10:15:30.222",
        payload: `{\n  "template_id": "tpl_auth_otp",\n  "recipient": "+44 7700 900077",\n  "variables": {\n    "code": "193847"\n  }\n}`
    },
    {
        id: "req_5t6y7u8i",
        tenantId: "tnt_acme_corp",
        templateId: "tpl_survey_feedback",
        recipient: "customer@company.com",
        channel: "Email",
        status: "Delivered",
        timestamp: "2026-03-02 09:00:05.555",
        payload: `{\n  "template_id": "tpl_survey_feedback",\n  "recipient": "customer@company.com",\n  "variables": {\n    "survey_link": "https://feedback.acme.corp/s/9988"\n  }\n}`
    }
];

const initialProviders: Provider[] = [
    { id: "prov_sg_1", name: "SendGrid", channel: "Email", status: "Connected", keys: "SG.xxxx...89ab" },
    { id: "prov_tw_1", name: "Twilio", channel: "SMS", status: "Connected", keys: "ACxxxx...cdef" },
    { id: "prov_wa_1", name: "Meta WhatsApp", channel: "WhatsApp", status: "Disconnected" },
    { id: "prov_fcm_1", name: "Push (FCM/APNS)", channel: "Push", status: "Disconnected" },
];

const initialWebhooks: Webhook[] = [
    { id: "wh_prod_events", url: "https://api.acme.corp/webhooks/yby-events", events: ["message.delivered", "message.failed"], status: "Active", lastDelivery: "2026-03-04 10:45:13.000" },
    { id: "wh_analytics", url: "https://analytics.acme.corp/ingest/communications", events: ["*"], status: "Active", lastDelivery: "2026-03-04 10:45:13.100" },
];

const initialTemplates: Template[] = [
    { id: "tpl_order_placed", name: "Order Confirmation", channel: "WhatsApp", status: "Approved", updatedAt: "2026-02-15" },
    { id: "tpl_welcome_user", name: "Welcome Email Flow", channel: "Email", status: "Approved", updatedAt: "2026-01-20" },
    { id: "tpl_payment_reminder", name: "Late Payment Warning", channel: "SMS", status: "Approved", updatedAt: "2026-02-28" },
    { id: "tpl_auth_otp", name: "2FA Verification Code", channel: "WhatsApp", status: "Approved", updatedAt: "2026-03-01" },
    { id: "tpl_marketing_promo", name: "Spring Sale Blast", channel: "Email", status: "Pending", updatedAt: "2026-03-04" },
];

const initialApiKeys: ApiKey[] = [
    { id: "key_live_1", name: "Production Mailer", keyPreview: "yby_live_••••••••••••8f2a", createdAt: "Oct 12, 2025", status: "Active" },
    { id: "key_test_1", name: "Old Staging Key", keyPreview: "yby_test_••••••••••••3b9c", createdAt: "Jun 04, 2025", status: "Revoked" }
];

const initialSendingDomains: SendingDomain[] = [
    { id: "dom_1", domain: "mailer.acme.corp", status: "Verified", records: [] }
];

const initialMobileApps: MobileApp[] = [
    { id: "app_1", name: "Globex Consumer iOS", bundleId: "com.globex.consumer", platform: "iOS" }
];

// --- Context Definition ---

const GlobalContext = createContext<GlobalState | undefined>(undefined);

export function GlobalProvider({ children }: { children: ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();

    const [user, setUser] = useState<User | null>(null);
    const [credits, setCredits] = useState<number>(132105);
    const [isSandbox, setIsSandbox] = useState<boolean>(true);
    const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
    const [providers, setProviders] = useState<Provider[]>(initialProviders);
    const [webhooks, setWebhooks] = useState<Webhook[]>(initialWebhooks);
    const [templates, setTemplates] = useState<Template[]>(initialTemplates);
    const [apiKeys, setApiKeys] = useState<ApiKey[]>(initialApiKeys);
    const [sendingDomains, setSendingDomains] = useState<SendingDomain[]>(initialSendingDomains);
    const [mobileApps, setMobileApps] = useState<MobileApp[]>(initialMobileApps);

    // Client-side route protection (very basic version for the mock)
    useEffect(() => {
        // If we're not logged in, and trying to access a protected route (anything other than /login, etc)
        const isPublicRoute = pathname === "/login" || pathname === "/onboarding";

        if (!user && !isPublicRoute) {
            router.push("/login");
        } else if (user && pathname === "/login") {
            router.push("/");
        }
    }, [user, pathname, router]);

    const login = (userData: User) => {
        setUser(userData);
        router.push("/");
    };

    const logout = () => {
        setUser(null);
        router.push("/login");
    };

    const addCredits = (amount: number) => {
        setCredits((prev) => prev + amount);
    };

    const toggleEnvironment = () => {
        setIsSandbox((prev) => !prev);
    };

    const retryLog = async (id: string, newPayload: string) => {
        // Simulate network delay for the DLQ retry
        await new Promise(resolve => setTimeout(resolve, 2000));

        setLogs((prevLogs) =>
            prevLogs.map(log => {
                if (log.id === id) {
                    return {
                        ...log,
                        status: "Delivered",
                        payload: newPayload,
                        error: undefined // Clear error on retry success
                    };
                }
                return log;
            })
        );
    };

    const connectProvider = (id: string, keys: string) => {
        setProviders(prev => prev.map(p =>
            p.id === id ? { ...p, status: "Connected" as ProviderStatus, keys } : p
        ));
    };

    const addWebhook = (webhook: Omit<Webhook, "id" | "status" | "lastDelivery">) => {
        const newWebhook: Webhook = {
            ...webhook,
            id: `wh_${Math.random().toString(36).substr(2, 9)}`,
            status: "Active",
            lastDelivery: "Never"
        };
        setWebhooks(prev => [...prev, newWebhook]);
    };

    const createApiKey = (name: string) => {
        const fullKey = `yby_live_${Math.random().toString(36).substr(2, 24)}`;
        const keyPreview = `yby_live_••••••••••••${fullKey.slice(-4)}`;

        const newKey: ApiKey = {
            id: `key_${Math.random().toString(36).substr(2, 9)}`,
            name,
            keyPreview,
            createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            status: "Active"
        };

        setApiKeys(prev => [newKey, ...prev]);
        return fullKey;
    };

    const addDomain = (domain: string) => {
        const newDomain: SendingDomain = {
            id: `dom_${Math.random().toString(36).substr(2, 9)}`,
            domain,
            status: "Pending",
            records: [
                { type: "TXT", host: `yby._domainkey.${domain}`, value: "v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBA..." },
                { type: "CNAME", host: `email.${domain}`, value: "send.yby.dev" }
            ]
        };
        setSendingDomains(prev => [...prev, newDomain]);
    };

    const verifyDomain = (id: string) => {
        setSendingDomains(prev => prev.map(d =>
            d.id === id ? { ...d, status: "Verified" } : d
        ));
    };

    const addMobileApp = (app: Omit<MobileApp, "id">) => {
        const newApp: MobileApp = {
            ...app,
            id: `app_${Math.random().toString(36).substr(2, 9)}`
        };
        setMobileApps(prev => [...prev, newApp]);
    };

    const addTemplate = (template: Omit<Template, "id" | "status" | "updatedAt">) => {
        const newTemplate: Template = {
            ...template,
            id: `tpl_${Math.random().toString(36).substr(2, 9)}`,
            status: "Pending",
            updatedAt: new Date().toISOString().split('T')[0]
        };
        setTemplates(prev => [newTemplate, ...prev]);
    };

    const value: GlobalState = {
        user,
        credits,
        isSandbox,
        logs,
        providers,
        webhooks,
        templates,
        apiKeys,
        sendingDomains,
        mobileApps,
        login,
        logout,
        addCredits,
        toggleEnvironment,
        retryLog,
        connectProvider,
        addWebhook,
        createApiKey,
        addDomain,
        verifyDomain,
        addMobileApp,
        addTemplate
    };

    return (
        <GlobalContext.Provider value={value}>
            {children}
        </GlobalContext.Provider>
    );
}

export function useGlobalContext() {
    const context = useContext(GlobalContext);
    if (context === undefined) {
        throw new Error("useGlobalContext must be used within a GlobalProvider");
    }
    return context;
}
