export default function WebhooksPage() {
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Webhooks</h1>
                <p className="text-foreground/60 font-sans">
                    Receive real-time event notifications via HTTP POST payloads.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl p-8 shadow-sm flex-1 flex flex-col items-center justify-center text-center">
                <h3 className="text-xl font-display font-semibold mb-2">No Webhooks Set</h3>
                <p className="text-foreground/60 max-w-md mb-8">
                    Configure an endpoint to receive delivery reports, inbound messages, and tenant status updates.
                </p>
                <button className="bg-white/10 border border-white/20 hover:bg-white/20 text-foreground font-medium px-6 py-2.5 rounded-lg transition-colors">
                    Add Webhook Endpoint
                </button>
            </div>
        </div>
    );
}
