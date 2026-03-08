"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Home, UserRound, GraduationCap, Stethoscope, Utensils, Dumbbell, Gavel, HelpCircle } from "lucide-react";

const NICHES = [
    { id: "real-estate", name: "Real Estate", icon: <Home size={20} /> },
    { id: "dental", name: "Dental", icon: <Stethoscope size={20} /> },
    { id: "legal", name: "Legal", icon: <Gavel size={20} /> },
    { id: "restaurant", name: "Restaurant", icon: <Utensils size={20} /> },
    { id: "fitness", name: "Fitness", icon: <Dumbbell size={20} /> },
    { id: "consulting", name: "Consulting", icon: <UserRound size={20} /> },
    { id: "other", name: "Other", icon: <HelpCircle size={20} /> },
];

export default function SignUpPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        niche: "real-estate",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push("/auth/signin?message=Account created! Please sign in.");
            } else {
                const data = await res.json();
                alert(data.error || "Something went wrong");
            }
        } catch (error) {
            alert("Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem' }}>
            <div className="glass" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}>
                <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', marginBottom: '2rem', color: 'hsl(var(--muted-foreground))' }}>
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                <h2 style={{ marginBottom: '0.5rem' }}>Get Started</h2>
                <p style={{ marginBottom: '2rem', fontSize: '0.875rem' }}>Create your account and select your niche.</p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Full Name</label>
                        <input
                            required
                            type="text"
                            placeholder="John Doe"
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius)', background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'white' }}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Email Address</label>
                        <input
                            required
                            type="email"
                            placeholder="john@example.com"
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius)', background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'white' }}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Password</label>
                        <input
                            required
                            type="password"
                            placeholder="••••••••"
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius)', background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'white' }}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Select Your Niche</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                            {NICHES.map((n) => (
                                <button
                                    key={n.id}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, niche: n.id })}
                                    style={{
                                        padding: '0.75rem 0.5rem',
                                        borderRadius: 'var(--radius)',
                                        border: '1px solid',
                                        borderColor: formData.niche === n.id ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                                        background: formData.niche === n.id ? 'hsla(var(--primary), 0.1)' : 'transparent',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        fontSize: '0.75rem',
                                        color: formData.niche === n.id ? 'white' : 'hsl(var(--muted-foreground))',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    {n.icon}
                                    {n.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '1rem' }}>
                        {loading ? "Creating account..." : "Start Free Trial"}
                    </button>
                </form>

                <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }}>
                    Already have an account? <Link href="/auth/signin" style={{ color: 'hsl(var(--primary))', fontWeight: 'bold' }}>Sign In</Link>
                </p>
            </div>
        </div>
    );
}
