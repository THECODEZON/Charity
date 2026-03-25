import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Testimonials } from "@/components/home/Testimonials"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="container relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-sm font-medium text-brand mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand mr-2 animate-pulse"></span>
              Join 12,000+ golfers making a difference
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mb-6 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">
              Turn your <span className="text-brand">golf scores</span> into global impact
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mb-10">
              Subscribe to Fairway Charity. Play golf, submit your scores, win premium prizes, and support charities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Link href="/auth?tab=signup">
                <Button size="lg" variant="brand" className="w-full sm:w-auto text-lg h-14 px-8 shadow-xl shadow-brand/20">
                  Start Your Journey
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 glass backdrop-blur-md">
                  How it Works
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        </section>

        {/* STATS */}
        <section className="py-20 border-y bg-muted/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x border-border/50 text-center">
              <div className="px-4 py-6">
                <h3 className="text-5xl font-bold mb-2">$2.4M+</h3>
                <p className="text-muted-foreground">Donated to Charities</p>
              </div>
              <div className="px-4 py-6">
                <h3 className="text-5xl font-bold mb-2">12k+</h3>
                <p className="text-muted-foreground">Active Members</p>
              </div>
              <div className="px-4 py-6">
                <h3 className="text-5xl font-bold mb-2">450+</h3>
                <p className="text-muted-foreground">Weekly Winners</p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-32 relative">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">How it Works</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Three simple steps to combine your passion for golf with philanthropic giving.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Subscribe & Choose", desc: "Join the platform and select a verified charity to support with your monthly contribution." },
                { step: "02", title: "Play & Submit", desc: "Play your regular rounds of golf. Submit your Stableford scores through our dashboard." },
                { step: "03", title: "Match & Win", desc: "If your scores match the weekly charity draw, you win premium golf gear and cash prizes!" }
              ].map((item, i) => (
                <div key={i} className="glass p-8 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-brand/50 transition-colors">
                  <div className="text-8xl font-black text-brand/10 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 relative z-10">{item.title}</h3>
                  <p className="text-muted-foreground relative z-10">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <Testimonials />

        {/* CTA */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand/10 pointer-events-none"></div>
          <div className="container flex flex-col items-center text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to hit the links for good?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mb-10">
              Join the fastest growing community of philanthropic golfers today.
            </p>
            <Link href="/auth?tab=signup">
              <Button size="lg" variant="brand" className="text-lg h-14 px-12 shadow-2xl shadow-brand/30">
                Subscribe Now
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
