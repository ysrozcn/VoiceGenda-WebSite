import { useState, useCallback, useEffect } from 'react'
import './App.css'

const SCREENSHOTS = [
  'Simulator Screenshot - iPhone 17 - 2026-03-15 at 17.16.16.png',
  'Simulator Screenshot - iPhone 17 - 2026-03-15 at 17.18.13.png',
  'Simulator Screenshot - iPhone 17 - 2026-03-15 at 17.18.56.png',
  'Simulator Screenshot - iPhone 17 - 2026-03-15 at 17.19.26.png',
  'Simulator Screenshot - iPhone 17 - 2026-03-15 at 17.19.37.png',
  'Simulator Screenshot - iPhone 17 - 2026-03-15 at 17.19.49.png',
  'Simulator Screenshot - iPhone 17 - 2026-03-15 at 17.19.59.png',
]

const screenshotUrl = (name) => `/Iphone/${encodeURIComponent(name)}`

const FEATURES = [
  {
    id: 'record',
    icon: '🎙️',
    title: 'Ses kaydet veya yükle',
    desc: 'Fikirleri yolda kaydedin veya mevcut kayıtları içe aktarın. Kategorilere göre düzenleyin, takvim görünümünde her şeyi görün.',
  },
  {
    id: 'ai',
    icon: '✨',
    title: 'AI özetleri ve ana noktalar',
    desc: 'Gemini AI kayıtlarınızı analiz eder; yapılandırılmış özetler, ana noktalar ve anahtar kelimeler sunar. Saatlerce izlemek yerine dakikalar içinde tekrar edin.',
  },
  {
    id: 'quizzes',
    icon: '📝',
    title: 'Notlardan quiz',
    desc: 'Herhangi bir nottan çoktan seçmeli quiz üretin. Soru sayısını seçin, konuyu pekiştirene kadar pratik yapın, her cevabın açıklamasını görün.',
  },
  {
    id: 'mindmaps',
    icon: '🗺️',
    title: 'Zihin haritaları',
    desc: 'İçeriği görsel zihin haritalarına dönüştürün. AI özetlerinden oluşturun, düğümleri düzenleyin, dallar ve notlar ekleyin, konuyu bütünüyle görün.',
  },
  {
    id: 'studybuddy',
    icon: '🦊',
    title: 'StudyBuddy (ek eklenti)',
    desc: 'PDF yükleyin, konuyu kendi cümlelerinizle anlatın; AI analizi: doğru söyledikleriniz, eksik/yanlış olanlar, atladıklarınız. Sınav ve derin anlama için ideal.',
  },
  {
    id: 'calendar',
    icon: '📅',
    title: 'Kategoriler ve takvim',
    desc: 'Özel kategoriler ve ikonlarla notları düzenli tutun. Takvimde güne göre gezinin, hiçbir kaydı kaybetmeyin.',
  },
  {
    id: 'privacy',
    icon: '🔒',
    title: 'Verileriniz sizin kontrolünüzde',
    desc: 'Apple, Google veya e-posta ile giriş. Kayıtlarınız ve AI verileri güvenle saklanır; reklam veya üçüncü tarafla paylaşım yok.',
  },
]

const PLANS = [
  {
    name: 'Ücretsiz',
    tag: 'Başlamak için',
    points: ['Sınırlı sayıda özet, zihin haritası ve quiz (aylık)', 'Bir StudyBuddy deneme oturumu'],
    cta: 'Ücretsiz dene',
    accent: false,
  },
  {
    name: 'Premium',
    tag: 'Sınırsız',
    points: ['Sınırsız ses notu', 'Sınırsız AI özet, quiz ve zihin haritası', 'Reklamsız, limitsiz deneyim'],
    cta: 'Premium\'a geç',
    accent: true,
  },
  {
    name: 'StudyBuddy',
    tag: 'Ayrı abonelik',
    points: ['Sınırsız PDF yükleme', 'Sınırsız AI analiz oturumu'],
    cta: 'StudyBuddy\'yi keşfet',
    accent: false,
  },
]

const AUDIENCE = [
  { icon: '🎓', label: 'Ders tekrarı yapan öğrenciler' },
  { icon: '💼', label: 'Toplantı kaydeden profesyoneller' },
  { icon: '🌍', label: 'Konuşma pratiği yapan dil öğrenenler' },
  { icon: '👂', label: 'Dinleyerek ve yapılandırılmış tekrarla daha iyi öğrenen herkes' },
]

const CONTACT_EMAIL = 'yasirozcn@gmail.com'
const APP_STORE_LINK = '#'

function App() {
  const [slide, setSlide] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const go = useCallback((index) => {
    setSlide((prev) => {
      const next = index < 0 ? SCREENSHOTS.length - 1 : index >= SCREENSHOTS.length ? 0 : index
      return next
    })
    setAutoPlay(false)
    setTimeout(() => setAutoPlay(true), 8000)
  }, [])

  useEffect(() => {
    if (!autoPlay) return
    const t = setInterval(() => go(slide + 1), 4000)
    return () => clearInterval(t)
  }, [autoPlay, slide, go])

  return (
    <div className="landing">
      <header className="header">
        <div className="header-inner">
          <span className="logo">VoiceGenda</span>
          <nav className="nav-links">
            <a href="#features">Özellikler</a>
            <a href="#screens">Ekranlar</a>
            <a href="#plans">Planlar</a>
            <a href="#contact">İletişim</a>
          </nav>
          <a className="header-cta" href={APP_STORE_LINK}>
            İndir
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-mascot-wrap">
              <img src="/mascot.png" alt="VoiceGenda maskotu" className="hero-mascot" />
            </div>
            <h1 className="hero-title">
              Sesiniz en iyi çalışma aracınıza dönüşsün
            </h1>
            <p className="hero-subtitle">
              Ders ve toplantıları kaydedin, AI destekli özetler ve zihin haritaları alın, otomatik quizlerle kendinizi test edin — hepsi tek uygulamada.
            </p>
            <a href={APP_STORE_LINK} className="btn btn-accent btn-large" id="download">
              VoiceGenda'yı İndir
            </a>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-inner">
          <h2 className="section-title">Neden VoiceGenda?</h2>
          <p className="section-subtitle section-subtitle-wide">
            Kaydettiğiniz her şeyi gerçekten kullanın: özetler, quizler ve zihin haritaları tek yerden.
          </p>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <article key={f.id} className="feature-card">
                <span className="feature-icon" aria-hidden="true">{f.icon}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="screens" id="screens" aria-label="Uygulama ekranları">
        <div className="section-inner">
          <h2 className="section-title">Uygulama içinden bir bakış</h2>
          <p className="section-subtitle section-subtitle-wide">
            Ekranları kaydırarak veya noktalara tıklayarak gezin.
          </p>
          <div className="phone-showcase">
            <div className="phone-frame">
              <div className="phone-screen">
                <div
                  className="phone-slides"
                  style={{ transform: `translateX(-${slide * 100}%)` }}
                >
                  {SCREENSHOTS.map((name, i) => (
                    <div key={i} className="phone-slide">
                      <img
                        src={screenshotUrl(name)}
                        alt={`VoiceGenda ekran ${i + 1}`}
                        loading={i < 3 ? 'eager' : 'lazy'}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="phone-controls">
              <button
                type="button"
                className="phone-btn phone-prev"
                onClick={() => go(slide - 1)}
                aria-label="Önceki ekran"
              >
                ‹
              </button>
              <div className="phone-dots">
                {SCREENSHOTS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`phone-dot ${i === slide ? 'active' : ''}`}
                    onClick={() => go(i)}
                    aria-label={`Ekran ${i + 1}`}
                    aria-current={i === slide ? 'true' : undefined}
                  />
                ))}
              </div>
              <button
                type="button"
                className="phone-btn phone-next"
                onClick={() => go(slide + 1)}
                aria-label="Sonraki ekran"
              >
                ›
              </button>
            </div>
            <div className="phone-thumbs">
              {SCREENSHOTS.map((name, i) => (
                <button
                  key={i}
                  type="button"
                  className={`phone-thumb ${i === slide ? 'active' : ''}`}
                  onClick={() => go(i)}
                  aria-label={`Ekran ${i + 1}`}
                >
                  <img src={screenshotUrl(name)} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="plans" id="plans">
        <div className="section-inner">
          <h2 className="section-title">Planlar</h2>
          <p className="section-subtitle section-subtitle-wide">
            İhtiyacınıza uygun planı seçin; ücretsiz sürümle hemen başlayabilirsiniz.
          </p>
          <div className="plans-grid">
            {PLANS.map((p) => (
              <article
                key={p.name}
                className={`plan-card ${p.accent ? 'plan-card-accent' : ''}`}
              >
                <span className="plan-tag">{p.tag}</span>
                <h3 className="plan-name">{p.name}</h3>
                <ul className="plan-points">
                  {p.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <a href={APP_STORE_LINK} className={`btn ${p.accent ? 'btn-accent' : 'btn-primary'}`}>
                  {p.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="audience">
        <div className="section-inner">
          <h2 className="section-title">Kimler için?</h2>
          <div className="audience-list">
            {AUDIENCE.map((a, i) => (
              <div key={i} className="audience-item">
                <span className="audience-icon" aria-hidden="true">{a.icon}</span>
                <span>{a.label}</span>
              </div>
            ))}
          </div>
          <p className="audience-cta-text">
            Kayıt alıyorsanız — veya almak istiyorsanız — VoiceGenda, yakaladığınız her şeyi gerçekten kullanmanıza yardım eder.
          </p>
        </div>
      </section>

      <section className="cta">
        <div className="section-inner cta-inner">
          <img src="/mascot.png" alt="" className="cta-mascot" aria-hidden="true" />
          <h2 className="cta-title">İlk notunuzu kaydedin, ne kadar hızlı çalışabileceğinizi görün</h2>
          <a href={APP_STORE_LINK} className="btn btn-accent btn-large">
            VoiceGenda'yı İndir
          </a>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="section-inner">
          <h2 className="section-title">İletişim</h2>
          <p className="contact-text">
            Soru veya geri bildiriminiz için yazın.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email">
            {CONTACT_EMAIL}
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <span className="logo">VoiceGenda</span>
          <p className="footer-copy">© {new Date().getFullYear()} VoiceGenda. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
