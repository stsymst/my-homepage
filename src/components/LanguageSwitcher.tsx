import type { Language } from '../translations';

interface LanguageSwitcherProps {
    currentLang: Language;
    onLanguageChange: (lang: Language) => void;
}

export const LanguageSwitcher = ({ currentLang, onLanguageChange }: LanguageSwitcherProps) => {
    return (
        <div style={{
            position: 'fixed',
            top: '2rem',
            right: '2rem',
            zIndex: 100,
            display: 'flex',
            gap: '0.5rem',
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(5px)',
            padding: '0.5rem',
            borderRadius: '20px',
            border: '1px solid var(--glass-border)'
        }}>
            <button
                onClick={() => onLanguageChange('en')}
                style={{
                    background: currentLang === 'en' ? 'var(--glass-bg)' : 'transparent',
                    color: currentLang === 'en' ? 'var(--accent-color)' : 'var(--text-color)',
                    border: 'none',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: currentLang === 'en' ? 'bold' : 'normal',
                    opacity: currentLang === 'en' ? 1 : 0.6,
                    transition: 'all 0.3s ease'
                }}
            >
                EN
            </button>
            <button
                onClick={() => onLanguageChange('ja')}
                style={{
                    background: currentLang === 'ja' ? 'var(--glass-bg)' : 'transparent',
                    color: currentLang === 'ja' ? 'var(--accent-color)' : 'var(--text-color)',
                    border: 'none',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: currentLang === 'ja' ? 'bold' : 'normal',
                    opacity: currentLang === 'ja' ? 1 : 0.6,
                    transition: 'all 0.3s ease'
                }}
            >
                JP
            </button>
        </div>
    );
};
