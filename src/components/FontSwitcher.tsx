import { useState } from 'react';

const fonts = [
    { name: 'Default', value: 'var(--font-main)' },
    { name: 'Serif', value: 'var(--font-serif)' },
    { name: 'Mono', value: 'var(--font-mono)' },
    { name: 'Neon', value: '"Courier New", Courier, monospace' } // Just an example, maybe use a web font later
];

export const FontSwitcher = () => {
    const [activeFont, setActiveFont] = useState(fonts[0].value);

    const handleFontChange = (fontValue: string) => {
        setActiveFont(fontValue);
        document.documentElement.style.setProperty('--font-current', fontValue);
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(10px)',
            padding: '1rem',
            borderRadius: '12px',
            border: '1px solid var(--glass-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            zIndex: 100
        }}>
            <span style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.2rem' }}>FONT STYLE</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                {fonts.map((f) => (
                    <button
                        key={f.name}
                        onClick={() => handleFontChange(f.value)}
                        style={{
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.8rem',
                            borderColor: activeFont === f.value ? 'var(--accent-color)' : 'transparent',
                            background: activeFont === f.value ? 'rgba(176, 38, 255, 0.2)' : 'transparent'
                        }}
                    >
                        {f.name}
                    </button>
                ))}
            </div>
        </div>
    );
};
