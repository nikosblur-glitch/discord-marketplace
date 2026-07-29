import Link from "next/link";

const categories = [
  {
    title: "Discord Bots",
    description:
      "Premium Discord bots για moderation, economy, music, tickets και πολλά ακόμα.",
    icon: "🤖",
    href: "/bots",
  },
  {
    title: "Server Hosting",
    description:
      "Γρήγορο και αξιόπιστο hosting για Discord servers και communities.",
    icon: "🖥️",
    href: "/hosting",
  },
  {
    title: "Bot Hosting",
    description:
      "24/7 hosting για τα Discord bots σου με υψηλή απόδοση.",
    icon: "⚡",
    href: "/hosting",
  },
  {
    title: "Support",
    description:
      "Χρειάζεσαι βοήθεια; Επικοινώνησε με την ομάδα υποστήριξής μας.",
    icon: "💬",
    href: "/support",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-100px] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[120px] animate-pulse" />
        <div className="absolute top-[30%] right-[-150px] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-200px] left-[30%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px] animate-pulse" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          
          <Link href="/" className="text-2xl font-black tracking-tight">
            <span className="text-white">Discord</span>{" "}
            <span className="text-purple-500">Marketplace</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className="text-sm text-gray-300 transition hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/bots"
              className="text-sm text-gray-300 transition hover:text-white"
            >
              Bots
            </Link>

            <Link
              href="/hosting"
              className="text-sm text-gray-300 transition hover:text-white"
            >
              Hosting
            </Link>

            <Link
              href="/support"
              className="text-sm text-gray-300 transition hover:text-white"
            >
              Support
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
            >
              🛒 Cart
            </Link>

            <Link
              href="/login"
              className="rounded-xl bg-purple-600 px-5 py-2 text-sm font-semibold transition hover:bg-purple-500"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-24 text-center">
        
        <div className="mb-6 rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm text-purple-300 backdrop-blur-xl">
          🚀 The Ultimate Discord Marketplace
        </div>

        <h1 className="max-w-5xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
          Everything your
          <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Discord Community
          </span>
          needs.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          Discover premium Discord bots, powerful hosting solutions and
          professional services — all in one place.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/bots"
            className="rounded-2xl bg-purple-600 px-8 py-4 font-bold shadow-lg shadow-purple-600/20 transition hover:-translate-y-1 hover:bg-purple-500"
          >
            Explore Bots →
          </Link>

          <Link
            href="/hosting"
            className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-bold backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/10"
          >
            View Hosting
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Marketplace
          </p>

          <h2 className="mt-3 text-4xl font-black">
            Everything in one place
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Choose what your Discord community needs and get started today.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:bg-purple-500/[0.06]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-3xl transition group-hover:scale-110">
                {category.icon}
              </div>

              <h3 className="text-xl font-bold">
                {category.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {category.description}
              </p>

              <div className="mt-6 text-sm font-semibold text-purple-400">
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Discord Marketplace. All rights
            reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/support" className="hover:text-white">
              Support
            </Link>

            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>

            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
