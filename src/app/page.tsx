const categories = [
  { name: "Vegetables", detail: "Leafy greens, roots and seasonal crops", icon: "🥬" },
  { name: "Fruits", detail: "Island-grown tropical and seasonal fruits", icon: "🥭" },
  { name: "Coconut", detail: "Fresh coconuts and coconut products", icon: "🥥" },
  { name: "Herbs & spices", detail: "Fresh herbs and local flavour", icon: "🌿" },
];

const steps = [
  ["01", "Discover local produce", "Browse listings from farmers across the Maldives."],
  ["02", "Confirm availability", "Farmers confirm current quantity, quality and price for every order."],
  ["03", "Agree and order", "Verified business buyers place orders directly with verified farmers."],
  ["04", "Farmer delivers", "The farmer arranges delivery directly to the business buyer."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">R</span><span>raajje<span className="brand-light">fresh</span></span></a>
        <div className="nav-links"><a href="#how">How it works</a><a href="#categories">Produce</a><a href="#about">About</a></div>
        <div className="nav-actions"><a className="login" href="/login">Log in</a><a className="button button-small" href="/register">Join Raajje Fresh <span>↗</span></a></div>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> GROWN IN THE MALDIVES · MADE FOR BUSINESS</div>
          <h1>Fresh from our islands.<br /><em>Direct to your business.</em></h1>
          <p className="hero-text">A simpler way for Maldivian farmers to supply hotels, resorts, restaurants and businesses with local produce.</p>
          <div className="hero-actions"><a className="button" href="/register?type=buyer">I’m a business buyer <span>↗</span></a><a className="text-link" href="/register?type=seller">I’m a farmer <span>→</span></a></div>
          <div className="hero-note"><span className="avatars">● ● ●</span> Supporting farmers and businesses across all Maldives</div>
        </div>
        <div className="hero-art" aria-label="Fresh local produce illustration">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="produce-card"><span className="produce-tag">LOCAL HARVEST</span><div className="produce-emoji">🥬🥒🍅</div><div className="produce-caption"><strong>Good food. Grown closer.</strong><span>From Maldivian farms</span></div></div>
          <div className="floating-note note-top">🌱 <span><b>Island grown</b><small>Local farmer network</small></span></div>
          <div className="floating-note note-bottom">📦 <span><b>Direct delivery</b><small>Farmer to business</small></span></div>
          <div className="sun-shape" />
        </div>
      </section>

      <section className="trust-strip"><div className="wrap trust-inner"><span>BUILT FOR MALDIVIAN BUSINESSES</span><b>Hotels & resorts</b><i /> <b>Restaurants</b><i /> <b>Cafés</b><i /> <b>Retailers</b><i /> <b>Food suppliers</b></div></section>

      <section className="section wrap" id="categories">
        <div className="section-heading"><div><div className="eyebrow">THE LOCAL HARVEST</div><h2>What are you looking for?</h2></div><p>Explore produce categories and connect with farmers who grow across our islands.</p></div>
        <div className="category-grid">{categories.map((item) => <a className="category" href="/produce" key={item.name}><span className="category-icon">{item.icon}</span><span><b>{item.name}</b><small>{item.detail}</small></span><span className="category-arrow">↗</span></a>)}</div>
      </section>

      <section className="how-section" id="how"><div className="wrap"><div className="eyebrow">SIMPLE, TRANSPARENT, LOCAL</div><h2>A better way to source local.</h2><p className="how-intro">From finding produce to confirming delivery, keep every step clear.</p><div className="steps">{steps.map(([num, title, detail]) => <article className="step" key={num}><span>{num}</span><h3>{title}</h3><p>{detail}</p></article>)}</div></div></section>

      <section className="bottom-cta wrap" id="about"><div><div className="eyebrow">GROW TOGETHER</div><h2>Let’s bring more local<br />produce to the table.</h2></div><a className="button" href="/register">Get started <span>↗</span></a></section>
      <footer><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark">R</span><span>raajje<span className="brand-light">fresh</span></span></a><span>Connecting Maldivian farms with local businesses.</span><span>© {new Date().getFullYear()} Raajje Fresh</span></div></footer>
    </main>
  );
}
