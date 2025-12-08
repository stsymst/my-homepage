import { useState } from 'react';
import { FontSwitcher } from './components/FontSwitcher';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { FaXTwitter, FaInstagram, FaGithub } from 'react-icons/fa6';
import { translations, type Language } from './translations';

function App() {
  const [lang, setLang] = useState<Language>('ja'); // Default to Japanese as requested implicitly by context
  const t = translations[lang];

  return (
    <>
      <FontSwitcher />
      <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />

      <div className="app-container">
        <header style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <h1 style={{
            fontSize: 'clamp(3rem, 10vw, 6rem)',
            fontWeight: 800,
            marginBottom: '1rem',
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
            textShadow: '0 0 40px rgba(176,38,255,0.4)'
          }}>
            SATOSHI<br />
            <span style={{ color: 'var(--text-color)', opacity: 0.9 }}>YAMASHITA</span>
          </h1>
          <p style={{
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            opacity: 0.7,
            fontSize: '1rem'
          }}>
            {t.role}
          </p>
        </header>

        <main style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', padding: '0 1rem' }}>
          <section className="about-section" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
              {t.aboutTitle}
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              {t.aboutText1}
              <br />
              {t.aboutText2}
            </p>
            <p style={{ opacity: 0.8, lineHeight: 1.8 }}>
              {t.aboutDesc}
            </p>
          </section>

          <section className="profile-section" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
              {t.profileTitle}
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1rem',
              background: 'rgba(0,0,0,0.2)',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid var(--glass-border)',
              backdropFilter: 'blur(5px)'
            }}>
              {[
                { label: t.profileNameLabel, value: t.profileNameValue },
                { label: t.profileBirthDateLabel, value: t.profileBirthDateValue },
                { label: t.profileJobLabel, value: t.profileJobValue },
                { label: t.profileLikesLabel, value: t.profileLikesValue },
              ].map((item, index) => (
                <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <span style={{ fontSize: '0.8rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {item.label}
                  </span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 500, letterSpacing: '0.02em' }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="features-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
              <h3 style={{ marginTop: 0 }}>{t.designTitle}</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                {t.designDesc}
              </p>
            </div>
            <div style={{ padding: '2rem', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
              <h3 style={{ marginTop: 0 }}>{t.interactTitle}</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                {t.interactDesc}
              </p>
            </div>
          </section>

          <section className="social-section" style={{ marginTop: '4rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.8 }}>{t.connectTitle}</h3>
            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                style={{
                  fontSize: '2rem',
                  padding: '1rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-color)',
                  border: '1px solid var(--glass-border)',
                  background: 'var(--glass-bg)',
                  transition: 'all 0.3s ease',
                  width: '60px',
                  height: '60px'
                }}
              >
                <FaXTwitter />
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  fontSize: '2rem',
                  padding: '1rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-color)',
                  border: '1px solid var(--glass-border)',
                  background: 'var(--glass-bg)',
                  transition: 'all 0.3s ease',
                  width: '60px',
                  height: '60px'
                }}
              >
                <FaInstagram />
              </a>
              <a
                href="https://github.com/stsymst"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  fontSize: '2rem',
                  padding: '1rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-color)',
                  border: '1px solid var(--glass-border)',
                  background: 'var(--glass-bg)',
                  transition: 'all 0.3s ease',
                  width: '60px',
                  height: '60px'
                }}
              >
                <FaGithub />
              </a>
            </div>
          </section>
        </main>

        <footer style={{ marginTop: '8rem', padding: '4rem 0', opacity: 0.4, fontSize: '0.8rem', borderTop: '1px solid var(--glass-border)' }}>
          &copy; {new Date().getFullYear()} {t.footerCopyright}
        </footer>
      </div>
    </>
  );
}

export default App;
