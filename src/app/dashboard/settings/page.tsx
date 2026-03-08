import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { User, Shield, CreditCard, ExternalLink, ArrowRight } from "lucide-react";

export default async function SettingsPage() {
    const session = await auth();
    const user = await prisma.user.findUnique({
        where: { id: session?.user?.id },
    });

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <header>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Account Settings</h1>
                <p style={{ color: 'hsl(var(--muted-foreground))' }}>Manage your preferences and subscription.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                {/* Profile / Niche */}
                <section className="glass" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'hsla(var(--primary), 0.1)', color: 'hsl(var(--primary))' }}>
                            <User size={24} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Business Profile</h2>
                            <p style={{ fontSize: '0.875rem' }}>Update your niche and personal information.</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }}>Email Address</label>
                            <input
                                disabled
                                type="text"
                                value={user?.email || ""}
                                style={{ padding: '0.75rem', borderRadius: 'var(--radius)', background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--muted-foreground))', cursor: 'not-allowed' }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Current Niche</label>
                            <div className="btn btn-secondary" style={{ width: 'fit-content', padding: '0.5rem 1rem', textTransform: 'capitalize' }}>
                                {user?.niche}
                            </div>
                            <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>To change your niche, please contact support or upgrade to Pro.</p>
                        </div>
                    </div>
                </section>

                {/* Subscription */}
                <section className="glass" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'hsla(var(--primary), 0.1)', color: 'hsl(var(--primary))' }}>
                            <CreditCard size={24} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Subscription Plan</h2>
                            <p style={{ fontSize: '0.875rem' }}>Manage your billing and plan details.</p>
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '1.5rem', background: 'hsla(var(--primary), 0.05)', border: '1px solid hsla(var(--primary), 0.2)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: '0.75rem', color: 'hsl(var(--primary))', fontWeight: 'bold' }}>CURRENT STATUS</div>
                            <div style={{ fontSize: '1.125rem', fontWeight: 'bold', textTransform: 'uppercase' }}>{user?.plan} PLAN</div>
                            <div style={{ fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }}>{user?.postsGenerated} posts generated this month</div>
                        </div>
                        <Link href="/pricing" className="btn btn-primary" style={{ gap: '0.5rem' }}>
                            Upgrade to Pro <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>

                {/* Legal */}
                <section className="glass" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'hsla(var(--primary), 0.1)', color: 'hsl(var(--primary))' }}>
                            <Shield size={24} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Legal & Compliance</h2>
                            <p style={{ fontSize: '0.875rem' }}>Privacy policy and terms of service.</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <Link href="/privacy" className="btn btn-secondary" style={{ width: 'fit-content', gap: '0.5rem' }}>
                            Privacy Policy <ExternalLink size={14} />
                        </Link>
                        <Link href="/terms" className="btn btn-secondary" style={{ width: 'fit-content', gap: '0.5rem' }}>
                            Terms of Service <ExternalLink size={14} />
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
