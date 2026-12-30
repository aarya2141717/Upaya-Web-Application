"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const categories = [
  { name: "Plumbing", icon: "⌁", color: "mint" },
  { name: "Electrical", icon: "ϟ", color: "yellow" },
  { name: "Home repair", icon: "⌂", color: "blue" },
  { name: "Cleaning", icon: "✦", color: "pink" },
  { name: "Painting", icon: "◒", color: "purple" },
  { name: "Tutoring", icon: "▤", color: "orange" },
];

const providers = [
  { name: "Prakash Thapa", category: "Plumbing", tags: "tap leaking leak pipe drain", location: "Lalitpur", rating: "4.9", reviews: 128, price: "Rs. 700", initials: "PT", tone: "sage", badge: "Top rated" },
  { name: "Sita Gurung", category: "Electrical", tags: "wiring lights switch repair", location: "Kathmandu", rating: "4.8", reviews: 94, price: "Rs. 850", initials: "SG", tone: "rose", badge: "Verified" },
  { name: "Ramesh Shrestha", category: "Home repair", tags: "repair carpenter furniture", location: "Bhaktapur", rating: "5.0", reviews: 76, price: "Rs. 600", initials: "RS", tone: "sand", badge: "Popular" },
  { name: "Maya Tamang", category: "Cleaning", tags: "cleaning deep clean home", location: "Kathmandu", rating: "4.9", reviews: 63, price: "Rs. 500", initials: "MT", tone: "rose", badge: "Verified" },
  { name: "Anil Karki", category: "Painting", tags: "paint painting wall color", location: "Lalitpur", rating: "4.7", reviews: 51, price: "Rs. 900", initials: "AK", tone: "sand", badge: "Popular" },
  { name: "Nisha KC", category: "Tutoring", tags: "tutor tutoring math english", location: "Bhaktapur", rating: "5.0", reviews: 42, price: "Rs. 650", initials: "NK", tone: "sage", badge: "Top rated" },
];

function Brand({ light = false }: { light?: boolean }) {
  return <Link aria-label="Upaya home" className={`brand${light ? " brand-light" : ""}`} href="/"><span className="brand-mark">u</span><span>upaya</span></Link>;
}

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searched, setSearched] = useState(false);

  const visibleProviders = useMemo(() => {
    const serviceTerm = (activeCategory || service).trim().toLowerCase();
    const locationTerm = location.trim().toLowerCase();
    return providers.filter((provider) => {
      const searchTerms = serviceTerm.split(/\s+/).filter((term) => term.length > 2);
      const matchesService = !serviceTerm || provider.category.toLowerCase().includes(serviceTerm) || searchTerms.some((term) => provider.category.toLowerCase().includes(term) || provider.tags.includes(term));
      const matchesLocation = !locationTerm || provider.location.toLowerCase().includes(locationTerm);
      return matchesService && matchesLocation;
    });
  }, [activeCategory, location, service]);

  function toggleFavorite(name: string) {
    setFavorites((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
  }

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav aria-label="Main navigation" className="main-nav">
            <a className="nav-active" href="#services">Explore services</a>
            <a href="#providers">Find a provider</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <div className="header-actions">
            <Link className="header-login" href="/login">Log in</Link>
            <Link className="button button-dark button-small" href="/register">Join Upaya <ArrowIcon /></Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> GOOD HELP, RIGHT AROUND YOU</div>
            <h1>Local hands.<br /><span>Real peace</span> of mind.</h1>
            <p className="hero-description">Find people you can trust for the things your home needs. All from your neighborhood.</p>
            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true"><span>AM</span><span>SK</span><span>RT</span><span>+</span></div>
              <p><strong>2,400+ neighbors</strong><br />have found their people on Upaya</p>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of home services">
            <div className="art-sun" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-house"><div className="house-roof" /><div className="house-body"><div className="house-window window-one" /><div className="house-door" /><div className="house-window window-two" /></div><div className="house-ground" /></div>
            <div className="float-card float-card-top"><span className="float-icon">✦</span><span><b>Local & trusted</b><small>Neighbors recommend</small></span></div>
            <div className="float-card float-card-bottom"><span className="float-check">✓</span><span><b>Help is on the way</b><small>Request sent nearby</small></span></div>
            <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span>
          </div>
        </div>
      </section>

      <section className="search-wrap" aria-label="Search local services">
        <form className="search-card" onSubmit={(event) => {
          event.preventDefault();
          setActiveCategory("");
          setSearched(true);
          document.getElementById("providers")?.scrollIntoView({ behavior: "smooth" });
        }}>
          <label className="search-field"><span className="search-icon">⌕</span><span className="search-input-wrap"><span className="search-label">WHAT DO YOU NEED?</span><input aria-label="Service" onChange={(event) => setService(event.target.value)} placeholder="e.g. fix a leaking tap" value={service} /></span></label>
          <span className="search-divider" />
          <label className="search-field location-field"><span className="search-icon location-icon">⌖</span><span className="search-input-wrap"><span className="search-label">YOUR AREA</span><input aria-label="Location" onChange={(event) => setLocation(event.target.value)} placeholder="Kathmandu, Lalitpur..." value={location} /></span></label>
          <button className="button button-dark search-button" type="submit">Find help <ArrowIcon /></button>
        </form>
      </section>

      <section className="content-section categories-section" id="services">
        <div className="section-heading">
          <div><p className="section-kicker">A LITTLE HELP GOES A LONG WAY</p><h2>What can we help with?</h2></div>
          <button className="text-link" onClick={() => { setActiveCategory(""); setService(""); }} type="button">See all services <ArrowIcon /></button>
        </div>
        <div className="category-grid">
          {categories.map((category) => <button aria-pressed={activeCategory === category.name} className={`category-card category-${category.color}${activeCategory === category.name ? " category-selected" : ""}`} key={category.name} onClick={() => {
            setActiveCategory((current) => current === category.name ? "" : category.name);
            setService("");
            setSearched(true);
          }} type="button"><span className="category-icon">{category.icon}</span><span className="category-name">{category.name}</span><span aria-hidden="true" className="category-arrow">↗</span></button>)}
        </div>
      </section>

      <section className="provider-section" id="providers">
        <div className="content-section provider-content">
          <div className="section-heading">
            <div><p className="section-kicker">{searched ? "YOUR NEIGHBORHOOD MATCHES" : "GOOD PEOPLE, GOOD WORK"}</p><h2>{searched ? "Here for your home." : "Meet your local experts."}</h2></div>
            <Link className="text-link" href="/register">Become a provider <ArrowIcon /></Link>
          </div>
          {visibleProviders.length > 0 ? <div className="provider-grid">{visibleProviders.map((provider) => {
            const isFavorite = favorites.includes(provider.name);
            return <article className="provider-card" key={provider.name}>
              <div className={`provider-photo photo-${provider.tone}`}><div className="provider-person">{provider.initials}</div><span className="provider-badge"><span>✓</span> {provider.badge}</span>
                <button aria-label={isFavorite ? `Remove ${provider.name} from favorites` : `Save ${provider.name} to favorites`} aria-pressed={isFavorite} className={`favorite-button${isFavorite ? " favorite-active" : ""}`} onClick={() => toggleFavorite(provider.name)} type="button">{isFavorite ? "♥" : "♡"}</button>
              </div>
              <div className="provider-info"><div className="provider-title"><h3>{provider.name}</h3><span className="rating">★ {provider.rating}</span></div><p className="provider-specialty">{provider.category} <span>·</span> {provider.location}</p><div className="provider-meta"><span>{provider.reviews} happy neighbors</span><span>from <b>{provider.price}</b></span></div></div>
              <Link className="provider-action" href="/login">View profile <span>→</span></Link>
            </article>;
          })}</div> : <div className="empty-results"><span>⌕</span><h3>No matches just yet</h3><p>Try a nearby area or another service. Your local expert is out there.</p><button className="text-link" onClick={() => { setService(""); setLocation(""); setActiveCategory(""); }} type="button">Clear search</button></div>}
        </div>
      </section>

      <section className="how-section content-section" id="how-it-works">
        <div className="how-intro"><p className="section-kicker">SIMPLE AS SAYING NAMASTE</p><h2>Good work starts<br />with a good connection.</h2><p>No guesswork, no endless calls. Just a few simple steps to getting the help you need.</p><Link className="button button-dark" href="/register">Get started <ArrowIcon /></Link></div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><span className="step-icon">⌕</span><h3>Find your person</h3><p>Browse trusted local pros by service, location, and reviews.</p></article>
          <article className="step-card"><span className="step-number">02</span><span className="step-icon">✉</span><h3>Share the details</h3><p>Tell them what you need and choose a time that works.</p></article>
          <article className="step-card"><span className="step-number">03</span><span className="step-icon">♡</span><h3>Feel at home</h3><p>Get it done by a neighbor, and leave a review for the next one.</p></article>
        </div>
      </section>

      <section className="community-banner"><div className="banner-pattern" aria-hidden="true">✳　·　✳　·　✳</div><div className="banner-copy"><p className="section-kicker">YOUR SKILLS MATTER HERE</p><h2>Make your good work<br />go a little further.</h2><p>Join a community that helps local talent get discovered.</p></div><Link className="button button-light" href="/register">Offer your services <ArrowIcon /></Link></section>
      <footer className="site-footer"><Brand /><p>Made for neighbors, by neighbors. <span>♡</span></p><div><Link href="/login">Log in</Link><Link href="/register">Create account</Link><Link href="/forget-password">Need help?</Link></div><small>© 2025 Upaya. A little help, a lot closer.</small></footer>
    </main>
  );
}
