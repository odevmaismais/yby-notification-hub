export default function ContactsPage() {
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Contacts</h1>
                <p className="text-foreground/60 font-sans">
                    Manage your audiences, segments, and recipient data.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl p-8 shadow-sm flex-1 flex flex-col items-center justify-center text-center">
                <h3 className="text-xl font-display font-semibold mb-2">No Contacts Found</h3>
                <p className="text-foreground/60 max-w-md mb-8">
                    Upload a CSV or use our API to sync your user base into Yby for targeted deliveries.
                </p>
                <button className="bg-white/10 border border-white/20 hover:bg-white/20 text-foreground font-medium px-6 py-2.5 rounded-lg transition-colors">
                    Import Contacts
                </button>
            </div>
        </div>
    );
}
