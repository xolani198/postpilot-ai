import Link from "next/link";
import { LayoutDashboard, History, Settings, LogOut, Sparkles } from "lucide-react";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session) {
        redirect("/auth/signin");
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <aside className="glass" style={{ width: '280px', padding: '2rem', borderRight: '1px solid hsl(var(--border))', display: 'flex', flexDirection: 'column', gap: '2rem', borderRadius: '0' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'hsl(var(--primary))', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sparkles size={24} /> PostPilot
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <SidebarLink href="/dashboard" icon={<LayoutDashboard size={20} />} text="Dashboard" />
                    <SidebarLink href="/dashboard/history" icon={<History size={20} />} text="Post History" />
                    <SidebarLink href="/dashboard/settings" icon={<Settings size={20} />} text="Settings" />
                </nav>

                <div style={{ padding: '1rem', borderRadius: 'var(--radius)', background: 'hsla(var(--primary), 0.1)', border: '1px solid hsla(var(--primary), 0.2)', marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.75rem', color: 'hsl(var(--primary))', fontWeight: 'bold', marginBottom: '0.25rem' }}>FREE PLAN</div>
                    <div style={{ fontSize: '0.875rem' }}>5 posts remaining</div>
                </div>

                <form action={async () => {
                    "use server";
                    await signOut();
                }}>
                    <button className="btn btn-secondary" style={{ width: '100%', gap: '0.5rem', justifyContent: 'flex-start' }}>
                        <LogOut size={18} /> Sign Out
                    </button>
                </form>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    {children}
                </div>
            </main>
        </div>
    );
}

function SidebarLink({ href, icon, text }: { href: string, icon: React.ReactNode, text: string }) {
    return (
        <Link href={href} className="btn" style={{ justifyContent: 'flex-start', gap: '1rem', padding: '0.75rem 1rem', background: 'transparent', color: 'hsl(var(--muted-foreground))' }}>
            {icon}
            {text}
        </Link>
    );
}
