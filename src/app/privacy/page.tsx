import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'hsl(var(--muted-foreground))' }}>
                <ArrowLeft size={16} /> Back to Home
            </Link>

            <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Privacy Policy</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', color: 'hsl(var(--muted-foreground))' }}>
                <section>
                    <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>1. Introduction</h2>
                    <p>Welcome to PostPilot AI. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website.</p>
                </section>

                <section>
                    <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>2. Data We Collect</h2>
                    <p>We may collect, use, store and transfer different kinds of personal data about you, including Identity Data (name, email), Technical Data (IP address, browser type), and Usage Data (how you use our AI tools).</p>
                </section>

                <section>
                    <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>3. How We Use Your Data</h2>
                    <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to provide the AI generation services, manage your account, and improve our models.</p>
                </section>

                <section>
                    <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>4. AI Content Generation</h2>
                    <p>When you use our content generation tools, the prompts you provide are processed by third-party AI providers (like OpenAI). We do not use your private business data to train our own models without your explicit consent.</p>
                </section>

                <section>
                    <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>5. Data Security</h2>
                    <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way.</p>
                </section>

                <section>
                    <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '1rem' }}>6. Contact Us</h2>
                    <p>If you have any questions about this privacy policy, please contact us at support@postpilot.ai.</p>
                </section>
            </div>
        </div>
    );
}
