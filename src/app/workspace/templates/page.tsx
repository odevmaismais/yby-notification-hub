export default function TemplatesPage() {
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Message Templates</h1>
                <p className="text-foreground/60 font-sans">
                    Design and manage reusable content across all channels.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl p-8 shadow-sm flex-1 flex flex-col items-center justify-center text-center">
                <h3 className="text-xl font-display font-semibold mb-2">Template Library</h3>
                <p className="text-foreground/60 max-w-md mb-8">
                    Create rich WhatsApp templates with buttons, visually appealing emails, or simple SMS texts.
                </p>
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-2.5 rounded-lg transition-colors">
                    Create Template
                </button>
            </div>
        </div>
    );
}
