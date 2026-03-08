"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function SignInPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const message = searchParams.get("message");
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await signIn("credentials", {
                redirect: false,
                email: formData.email,
                password: formData.password,
            });

            if (res?.ok) {
                router.push("/dashboard");
            } else {
                alert("Invalid email or password");
            }
        } catch (error) {
            alert("Sign in failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem' }}>
            <div className="glass" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
                <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', marginBottom: '2rem', color: 'hsl(var(--muted-foreground))' }}>
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                <h2 style={{ marginBottom: '0.5rem' }}>Welcome Back</h2>
                <p style={{ marginBottom: '2rem', fontSize: '0.875rem' }}>Sign in to manage your social content.</p>

                {message && (
                    <div className="glass" style={{ padding: '0.75rem', marginBottom: '1.5rem', fontSize: '0.875rem', borderColor: 'hsl(var(--primary))', color: 'hsl(var(--primary))', textAlign: 'center' }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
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

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                        {loading ? <><Loader2 size={18} className="animate-spin" /> Signing in...</> : "Sign In"}
                    </button>
                </form>

                <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }}>
                    Don't have an account? <Link href="/auth/signup" style={{ color: 'hsl(var(--primary))', fontWeight: 'bold' }}>Sign Up</Link>
                </p>
            </div>
        </div>
    );
}
