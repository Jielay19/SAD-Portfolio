import { useState } from 'react';
import './App.css';

const NAV_ITEMS = [
  { id: 'Home', label: 'Home' },
  { id: 'About', label: 'About' },
  { id: 'Hobbies', label: 'Hobbies' },
  { id: 'Contact', label: 'Contact' },
];

const PROFILE_DETAILS = [
  ['Full Name', 'Jiel Pilande Jamine'],
  ['Age', '21 years old'],
  ['Birthday', 'October 19, 2005'],
  ['Gender', 'Female'],
  ['Address', 'Brgy. Culasian, Capoocan, Leyte'],
  ['Civil Status', 'Single'],
  ['Religion', 'Roman Catholic'],
  ['Height / Weight', "4'11\" / 40 kg"],
  ['Course & Year', 'BS in Information Technology — 3rd Year'],
  ['School', 'Eastern Visayas State University – Carigara Campus'],
];

const HOBBIES_LIST = [
  {
    tag: '01 • Art',
    title: 'Painting',
    desc: 'Expressing creativity through soft palettes, brushstrokes, and visual aesthetic designs.',
  },
  {
    tag: '02 • Music & Rhythm',
    title: 'Dancing & Singing',
    desc: 'Finding joy and energy through movement, rhythm, and unwinding with favorite songs.',
  },
  {
    tag: '03 • Active & Play',
    title: 'Badminton & Online Games',
    desc: 'Staying active on the court and enjoying strategic, fun matches in online games.',
  },
  {
    tag: '04 • Lifestyle',
    title: 'Cooking & Nature Adventures',
    desc: 'Trying comforting homemade recipes and exploring refreshing outdoor views.',
  },
  {
    tag: '05 • Hustle & Risk-Taking',
    title: 'Small Business & Entrepreneurship',
    desc: 'Taking smart risks to earn extra income—from offering nail extensions to selling clothes and everyday items.',
  },
];

function JielButterflyLogo({ width = 260, height = 210 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 320 240" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="plumWing" x1="40" y1="20" x2="155" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F9A8D4" />
          <stop offset="0.55" stopColor="#DB2777" />
          <stop offset="1" stopColor="#701A45" />
        </linearGradient>
        <linearGradient id="roseGoldScript" x1="35" y1="45" x2="295" y2="195" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF1F7" />
          <stop offset="0.5" stopColor="#F9A8D4" />
          <stop offset="1" stopColor="#E879F9" />
        </linearGradient>
        <linearGradient id="blossomGrad" x1="120" y1="145" x2="205" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBCFE8" />
          <stop offset="0.6" stopColor="#EC4899" />
          <stop offset="1" stopColor="#831843" />
        </linearGradient>
      </defs>

      <path
        d="M156 105C178 44 238 40 244 76C249 107 212 126 178 118"
        stroke="url(#roseGoldScript)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="176" cy="96" r="2.2" fill="#FFF6FA" />
      <circle cx="186" cy="79" r="2.2" fill="#FFF6FA" />
      <circle cx="201" cy="66" r="2.2" fill="#FFF6FA" />
      <circle cx="218" cy="61" r="2.2" fill="#FFF6FA" />
      <circle cx="232" cy="68" r="2.2" fill="#FFF6FA" />
      <circle cx="237" cy="84" r="2.2" fill="#FFF6FA" />

      <path
        d="M148 106C128 60 88 26 68 34C54 40 66 72 86 92C60 86 44 96 49 112C54 126 92 132 145 116"
        fill="url(#plumWing)"
        stroke="#FBCFE8"
        strokeWidth="1.6"
      />
      <path
        d="M146 115C108 122 86 142 94 156C101 168 126 156 148 122"
        fill="url(#plumWing)"
        stroke="#F9A8D4"
        strokeWidth="1.4"
      />
      <path
        d="M148 104C136 80 122 52 110 40"
        stroke="#FFF6FA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="109" cy="39" r="2.6" fill="#FBCFE8" />

      <path
        d="M144 114C110 132 62 172 34 196"
        stroke="url(#roseGoldScript)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M158 116C198 114 252 104 294 94"
        stroke="url(#roseGoldScript)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M156 122C196 138 242 152 282 154"
        stroke="url(#roseGoldScript)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <text
        x="164"
        y="138"
        textAnchor="middle"
        fill="url(#roseGoldScript)"
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="800"
        fontSize="54"
        letterSpacing="7"
      >
        JIEL
      </text>

      <g transform="translate(164, 182)">
        <ellipse cx="0" cy="-18" rx="9" ry="16" fill="url(#blossomGrad)" />
        <ellipse cx="16" cy="-6" rx="15" ry="8.5" transform="rotate(25 16 -6)" fill="url(#blossomGrad)" />
        <ellipse cx="11" cy="14" rx="15" ry="8.5" transform="rotate(-35 11 14)" fill="url(#blossomGrad)" />
        <ellipse cx="-11" cy="14" rx="15" ry="8.5" transform="rotate(35 -11 14)" fill="url(#blossomGrad)" />
        <ellipse cx="-16" cy="-6" rx="15" ry="8.5" transform="rotate(-25 -16 -6)" fill="url(#blossomGrad)" />
        <circle cx="0" cy="0" r="7.5" fill="#FFF1F7" stroke="#F472B6" strokeWidth="2" />
        <circle cx="0" cy="0" r="3" fill="#DB2777" />
      </g>

      <path d="M242 46L244.5 52L251 54.5L244.5 57L242 63.5L239.5 57L233 54.5L239.5 52L242 46Z" fill="#FFF1F7" />
      <circle cx="278" cy="124" r="3" fill="#F9A8D4" />
    </svg>
  );
}

function AppIcon({ type }) {
  if (type === 'facebook') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
      </svg>
    );
  }
  if (type === 'instagram') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (type === 'tiktok') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.6 5.8A4.3 4.3 0 0 1 15.3 3h-3v11.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V8.8a5.6 5.6 0 1 0 4.8 5.6V8.7a7.3 7.3 0 0 0 4.2 1.3V7a4.3 4.3 0 0 1-2.9-1.2z" />
      </svg>
    );
  }
  if (type === 'gmail') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3.5 6.5L12 13l8.5-6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path
        d="M21 16.5v2.7a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-7.8-2.8 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3 5a1.8 1.8 0 0 1 1.8-2h2.7a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.7.6 2.5a1.8 1.8 0 0 1-.4 1.9L8.4 10a14.4 14.4 0 0 0 5.6 5.6l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.5 2.5.6a1.8 1.8 0 0 1 1.5 1.8z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CONTACT_ITEMS = [
  {
    type: 'facebook',
    app: 'Facebook',
    account: 'Jiel Pilande Jamine',
    href: null,
  },
  {
    type: 'instagram',
    app: 'Instagram',
    account: '@ms.jamine',
    href: null,
  },
  {
    type: 'tiktok',
    app: 'TikTok',
    account: '@its_jielay',
    href: null,
  },
  {
    type: 'gmail',
    app: 'Gmail',
    account: 'jaminejiel@gmail.com',
    href: 'mailto:jaminejiel@gmail.com',
  },
  {
    type: 'phone',
    app: 'Mobile Number',
    account: '09465929337',
    href: 'tel:09465929337',
  },
];

export default function App() {
  const [activePage, setActivePage] = useState('Home');

  return (
    <div className="portfolio-app">
      <header className="navbar">
        <div className="wrap navbar-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => setActivePage('Home')}
          >
            <JielButterflyLogo width={46} height={36} />
            <span>JIEL</span>
          </button>

          <nav className="nav-links" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activePage === item.id ? 'active' : ''}
                onClick={() => setActivePage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activePage === 'Home' && (
          <section className="wrap hero-section">
            <div>
              <h1 className="portfolio-display">PORTFOLIO</h1>
              <p className="hero-sub">
                Hello, I&rsquo;m <em>Jiel Pilande Jamine</em>
              </p>
              <p className="hero-bio">
                Welcome to my personal space! I&rsquo;m a 21-year-old 3rd-year BS in
                Information Technology student at Eastern Visayas State University – Carigara
                Campus, from Brgy. Culasian, Capoocan, Leyte. I love blending creativity
                and resourcefulness—whether painting, singing, dancing, exploring nature,
                or taking bold business steps like nail extensions and selling clothes and
                everyday essentials.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-pink"
                  onClick={() => setActivePage('About')}
                >
                  About Me
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setActivePage('Hobbies')}
                >
                  Explore Hobbies
                </button>
              </div>
            </div>

            <div className="mascot-area">
              <div className="emblem-showcase">
                <JielButterflyLogo width={270} height={210} />
              </div>
            </div>
          </section>
        )}

        {activePage === 'About' && (
          <section className="wrap panel-card">
            <h2 className="section-heading">
              About <span>Me</span>
            </h2>
            <div className="divider-line">
              <span />
              <hr />
              <span />
            </div>

            <div className="profile-split">
              <div className="pink-table">
                {PROFILE_DETAILS.map(([label, value]) => (
                  <div key={label} className="profile-row">
                    <span>{label}</span>
                    <strong>: {value}</strong>
                  </div>
                ))}
              </div>

              <div className="side-highlights">
                <div className="mini-box">
                  <small>Who I Am</small>
                  <p>
                    Simple, determined, and resourceful—balancing my BSIT studies at
                    EVSU-Carigara Campus with creative hobbies and hands-on small business
                    experience.
                  </p>
                </div>

                <div className="mini-box">
                  <small>Business &amp; Side Hustle</small>
                  <p>
                    Passionate about earning independently through nail extension services
                    and retail selling of clothes and everyday goods.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activePage === 'Hobbies' && (
          <section className="wrap panel-card">
            <h2 className="section-heading">
              My <span>Hobbies &amp; Interests</span>
            </h2>
            <div className="divider-line">
              <span />
              <hr />
              <span />
            </div>

            <div className="hobbies-grid">
              {HOBBIES_LIST.map((hobby) => (
                <article key={hobby.title} className="hobby-card">
                  <span className="hobby-badge">{hobby.tag}</span>
                  <h3>{hobby.title}</h3>
                  <p>{hobby.desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === 'Contact' && (
          <section className="wrap panel-card">
            <h2 className="section-heading">
              Get in <span>Touch</span>
            </h2>
            <div className="divider-line">
              <span />
              <hr />
              <span />
            </div>

            <div className="contact-grid">
              {CONTACT_ITEMS.map((item) => (
                <div key={item.app} className="contact-card">
                  <div className="app-icon-circle">
                    <AppIcon type={item.type} />
                  </div>
                  <div className="contact-info">
                    <span>{item.app}</span>
                    {item.href ? (
                      <a href={item.href}>{item.account}</a>
                    ) : (
                      <strong>{item.account}</strong>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>Jiel Pilande Jamine &bull; BSIT 3rd Year</span>
          <span className="footer-pill">{activePage}</span>
        </div>
      </footer>
    </div>
  );
}