import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const products = [
  {
    title: "AI Productivity Tool",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    category: "AI Tools",
  },
  {
    title: "Minimal Workspace Setup",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    category: "Productivity",
  },
  {
    title: "Trending Creator Gadget",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    category: "Tech",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] text-slate-900">
      {/* Glow */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-300/30 blur-3xl" />

      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-fuchsia-300/20 blur-3xl" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/20 bg-white/40 shadow-sm backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-black tracking-tight">
            Restu Pambudi
          </h1>

          <nav className="hidden items-center gap-8 md:flex">
            <a className="text-sm font-medium text-slate-600 transition hover:text-black">
              What's New
            </a>

            <a className="text-sm font-medium text-slate-600 transition hover:text-black">
              Tutorial
            </a>

            <a className="text-sm font-medium text-slate-600 transition hover:text-black">
              Digital Products
            </a>

            <a className="text-sm font-medium text-slate-600 transition hover:text-black">
              Physical Products
            </a>
          </nav>

          <Button className="rounded-full px-6">
            Explore
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-16">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span className="inline-flex rounded-full border border-white/40 bg-white/70 px-5 py-2 text-sm font-medium shadow-sm backdrop-blur">
              🔥 AI • SEO • Affiliate • Viral Products
            </span>

            <h1 className="mt-8 text-5xl font-black leading-[0.95] tracking-tight text-slate-900 md:text-7xl">
              Build
              <br />
              Discover
              <br />
              Monetize
            </h1>

            <p className="mt-8 max-w-xl text-xl leading-relaxed text-slate-600">
              Modern affiliate media platform featuring
              trending products, AI tools, tutorials,
              and viral recommendations.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                size="lg"
                className="rounded-full px-8 text-base shadow-lg shadow-black/10"
              >
                Explore Tutorials
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="rounded-full border-white/40 bg-white/70 px-8 text-base backdrop-blur"
              >
                Trending Products
              </Button>
            </div>
          </div>

          {/* Right Bento */}
          <div className="grid gap-6 sm:grid-cols-2">
            <Card className="rounded-[32px] border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-2xl">
              <CardContent className="p-8">
                <div className="text-5xl">🚀</div>

                <h3 className="mt-8 text-3xl font-black">
                  Viral Tools
                </h3>

                <p className="mt-4 text-white/80">
                  Discover trending AI tools and SaaS products.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-[32px] border border-white/30 bg-white/70 shadow-2xl backdrop-blur-xl">
              <CardContent className="p-8">
                <div className="text-5xl">🔥</div>

                <h3 className="mt-8 text-3xl font-black">
                  What's New
                </h3>

                <p className="mt-4 text-slate-600">
                  Latest viral trends curated daily.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-[32px] border border-white/30 bg-black text-white shadow-2xl sm:col-span-2">
              <CardContent className="p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/60">
                      Featured Tutorial
                    </p>

                    <h3 className="mt-3 text-4xl font-black">
                      Best AI Tools
                      <br />
                      For Productivity
                    </h3>
                  </div>

                  <div className="text-6xl">
                    🤖
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="overflow-hidden border-y border-white/10 bg-black py-5">
        <div className="marquee-track gap-6">
          {[
            "🔥 AI Tools",
            "🚀 Viral Products",
            "⚡ SEO Tutorials",
            "💻 Productivity",
            "🤖 Automation",
            "📈 Affiliate Marketing",
            "🎯 Creator Economy",
            "🧠 AI Workflow",

            "🔥 AI Tools",
            "🚀 Viral Products",
            "⚡ SEO Tutorials",
            "💻 Productivity",
            "🤖 Automation",
            "📈 Affiliate Marketing",
            "🎯 Creator Economy",
            "🧠 AI Workflow",
          ].map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="mx-auto max-w-7xl px-6 pb-32 pt-10">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Trending Now
            </p>

            <h2 className="mt-3 text-5xl font-black">
              Viral Recommendations
            </h2>
          </div>

          <Button variant="outline" className="rounded-full">
            View All
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {products.map((item, index) => (
            <Card
              key={index}
              className="group cursor-pointer overflow-hidden rounded-[32px] border-0 bg-white shadow-xl transition duration-500 hover:-translate-y-3 hover:rotate-[-1deg] hover:shadow-2xl"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={800}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-105 group-hover:brightness-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <span className="absolute left-6 top-6 rounded-full bg-white/80 px-4 py-1 text-xs font-bold backdrop-blur">
                  {item.category}
                </span>
              </div>

              <CardContent className="p-8">
                <h3 className="text-2xl font-black">
                  {item.title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">
                  Discover trending products and tools
                  curated for creators and digital entrepreneurs.
                </p>

                <Button className="mt-6 rounded-full">
                  Explore Product
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}