import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Feather,
  Box,
  Heart,
  Lock,
  Star,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import './index.css';

// X/Twitter SVG icon (not in all lucide versions)
const TwitterIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* =========================================================
   DATA
   ========================================================= */
const TICKER_ITEMS = [
  'GOOBZ',
  'HANDCRAFTED 1/1',
  'ON ETHEREUM',
  'GOOBZY STAY',
  'FRAME BY FRAME',
  'EACH GOOB IS UNIQUE',
  '3D TOY COLLECTIBLE',
  'LIMITED SUPPLY',
  'TELL THE STORY',
  'COLLECTORS ONLY',
];

const GALLERY_ITEMS = [
  {
    id: 'goobz_089',
    src: '/goobz_089.png',
    name: 'GOOB #089',
    trait: 'CORRIDOR',
    rarity: 'RARE',
    rarityClass: 'rarity-rare',
  },
  {
    id: 'goobz_blue',
    src: '/goobz_blue.png',
    name: 'GOOB #012',
    trait: 'BLUE VARIANT',
    rarity: 'EPIC',
    rarityClass: 'rarity-epic',
  },
  {
    id: 'goobz_gold',
    src: '/goobz_gold.png',
    name: 'GOOB #001',
    trait: 'GOLD GENESIS',
    rarity: 'LEGENDARY',
    rarityClass: 'rarity-legendary',
  },
  {
    id: 'goobz_void',
    src: '/goobz_void.png',
    name: 'GOOB #777',
    trait: 'VOID EDITION',
    rarity: 'MYTHIC',
    rarityClass: 'rarity-mythic',
  },
];

const CRAFT_PILLARS = [
  {
    icon: <Feather size={20} />,
    name: 'Handcrafted Animation',
    desc: 'Every Goob begins as an original character, meticulously crafted and animated frame by frame. Not generated. Not templated. Handmade.',
  },
  {
    icon: <Box size={20} />,
    name: '3D Toy Collectible',
    desc: 'Each piece is paired with its own unique 3D toy — a one‑of‑one physical collectible that exists beyond the screen, extending ownership into the real world.',
  },
  {
    icon: <Heart size={20} />,
    name: 'Intentional Rarity',
    desc: 'Supply is intentionally small. Every release is limited to preserve rarity, protect collection integrity, and ensure every Goob remains personal to its collector.',
  },
  {
    icon: <Star size={20} />,
    name: 'Art‑First Culture',
    desc: 'We are not here to chase attention, recognition, or short‑lived hype. Our goal is singular: create something that genuinely stands apart from everything else.',
  },
  {
    icon: <Lock size={20} />,
    name: 'Whitelist by Contribution',
    desc: 'Access is thoughtfully allocated to those who genuinely connect with our vision — not whoever asks first or shouts the loudest.',
  },
  {
    icon: <Sparkles size={20} />,
    name: 'Ownership with Purpose',
    desc: 'Meaningful collectibles are earned through craftsmanship, originality, and the culture built around them — not endless supply or speculation.',
  },
];

const LORE_STATS = [
  { val: '1/1', label: 'Every Goob is Unique' },
  { val: 'ETH', label: 'On Ethereum' },
  { val: 'Small', label: 'Intentional Supply' },
  { val: '∞', label: 'Layers of Craft' },
];

/* =========================================================
   WHITELIST STEPS
   ========================================================= */
const WL_STEPS = [
  { num: '01', label: 'Post about Goobz', desc: 'Share genuine thoughts, reactions, and energy about the project with your community.' },
  { num: '02', label: 'Write about Goobz', desc: 'Long‑form pieces, threads, essays — anything that tells the story and contributes to the narrative.' },
  { num: '03', label: 'Create original content', desc: 'Art, videos, memes, animations. Show us what Goobz means to you through your own creative lens.' },
  { num: '04', label: 'Contribute to growth', desc: 'Introduce new collectors, support the project organically, and help shape what Goobz becomes.' },
];

/* =========================================================
   SUB-COMPONENTS
   ========================================================= */
function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker-section" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span className="ticker-item" key={i}>
            {item}
            <span className="ticker-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

interface GalleryCardProps {
  item: typeof GALLERY_ITEMS[0];
  index: number;
}

function GalleryCard({ item, index }: GalleryCardProps) {
  return (
    <motion.div
      className="gallery-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="gallery-card-img">
        <img src={item.src} alt={item.name} loading="lazy" />
      </div>
      <div className="gallery-card-info">
        <div>
          <div className="name">{item.name}</div>
          <div className="trait-label">{item.trait}</div>
        </div>
        <span className={`rarity ${item.rarityClass}`}>{item.rarity}</span>
      </div>
    </motion.div>
  );
}

function CraftCard({ pillar, index }: { pillar: typeof CRAFT_PILLARS[0]; index: number }) {
  return (
    <motion.div
      className="spec-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="spec-icon">{pillar.icon}</div>
      <div className="spec-name">{pillar.name}</div>
      <p className="spec-desc">{pillar.desc}</p>
    </motion.div>
  );
}

/* =========================================================
   WHITELIST SECTION
   ========================================================= */
function WhitelistSection() {
  return (
    <section id="whitelist" className="wl-section">
      <div className="container">
        <div className="wl-inner">
          <motion.div
            className="wl-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label">// Access</p>
            <h2 className="section-title" style={{ color: 'white', marginBottom: '24px' }}>
              Whitelist<br />
              <span style={{ color: 'var(--color-purple-light)' }}>by Contribution</span>
            </h2>
            <p className="wl-body">
              Whitelist access won't be based on who asks first or who shouts the loudest.
              It will be thoughtfully allocated to individuals and communities who genuinely
              connect with our vision.
            </p>
            <p className="wl-body">
              Those who contribute organically from the beginning — sharing thoughtful content,
              creating art, posting meaningful alpha, introducing new collectors, and supporting
              the project because they believe in it — will always be recognised.
            </p>
            <p className="wl-body" style={{ color: 'rgba(217,205,143,0.5)', fontStyle: 'italic' }}>
              Outstanding contributions may be invited into a private community where future
              collaborations, early access, and whitelist opportunities will be discussed.
            </p>
            <div className="wl-cta-row">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                id="wl-twitter-btn"
                className="wl-cta-btn"
              >
                <TwitterIcon size={14} />
                Post on X / Twitter
              </a>
              <span className="wl-tagline">Goobzy Stay. .Goobz</span>
            </div>
          </motion.div>

          <motion.div
            className="wl-right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wl-steps">
              {WL_STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  className="wl-step"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="wl-step-num">{step.num}</div>
                  <div className="wl-step-content">
                    <div className="wl-step-label">{step.label}</div>
                    <div className="wl-step-desc">{step.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Logo card */}
            <motion.div
              className="wl-logo-card"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img src="/goobz_logo.png" alt="Goobz — Handcrafted. 1/1. On Ethereum." />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MINT CARD
   ========================================================= */
function MintCard() {
  const [qty, setQty] = useState(1);
  const [minting, setMinting] = useState(false);
  const [minted, setMinted] = useState(false);

  const dec = () => setQty((q) => Math.max(1, q - 1));
  const inc = () => setQty((q) => Math.min(5, q + 1));

  const handleMint = () => {
    if (minting || minted) return;
    setMinting(true);
    setTimeout(() => {
      setMinting(false);
      setMinted(true);
      setTimeout(() => setMinted(false), 3000);
    }, 2000);
  };

  const btnLabel = minted
    ? '✓ Secured'
    : minting
    ? 'Minting...'
    : `Mint × ${qty}`;

  return (
    <motion.div
      className="mint-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mint-card-header">
        <div className="mint-stat">
          <label>Available</label>
          <span className="mint-stat-val">TBA</span>
        </div>
        <div className="mint-stat right">
          <label>Network</label>
          <span className="mint-stat-val eth-value">Ethereum</span>
        </div>
      </div>

      <div className="mint-progress-bar">
        <div className="mint-progress-fill" />
      </div>

      <div className="mint-eth-note">
        <span className="eth-badge">⟠ ETH</span>
        <span>Supply intentionally limited. See you on Ethereum.</span>
      </div>

      <div className="mint-controls">
        <div className="qty-control" role="group" aria-label="Mint quantity">
          <button
            id="qty-dec"
            className="qty-btn"
            onClick={dec}
            aria-label="Decrease quantity"
            disabled={qty <= 1}
          >
            −
          </button>
          <span className="qty-value" aria-live="polite">{qty}</span>
          <button
            id="qty-inc"
            className="qty-btn"
            onClick={inc}
            aria-label="Increase quantity"
            disabled={qty >= 5}
          >
            +
          </button>
        </div>

        <button
          id="mint-btn"
          className={`mint-btn ${minting ? 'minting' : ''} ${minted ? 'minted' : ''}`}
          onClick={handleMint}
          disabled={minting}
          aria-busy={minting}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={btnLabel}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {btnLabel}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <p className="mint-fine-print">Whitelist-only launch · Max 1 per wallet · Handcrafted 1/1</p>
    </motion.div>
  );
}

/* =========================================================
   HEADER
   ========================================================= */
function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        {/* Logo with premium image */}
        <div className="header-logo">
          <div className="logo-img-wrap">
            <img src="/goobz_logo.png" alt="Goobz Logo" className="logo-img" />
          </div>
          <div className="logo-text-block">
            <span className="logo-main">GOOBZ</span>
            <span className="logo-sub">Goobzy Stay</span>
          </div>
        </div>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#story">Story</a>
          <a href="#gallery">Gallery</a>
          <a href="#craft">Craft</a>
          <a href="#whitelist">Whitelist</a>
        </nav>

        <a
          id="connect-wallet-btn"
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          className="connect-btn"
          aria-label="Follow on Twitter / X"
        >
          <TwitterIcon size={12} />
          <span>Follow on X</span>
        </a>
      </div>
    </header>
  );
}

/* =========================================================
   MAIN
   ========================================================= */
export default function GoobzMint() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <>
      <Header />

      {/* ========== HERO ========== */}
      <main id="story" ref={heroRef} className="hero-section">
        <motion.div className="hero-bg" style={{ y: bgY }} />
        <div className="hero-bg-vignette" />

        <div className="hero-inner">
          {/* LEFT */}
          <div className="hero-left">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-badge">
                <Sparkles size={11} />
                Handcrafted · 1/1 · On Ethereum
              </span>
            </motion.div>

            <motion.h1
              className="hero-headline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              WHERE ART
              <span className="accent">BECOMES A<br />COLLECTIBLE</span>
            </motion.h1>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Goobz is where handcrafted 1/1 animation becomes true collectible art.
              Every Goob begins as an original character, meticulously crafted and animated
              frame by frame — then paired with its own unique 3D toy.
            </motion.p>

            <MintCard />
          </div>

          {/* RIGHT — Floating NFT Card */}
          <div className="hero-right" aria-label="Featured GOOB NFT">
            <div className="glow-orb" />
            <div className="card-decoration card-deco-1" />
            <div className="card-decoration card-deco-2" />
            <div className="card-decoration card-deco-3" />

            {/* Premium Logo Feature Card */}
            <div className="hero-logo-stack">
              <motion.div
                className="hero-logo-card"
                animate={{ y: [0, -18, 0], rotate: [0, 0.6, -0.6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="hero-logo-img-wrap">
                  <img
                    src="/goobz_logo.png"
                    alt="Goobz — Handcrafted. 1/1. On Ethereum."
                    width={320}
                    height={320}
                    fetchPriority="high"
                  />
                </div>
                <div className="hero-logo-card-footer">
                  <div className="nft-card-id">
                    <span>Goobz Genesis</span>
                    <span>GOOBZ ORIGIN</span>
                  </div>
                  <span className="nft-card-badge hero-eth-badge">⟠ ETH</span>
                </div>
              </motion.div>

              {/* Small floating NFT preview card behind */}
              <motion.div
                className="nft-mini-card"
                animate={{ y: [0, 12, 0], rotate: [-4, -2, -4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <img src="/goobz_089.png" alt="GOOB #089" />
                <span className="mini-card-label">GOOB #089</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="scroll-hint"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
          <span>Scroll</span>
        </motion.div>
      </main>

      {/* ========== TICKER ========== */}
      <Ticker />

      {/* ========== MANIFESTO ========== */}
      <section id="manifesto" className="manifesto-section">
        <div className="container">
          <div className="manifesto-inner">
            <motion.div
              className="manifesto-quote-block"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="manifesto-rule" />
              <blockquote className="manifesto-quote">
                "We are not here to chase attention, recognition,<br />
                or short‑lived hype. Our goal is simple:<br />
                <em>create something that stands apart.</em>"
              </blockquote>
              <div className="manifesto-rule" />
              <p className="manifesto-attr">— Goobz</p>
            </motion.div>

            <motion.div
              className="manifesto-body-grid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>
                More than a digital collectible, each Goob is paired with its own unique 3D toy —
                creating a one‑of‑one collectible experience that exists beyond the screen.
              </p>
              <p>
                Every release is intentionally limited to preserve rarity, protect the integrity
                of the collection, and ensure every Goob remains personal to its collector.
                We believe meaningful collectibles are earned through craftsmanship, originality,
                and the culture built around them — not through endless supply or speculation.
              </p>
              <p className="manifesto-ethereum">
                <span className="eth-orb">⟠</span>
                <strong>See you on Ethereum.</strong>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== GALLERY ========== */}
      <section id="gallery" className="gallery-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="section-label">// The Collection</p>
            <h2 className="section-title">Meet the Goobz</h2>
          </motion.div>

          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== CRAFT PILLARS ========== */}
      <section id="craft" className="specs-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="specs-label">// What Makes a Goob</p>
            <h2 className="specs-title">Built on Craft</h2>
          </motion.div>

          <div className="specs-grid">
            {CRAFT_PILLARS.map((p, i) => (
              <CraftCard key={p.name} pillar={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHITELIST ========== */}
      <WhitelistSection />

      {/* ========== LORE / STATS ========== */}
      <section id="lore" className="lore-section">
        <div className="container">
          <div className="lore-grid">
            <motion.div
              className="lore-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="section-label">// The Goobverse</p>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Goobz is for collectors who value<br />
                <span style={{ color: 'var(--color-purple)' }}>ownership with purpose.</span>
              </h2>

              <p>
                <strong>Every release is intentionally limited.</strong> This isn't about farming
                engagement or posting for a quick flip. We're looking for people who want to grow
                alongside us and help shape what Goobz becomes.
              </p>
              <p>
                Supporters will be recognised separately and given priority for their genuine
                contributions. Our founder will be revealed in due time as we continue building
                with transparency and intention.
              </p>
              <p style={{ fontStyle: 'italic', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                This is only the beginning. Tell the story.
              </p>

              <div className="lore-stats">
                {LORE_STATS.map((s) => (
                  <div className="lore-stat" key={s.label}>
                    <span className="stat-val">{s.val}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="lore-visual"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="lore-img-stack">
                <div className="lore-img-back">
                  <img src="/goobz_void.png" alt="GOOB #777 Void Edition" />
                </div>
                <motion.div
                  className="lore-img-front"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img src="/goobz_gold.png" alt="GOOB #001 Gold Genesis" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="container">
            <div className="footer-logo-block">
              <div className="footer-logo-img">
                <img src="/goobz_logo.png" alt="Goobz" />
              </div>
              <div>
                <div className="footer-brand">GOOBZ</div>
                <div className="footer-tagline">Goobzy Stay. .Goobz</div>
              </div>
            </div>
            <p className="footer-desc">
              Handcrafted 1/1 animation. True collectible art.<br />
              On Ethereum. Supply intentionally small.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <div className="footer-links">
              <a href="#story">Story</a>
              <a href="#gallery">Gallery</a>
              <a href="#craft">Craft</a>
              <a href="#whitelist">Whitelist</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                X / Twitter <ExternalLink size={10} style={{ display: 'inline', verticalAlign: 'middle' }} />
              </a>
            </div>
            <p className="footer-copy">© 2026 Goobz. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
