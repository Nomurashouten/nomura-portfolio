export default function Page() {
    const services = [
      ["🌐", "Product Research", "We research promising products from Kickstarter, Indiegogo, and other global crowdfunding platforms, and analyze their potential in the Japanese market."],
      ["💬", "Manufacturer Negotiation", "We communicate directly with overseas manufacturers and support negotiations and coordination for entry into the Japanese market."],
      ["📈", "Crowdfunding Support", "We provide end-to-end support for planning and execution on Japanese platforms such as Makuake and CAMPFIRE."],
      ["📄", "Certification Support", "We support certification requirements such as PSE and TELEC, which are often necessary for products entering the Japanese market."],
    ];
  
    const achievements = [
      { label: "CAMPFIRE", title: "Crowdfunding Project", href: "https://camp-fire.jp/projects/view/587884", image: "/achievement1.jpg" },
      { label: "CAMPFIRE", title: "Crowdfunding Project", href: "https://camp-fire.jp/projects/view/313474", image: "/achievement2.jpg" },
      { label: "MAKUAKE", title: "Crowdfunding Project", href: "https://www.makuake.com/project/qstoves/", image: "/achievement3.jpg" },
    ];
  
    return (
      <div className="min-h-screen bg-white text-[#0b2f63]">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
            <a href="/en" className="flex items-center gap-5">
              <img src="/logo.png" alt="Nomura Shoten" className="w-24 h-24 object-contain" />
              <div>
                <p className="text-3xl font-semibold tracking-[0.14em]">Nomura Shoten</p>
                <p className="text-sm tracking-[0.24em] mt-1">NOMURA SHOTEN</p>
                <p className="text-sm mt-1">Connecting outstanding global products to Japan</p>
              </div>
            </a>
  
            <nav className="hidden md:flex items-center gap-8 text-sm tracking-[0.16em]">
              <a href="/en" className="border-b-2 border-[#0b2f63] pb-2">HOME</a>
              <a href="#service">SERVICE</a>
              <a href="#achievements">ACHIEVEMENTS</a>
              <a href="#strengths">STRENGTHS</a>
              <a href="/jp" className="border border-[#0b2f63] px-4 py-3">JP</a>
              <a href="#contact" className="bg-[#0b2f63] text-white px-6 py-4 rounded-sm">CONTACT</a>
            </nav>
          </div>
        </header>
  
        <section className="grid md:grid-cols-[0.95fr_1.35fr] min-h-[520px]">
          <div className="px-8 md:pl-16 flex items-center">
            <div>
              <h1 className="text-5xl md:text-7xl leading-tight font-semibold tracking-[0.04em]">
                Connecting outstanding
                <br />
                global products to Japan.
              </h1>
  
              <div className="mt-8 flex items-center gap-4">
                <span className="w-16 h-[2px] bg-[#0b2f63]" />
                <p className="text-base">Japan market entry support for overseas products</p>
              </div>
  
              <p className="mt-8 leading-9 text-[17px] text-slate-700">
                Nomura Shoten supports outstanding overseas products entering the Japanese market.
                <br />
                From product research and manufacturer negotiation to crowdfunding and localization, we provide end-to-end support.
              </p>
  
              <a href="#contact" className="inline-flex items-center gap-4 mt-10 bg-[#0b2f63] text-white px-8 py-4 rounded-sm">
                Contact Us <span>→</span>
              </a>
            </div>
          </div>
  
          <div className="relative overflow-hidden">
            <img src="/hero.jpg" alt="Japan market entry" className="w-full h-full object-cover" />
            <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white to-transparent" />
          </div>
        </section>
  
        <section id="about" className="border-t border-gray-100">
          <div className="grid md:grid-cols-[0.9fr_1.1fr]">
            <div className="px-8 md:pl-16 py-16">
              <p className="text-sm tracking-[0.25em]">ABOUT</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[0.08em]">About Nomura Shoten</h2>
              <div className="w-12 h-[2px] bg-[#0b2f63] mt-5" />
  
              <p className="mt-8 leading-9 text-slate-700">
                We value Japanese quality standards, attention to detail, and long-term customer trust.
                <br />
                Our mission is to bring outstanding overseas products to Japan in a way that truly fits the local market.
                <br /><br />
                We do more than simply import products. We communicate value, build trust,
                and serve as a bridge between global manufacturers and Japanese consumers.
              </p>
            </div>
  
            <img src="/about.jpg" alt="About Nomura Shoten" className="w-full h-full object-cover min-h-[330px]" />
          </div>
        </section>
  
        <section id="service" className="py-24 border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <p className="text-sm tracking-[0.32em] text-[#0b2f63]">SERVICE</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[0.14em] text-[#0b2f63]">Services</h2>
              <div className="w-12 h-[3px] bg-[#0b2f63] mx-auto mt-5" />
            </div>
  
            <div className="grid md:grid-cols-4">
              {services.map(([icon, title, text], index) => (
                <div key={title} className={`px-10 py-10 text-center ${index !== 3 ? "border-r border-gray-100" : ""}`}>
                  <div className="text-6xl mb-10 text-[#0b2f63]">{icon}</div>
                  <h3 className="text-xl font-semibold mb-8 text-[#0b2f63]">{title}</h3>
                  <p className="text-base leading-10 text-slate-700">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        <section id="achievements" className="py-16 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-8">
            <p className="text-sm tracking-[0.25em]">ACHIEVEMENTS</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[0.08em]">Project Achievements</h2>
  
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              {achievements.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="group border border-gray-200 bg-white hover:shadow-lg transition overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute left-4 bottom-0 bg-[#0b2f63] text-white text-xs px-4 py-2">{item.label}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-5">View Project →</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
  
        <section className="bg-gradient-to-r from-[#dbe8f8] to-white py-12 text-center">
          <h2 className="text-3xl font-semibold tracking-[0.08em]">
            Delivering valuable products to the people who truly need them.
          </h2>
          <p className="mt-5 leading-8 text-slate-700">
            We responsibly help bring your valuable products to the Japanese market.
            <br />
            Together, we aim to create a better future.
          </p>
        </section>
  
        <section id="strengths" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-10">
              <p className="text-sm tracking-[0.25em]">STRENGTHS</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[0.08em]">Our Strengths</h2>
              <div className="w-10 h-[2px] bg-[#0b2f63] mx-auto mt-4" />
            </div>
  
            <div className="grid md:grid-cols-2 gap-5 text-slate-700">
              <div className="border p-6">Experience supporting overseas crowdfunding products entering the Japanese market</div>
              <div className="border p-6">Research and manufacturer negotiation for Kickstarter / Indiegogo products</div>
              <div className="border p-6">Project support experience on Makuake and CAMPFIRE</div>
              <div className="border p-6">Support for Japanese certification requirements such as PSE and TELEC</div>
            </div>
          </div>
        </section>
  
        <section id="contact" className="bg-[#0b2f63] text-white">
          <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-semibold">Contact</h2>
              <p className="mt-3 text-white/80">
                Please feel free to contact us for inquiries or business discussions.
              </p>
  
              <a
                href="mailto:contact@nomurashouten.com"
                className="inline-block mt-6 bg-white text-[#0b2f63] px-8 py-3"
              >
                Contact Us →
              </a>
            </div>
  
            <div className="space-y-4 text-lg">
              <p>✉ contact@nomurashouten.com</p>
  
              <p>
                in{" "}
                <a
                  href="https://www.linkedin.com/in/hazuki-nomura/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  linkedin.com/in/hazuki-nomura/
                </a>
              </p>
            </div>
  
            <div className="flex items-center gap-4 justify-start md:justify-end">
              <img
                src="/logo.png"
                alt="Nomura Shoten logo"
                className="w-24 h-24 bg-white rounded-full object-contain p-1"
              />
              <div>
                <p className="text-3xl font-semibold tracking-[0.12em]">Nomura Shoten</p>
                <p className="tracking-[0.25em] text-sm mt-1">NOMURA SHOTEN</p>
                <p className="mt-2">Connecting outstanding global products to Japan</p>
              </div>
            </div>
          </div>
        </section>
  
        <footer className="bg-[#08264f] text-white/80 text-center py-5 text-sm">
          © 2026 Nomura Shoten. All Rights Reserved.
        </footer>
      </div>
    );
  }