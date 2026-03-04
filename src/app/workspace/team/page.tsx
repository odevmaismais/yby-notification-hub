import { Users } from "lucide-react";

export default function TeamPage() {
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Team Members</h1>
                <p className="text-foreground/60 font-sans">
                    Manage access controls and roles for your workspace.
                </p>
            </div>

            <div className="bg-background/60 backdrop-blur-xl border border-tech/20 rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-tech/20 bg-foreground/5 text-xs font-semibold text-foreground/70 uppercase tracking-wider">
                            <th className="p-4 pl-6">User</th>
                            <th className="p-4">Email</th>
                            <th className="p-4 pr-6 text-right">Role</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-tech/10">
                        <tr className="hover:bg-white/[0.02]">
                            <td className="p-4 pl-6 font-medium">Matheus Silva (You)</td>
                            <td className="p-4 text-sm text-foreground/70">matheus.silva@acme.inc</td>
                            <td className="p-4 pr-6 text-right">
                                <span className="inline-flex px-2 py-1 rounded-full text-xs font-semibold bg-foreground/10 text-foreground">Owner</span>
                            </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02]">
                            <td className="p-4 pl-6 font-medium">Ana Dev</td>
                            <td className="p-4 text-sm text-foreground/70">ana@acme.inc</td>
                            <td className="p-4 pr-6 text-right">
                                <span className="text-xs text-foreground/60">Admin</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
