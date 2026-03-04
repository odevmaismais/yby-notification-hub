export default function StatusPage() {
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Platform Status</h1>
                <p className="text-foreground/60 font-sans">
                    Current operational status of Yby's global infrastructure.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl p-8 shadow-sm flex-1">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(5,46,22,0.8)] animate-pulse"></div>
                    <h2 className="text-xl font-medium">All Systems Operational</h2>
                </div>

                <ul className="space-y-4">
                    <li className="flex justify-between items-center pb-4 border-b border-tech/10">
                        <span className="text-foreground/80 font-medium">Message Routing API</span>
                        <span className="text-primary text-sm font-semibold">100% Uptime</span>
                    </li>
                    <li className="flex justify-between items-center pb-4 border-b border-tech/10">
                        <span className="text-foreground/80 font-medium">WhatsApp Delivery Engine</span>
                        <span className="text-primary text-sm font-semibold">100% Uptime</span>
                    </li>
                    <li className="flex justify-between items-center pb-4 border-b border-tech/10">
                        <span className="text-foreground/80 font-medium">Email Delivery Engine</span>
                        <span className="text-primary text-sm font-semibold">100% Uptime</span>
                    </li>
                    <li className="flex justify-between items-center pb-4 border-b border-tech/10">
                        <span className="text-foreground/80 font-medium">Reporting Dashboard</span>
                        <span className="text-primary text-sm font-semibold">99.98% Uptime</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
