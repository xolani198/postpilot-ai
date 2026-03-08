"use client";

import { useState } from "react";
import { Sparkles, Copy, Check, Send, RotateCcw, Layout, Instagram, Linkedin, Facebook } from "lucide-react";

const PLATFORMS = [
    { id: "linkedin", name: "LinkedIn", icon: <Linkedin size={18} /> },
    { id: "instagram", name: "Instagram", icon: <Instagram size={18} /> },
    { id: "facebook", name: "Facebook", icon: <Facebook size={18} /> },
];

const TONES = ["Professional", "Friendly", "Inspiring", "Urgent", "Informative"];

export default function DashboardPage() {
    const [topic, setTopic] = useState("");
    const [platform, setPlatform] = useState("linkedin");
    const [tone, setTone] = useState("Professional");
    const [loading, setLoading] = useState(false);
    const [generatedPost, setGeneratedPost] = useState<{ text: string; hashtags: string } | null>(null);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!topic) return;
        setLoading(true);
        setGeneratedPost(null);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ topic, platform, tone }),
            });

            if (res.ok) {
                const data = await res.json();
                setGeneratedPost(data);
            } else {
                alert("Failed to generate post. Please check your API key.");
            }
        } catch (error) {
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (!generatedPost) return;
        const fullText = `${generatedPost.text}\n\n${generatedPost.hashtags}`;
        navigator.clipboard.writeText(fullText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <header>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back!</h1>
                <p style={{ color: 'hsl(var(--muted-foreground))' }}>What are we posting today?</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '2rem' }}>
                {/* Input Column */}
                <section className="glass" style={{ padding: '2rem', height: 'fit-content' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Post Composer</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Target Platform</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {PLATFORMS.map((p) => (
                                    <button
                                        key={p.id}
                                        onClick={() => setPlatform(p.id)}
                                        style={{
                                            flex: 1,
                                            padding: '0.75rem',
                                            borderRadius: 'var(--radius)',
                                            border: '1px solid',
                                            borderColor: platform === p.id ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                                            background: platform === p.id ? 'hsla(var(--primary), 0.1)' : 'transparent',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            fontSize: '0.875rem',
                                            color: platform === p.id ? 'white' : 'hsl(var(--muted-foreground))'
                                        }}
                                    >
                                        {p.icon} {p.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Topic or Key Talking Points</label>
                            <textarea
                                placeholder="Ex: 3-bedroom listing in Sandton with a pool. Price R3.2M. Open house Sunday 2-4pm."
                                style={{
                                    width: '100%',
                                    height: '120px',
                                    padding: '1rem',
                                    borderRadius: 'var(--radius)',
                                    background: 'hsl(var(--input))',
                                    border: '1px solid hsl(var(--border))',
                                    color: 'white',
                                    resize: 'none',
                                    fontSize: '0.875rem'
                                }}
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Desired Tone</label>
                            <select
                                style={{
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius)',
                                    background: 'hsl(var(--input))',
                                    border: '1px solid hsl(var(--border))',
                                    color: 'white',
                                    cursor: 'pointer'
                                }}
                                value={tone}
                                onChange={(e) => setTone(e.target.value)}
                            >
                                {TONES.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={handleGenerate}
                            disabled={loading || !topic}
                            style={{ gap: '0.5rem', marginTop: '1rem' }}
                        >
                            {loading ? "Generating..." : <><Sparkles size={18} /> Generate Social Post</>}
                        </button>
                    </div>
                </section>

                {/* Output Column */}
                <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass" style={{ flex: 1, padding: '2rem', position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <h2 style={{ fontSize: '1.25rem' }}>Generated Content</h2>

                        {!generatedPost && !loading && (
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem', opacity: 0.5 }}>
                                <Layout size={48} />
                                <p>Generated content will appear here.</p>
                            </div>
                        )}

                        {loading && (
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1rem' }}>
                                <RotateCcw size={32} className="animate-spin" style={{ color: 'hsl(var(--primary))' }} />
                                <p>AI is crafting your post...</p>
                            </div>
                        )}

                        {generatedPost && (
                            <>
                                <div style={{ flex: 1, padding: '1.5rem', borderRadius: 'var(--radius)', background: 'hsla(0, 0%, 100%, 0.03)', border: '1px solid hsla(0, 0%, 100%, 0.05)', fontSize: '1rem', lineHeight: '1.6', color: 'hsl(var(--foreground))', whiteSpace: 'pre-wrap' }}>
                                    {generatedPost.text}
                                    <div style={{ marginTop: '1.5rem', color: 'hsl(var(--primary))', fontWeight: '500' }}>
                                        {generatedPost.hashtags}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button
                                        className="btn btn-primary"
                                        onClick={copyToClipboard}
                                        style={{ flex: 1, gap: '0.5rem' }}
                                    >
                                        {copied ? <><Check size={18} /> Copied</> : <><Copy size={18} /> Copy to Clipboard</>}
                                    </button>
                                    <button className="btn btn-secondary" style={{ gap: '0.5rem' }}>
                                        <Send size={18} /> Post Now
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
