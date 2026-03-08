import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { History, Linkedin, Instagram, Facebook, Copy, Calendar } from "lucide-react";

export default async function HistoryPage() {
    const session = await auth();
    const posts = await prisma.post.findMany({
        where: { userId: session?.user?.id },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <header>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Post History</h1>
                <p style={{ color: 'hsl(var(--muted-foreground))' }}>All your generated content in one place.</p>
            </header>

            {posts.length === 0 ? (
                <div className="glass" style={{ padding: '4rem', textAlign: 'center', opacity: 0.5 }}>
                    <History size={48} style={{ margin: '0 auto 1rem' }} />
                    <p>No posts generated yet. Start creating content from the dashboard!</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                    {posts.map((post) => (
                        <div key={post.id} className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 'bold', fontSize: '0.875rem' }}>
                                    {getPlatformIcon(post.platform)}
                                    {post.platform.toUpperCase()}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                                    <Calendar size={14} />
                                    {new Date(post.createdAt).toLocaleDateString()}
                                </div>
                            </div>

                            <div style={{ padding: '1rem', borderRadius: 'var(--radius)', background: 'hsla(0, 0%, 100%, 0.02)', fontSize: '0.925rem', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                {post.content}
                                <div style={{ marginTop: '1rem', color: 'hsl(var(--primary))', fontWeight: 'bold' }}>
                                    {post.hashtags}
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <button className="btn btn-secondary" style={{ gap: '0.5rem', fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                                    <Copy size={14} /> Copy Content
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function getPlatformIcon(platform: string) {
    switch (platform) {
        case "linkedin": return <Linkedin size={18} />;
        case "instagram": return <Instagram size={18} />;
        case "facebook": return <Facebook size={18} />;
        default: return null;
    }
}
