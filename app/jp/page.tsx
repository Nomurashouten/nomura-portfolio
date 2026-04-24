export default function Page() {
    const services = [
      ["🌐", "商品リサーチ", "KickstarterやIndiegogoなど海外クラウドファンディングから有望な商品を調査し、日本市場での可能性を分析します。"],
      ["💬", "メーカー交渉", "海外メーカーと直接やり取りを行い、日本市場展開に向けた交渉や調整をサポートします。"],
      ["📈", "クラウドファンディング支援", "Makuake・CAMPFIREなど国内プラットフォームでの企画設計から実行まで一貫して支援します。"],
      ["📄", "認証取得サポート", "PSE・TELECなど日本市場で必要な各種認証対応をサポートします。"],
    ];
  
    const achievements = [
      { label: "CAMPFIRE", title: "クラウドファンディング実績", href: "https://camp-fire.jp/projects/view/587884", image: "/achievement1.jpg" },
      { label: "CAMPFIRE", title: "クラウドファンディング実績", href: "https://camp-fire.jp/projects/view/313474", image: "/achievement2.jpg" },
      { label: "MAKUAKE", title: "クラウドファンディング実績", href: "https://www.makuake.com/project/qstoves/", image: "/achievement3.jpg" },
    ];
  
    return (
      <div className="min-h-screen bg-white text-[#0b2f63]">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
            <a href="/jp" className="flex items-center gap-5">
              <img src="/logo.png" alt="野村商店" className="w-24 h-24 object-contain" />
              <div>
                <p className="text-3xl font-semibold tracking-[0.14em]">野村商店</p>
                <p className="text-sm tracking-[0.24em] mt-1">NOMURA SHOTEN</p>
                <p className="text-sm mt-1">世界の優れたプロダクトを、日本へと紡ぐ</p>
              </div>
            </a>
  
            <nav className="hidden md:flex items-center gap-8 text-sm tracking-[0.16em]">
              <a href="/jp" className="border-b-2 border-[#0b2f63] pb-2">ホーム</a>
              <a href="#service">サービス</a>
              <a href="#achievements">実績</a>
              <a href="#strengths">強み</a>
              <a href="/en" className="border border-[#0b2f63] px-4 py-3">EN</a>
              <a href="#contact" className="bg-[#0b2f63] text-white px-6 py-4 rounded-sm">お問い合わせ</a>
            </nav>
          </div>
        </header>
  
        <section className="grid md:grid-cols-[0.95fr_1.35fr] min-h-[520px]">
          <div className="px-8 md:pl-16 flex items-center">
            <div>
              <h1 className="text-5xl md:text-7xl leading-tight font-semibold tracking-[0.04em]">
                世界の優れたプロダクトを
                <br />
                日本へと紡ぐ。
              </h1>
  
              <div className="mt-8 flex items-center gap-4">
                <span className="w-16 h-[2px] bg-[#0b2f63]" />
                <p className="text-base">海外商品の日本市場展開を支援</p>
              </div>
  
              <p className="mt-8 leading-9 text-[17px] text-slate-700">
                野村商店は、海外の優れたプロダクトが日本市場へ進出するための支援を行っています。
                <br />
                商品リサーチ、メーカー交渉、クラウドファンディング、ローカライズまで一貫して対応します。
              </p>
  
              <a href="#contact" className="inline-flex items-center gap-4 mt-10 bg-[#0b2f63] text-white px-8 py-4 rounded-sm">
                お問い合わせ <span>→</span>
              </a>
            </div>
          </div>
  
          <div className="relative overflow-hidden">
            <img src="/hero.jpg" alt="日本市場展開" className="w-full h-full object-cover" />
            <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white to-transparent" />
          </div>
        </section>
  
        <section id="about" className="border-t border-gray-100">
          <div className="grid md:grid-cols-[0.9fr_1.1fr]">
            <div className="px-8 md:pl-16 py-16">
              <p className="text-sm tracking-[0.25em]">ABOUT</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[0.08em]">野村商店について</h2>
              <div className="w-12 h-[2px] bg-[#0b2f63] mt-5" />
  
              <p className="mt-8 leading-9 text-slate-700">
                私たちは、日本の品質基準や細部への配慮、顧客との信頼関係を重視しています。
                <br />
                海外の優れたプロダクトを、日本市場に最適な形で届けることが私たちの使命です。
                <br /><br />
                単なる輸入ではなく、価値を正しく伝え、信頼を築き、
                海外メーカーと日本の消費者をつなぐ役割を担っています。
              </p>
            </div>
  
            <img src="/about.jpg" alt="野村商店について" className="w-full h-full object-cover min-h-[330px]" />
          </div>
        </section>
  
        <section id="service" className="py-24 border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <p className="text-sm tracking-[0.32em] text-[#0b2f63]">SERVICE</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[0.14em] text-[#0b2f63]">サービス</h2>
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
            <h2 className="mt-3 text-3xl font-semibold tracking-[0.08em]">プロジェクト実績</h2>
  
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              {achievements.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="group border border-gray-200 bg-white hover:shadow-lg transition overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute left-4 bottom-0 bg-[#0b2f63] text-white text-xs px-4 py-2">{item.label}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-5">プロジェクトを見る →</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
  
        <section className="bg-gradient-to-r from-[#dbe8f8] to-white py-12 text-center">
          <h2 className="text-3xl font-semibold tracking-[0.08em]">
            本当に必要とされる商品を、必要とする人のもとへ。
          </h2>
          <p className="mt-5 leading-8 text-slate-700">
            お客様の大切なプロダクトを、責任を持って日本市場へ届けます。
            <br />
            共に、より良い未来をつくっていきましょう。
          </p>
        </section>
  
        <section id="strengths" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-10">
              <p className="text-sm tracking-[0.25em]">STRENGTHS</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[0.08em]">強み</h2>
              <div className="w-10 h-[2px] bg-[#0b2f63] mx-auto mt-4" />
            </div>
  
            <div className="grid md:grid-cols-2 gap-5 text-slate-700">
              <div className="border p-6">海外クラウドファンディング商品の日本市場展開支援実績</div>
              <div className="border p-6">Kickstarter / Indiegogoのリサーチ・メーカー交渉対応</div>
              <div className="border p-6">Makuake・CAMPFIREでのプロジェクト支援</div>
              <div className="border p-6">PSE・TELECなど日本市場向け認証取得サポート</div>
            </div>
          </div>
        </section>
  
        <section id="contact" className="bg-[#0b2f63] text-white">
          <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-semibold">お問い合わせ</h2>
              <p className="mt-3 text-white/80">
                ご相談・ご質問など、お気軽にご連絡ください。
              </p>
  
              <a
                href="mailto:contact@nomurashouten.com"
                className="inline-block mt-6 bg-white text-[#0b2f63] px-8 py-3"
              >
                お問い合わせフォーム →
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
                alt="野村商店ロゴ"
                className="w-24 h-24 bg-white rounded-full object-contain p-1"
              />
              <div>
                <p className="text-3xl font-semibold tracking-[0.12em]">野村商店</p>
                <p className="tracking-[0.25em] text-sm mt-1">NOMURA SHOTEN</p>
                <p className="mt-2">世界の優れたプロダクトを、日本へと紡ぐ</p>
              </div>
            </div>
          </div>
        </section>
  
        <footer className="bg-[#08264f] text-white/80 text-center py-5 text-sm">
          © 2026 野村商店 All Rights Reserved.
        </footer>
      </div>
    );
  }