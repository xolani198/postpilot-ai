import Link from "next/link";
import { ArrowRight, CheckCircle2, Zap, Target, BarChart3, Clock } from "lucide-react";

export default function Home() {
  return (
    <main className="container">
      {/* Header */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 0' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'hsl(var(--primary))' }}>PostPilot AI</div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link href="#features" style={{ fontWeight: '500' }}>Features</Link>
          <Link href="#pricing" style={{ fontWeight: '500' }}>Pricing</Link>
          <Link href="/auth/signin" className="btn btn-secondary">Sign In</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="glass" style={{ display: 'inline-flex', padding: '0.5rem 1rem', marginBottom: '2rem', fontSize: '0.875rem', fontWeight: '500', color: 'hsl(var(--primary))' }}>
          ✨ AI-Powered Social Media Management
        </div>
        <h1 style={{ maxWidth: '900px', margin: '0 auto 2rem' }}>
          On-demand content for <span style={{ color: 'hsl(var(--primary))' }}>Niche Professionals.</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto 3rem', fontSize: '1.25rem' }}>
          Stop paying agencies $1,500/mo. Generate ready-to-post content for your specific industry in seconds.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link href="/auth/signup" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            Get Started Free <ArrowRight size={18} />
          </Link>
          <Link href="#features" className="btn btn-secondary">
            How it works
          </Link>
        </div>

        {/* Mockup Preview */}
        <div className="glass" style={{ marginTop: '4rem', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ textAlign: 'left', background: 'hsl(var(--card))', padding: '2rem', borderRadius: '1rem', border: '1px solid hsl(var(--border))', maxWidth: '500px' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'hsl(var(--primary))' }}></div>
              <div>
                <div style={{ fontWeight: 'bold' }}>Real Estate Agent AI</div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>Active Now</div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
              "Just listed! 🏠 A stunning 3-bedroom home in the heart of Sandton. Featuring a modern kitchen and amazing views. Who's ready for a tour?"
            </p>
            <div style={{ color: 'hsl(var(--primary))', fontSize: '0.8rem', fontWeight: 'bold' }}>#RealEstate #SandtonLiving #JustListed</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '6rem 0' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '4rem' }}>Built for your industry.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <FeatureCard
            icon={<Target />}
            title="Hyper-Niche Accuracy"
            description="Our AI understands the specific legal and professional tone required for Realtors, Dentists, and Lawyers."
          />
          <FeatureCard
            icon={<Zap />}
            title="Instant Generation"
            description="Generate a month's worth of content in minutes, not days. Ready to post to LinkedIn, Instagram, and more."
          />
          <FeatureCard
            icon={<BarChart3 />}
            title="Engagement Focused"
            description="Built-in best practices for each platform to ensure your posts get seen and shared."
          />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem' }}>Simple, transparent pricing.</h2>
        <p style={{ marginBottom: '4rem' }}>Start growing your online presence today.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
          {/* Free Tier */}
          <div className="glass" style={{ padding: '2.5rem', textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Free Trial</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1.5rem' }}>$0 <span style={{ fontSize: '1rem', fontWeight: '400', color: 'hsl(var(--muted-foreground))' }}>/month</span></div>
            <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
              <PricingItem text="5 Generated posts total" />
              <PricingItem text="All niches included" />
              <PricingItem text="Standard support" />
            </ul>
            <Link href="/auth/signup" className="btn btn-secondary" style={{ width: '100%' }}>Try Free</Link>
          </div>

          {/* Pro Tier */}
          <div className="glass" style={{ padding: '2.5rem', textAlign: 'left', border: '1px solid hsl(var(--primary))' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Pro Plan</h3>
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', background: 'hsl(var(--primary))', padding: '0.25rem 0.5rem', borderRadius: '1rem' }}>POPULAR</span>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1.5rem' }}>$99 <span style={{ fontSize: '1rem', fontWeight: '400', color: 'hsl(var(--muted-foreground))' }}>/month</span></div>
            <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
              <PricingItem text="Unlimited posts" />
              <PricingItem text="Priority AI models" />
              <PricingItem text="Direct platform posting" />
              <PricingItem text="Advanced analytics" />
            </ul>
            <Link href="/auth/signup" className="btn btn-primary" style={{ width: '100%' }}>Get Started</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0', borderTop: '1px solid hsl(var(--border))', textAlign: 'center' }}>
        <p>&copy; {new Date().getFullYear()} PostPilot AI. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '1rem', fontSize: '0.875rem' }}>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass" style={{ padding: '2rem' }}>
      <div style={{ color: 'hsl(var(--primary))', marginBottom: '1.5rem' }}>
        {React.cloneElement(icon as React.ReactElement, { size: 32 })}
      </div>
      <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function PricingItem({ text }: { text: string }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>
      <CheckCircle2 size={18} style={{ color: 'hsl(var(--primary))' }} />
      {text}
    </li>
  );
}
