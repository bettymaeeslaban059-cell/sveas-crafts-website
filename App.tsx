import { useState } from 'react'
import { Heart, Menu, X, Instagram, Mail, ArrowUpRight, Sparkles } from 'lucide-react'

const products = [
  { name: 'Rosie the Crochet Bunny', price: '$34.50', category: 'Soft & stitched', tag: 'Best friend', emoji: '🐰', tint: 'pink', desc: 'A floppy-eared bunny crocheted stitch by stitch in soft cotton yarn, finished with rosy cheeks and a cream ribbon bow.' },
  { name: 'Wildflower Embroidery Hoop', price: '$42.00', category: 'Soft & stitched', tag: 'Wall art', emoji: '🌼', tint: 'peach', desc: 'A wreath of peach and pink wildflowers hand-embroidered on natural linen, ready to hang.' },
  { name: 'Pom-Pom Party Garland', price: '$26.75', category: 'Soft & stitched', tag: 'Room glow-up', emoji: '🌈', tint: 'mint', desc: 'Felted wool pom-poms and little stars strung on cotton cord for a cheerful room.' },
  { name: 'Petal Clay Earrings', price: '$18.90', category: 'Little treasures', tag: 'Featherlight', emoji: '🌸', tint: 'lilac', desc: 'Blossom-shaped polymer clay earrings, carefully finished with gold-plated hooks.' },
  { name: 'Polka Heart Trinket Dish', price: '$22.40', category: 'Little treasures', tag: 'Hand-painted', emoji: '💗', tint: 'butter', desc: 'A glossy blush heart for rings and tiny treasures, painted with white polka dots.' },
  { name: 'Rose Petal Soy Candle', price: '$19.80', category: 'Little treasures', tag: 'Smells lovely', emoji: '🕯️', tint: 'pink', desc: 'A hand-poured rose and vanilla candle in a reusable ceramic cup.' },
]
const gallery = [
  ['🧶', 'Granny square blanket', '96 squares in strawberry, peach and cream.'],
  ['🌷', 'Blush macrame hanging', 'Knotted cotton cord with tiny wooden beads.'],
  ['🌼', 'Pressed flower cards', 'Garden petals, watercolor hearts and little notes.'],
  ['🐻', 'The tiny friends shelf', 'A bear, a frog, a lamb and a kitten.'],
  ['☕', 'Painted morning mugs', 'Hand-painted florals in pink and lilac.'],
  ['💞', 'Friendship bracelets', 'Little keepsakes made for besties and sisters.'],
]
type Product = typeof products[number]

export default function App() {
  const [active, setActive] = useState('Everything')
  const [menuOpen, setMenuOpen] = useState(false)
  const [chosen, setChosen] = useState<Product | null>(null)
  const [sent, setSent] = useState(false)
  const shown = products.filter(p => active === 'Everything' || p.category === active)
  const links = ['Home', 'About', 'Products', 'Gallery', 'Contact']
  const go = (name: string) => {
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }
  return <div>
    <div className="announcement">A little handmade happiness, wrapped with love <span>♡</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={() => setMenuOpen(false)}><span className="brand-mark">s</span><span>Svea's <b>Crafts</b><small>MADE WITH A LITTLE EXTRA LOVE</small></span></a>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{links.map(l => <button key={l} onClick={() => go(l)}>{l}</button>)}</nav>
      <button className="header-cta" onClick={() => go('Contact')}>Say hello <ArrowUpRight size={15}/></button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> SMALL BATCH · BIG HEART</div>
          <h1>Little things,<br/><em>made with love.</em></h1>
          <p>Thoughtful handmade treasures for gifting, keeping, and making everyday moments a little sweeter.</p>
          <div className="hero-actions"><button className="primary" onClick={() => go('Products')}>Explore the collection <ArrowUpRight size={16}/></button><button className="text-link" onClick={() => go('About')}>Our little story <span>→</span></button></div>
          <div className="hero-note"><span className="note-heart">♡</span><span>Made slowly, by hand<br/><b>and always with heart.</b></span></div>
        </div>
        <div className="hero-art">
          <div className="sun"></div><div className="art-card"><div className="art-label">A handmade hug</div><div className="big-bunny">🐰</div><div className="art-flower">✿</div><div className="art-bottom">soft things & happy things</div></div>
          <span className="float flower-one">✿</span><span className="float flower-two">✽</span><span className="float sparkle-one">✧</span>
        </div>
        <div className="hero-bottom"><span>SCROLL A LITTLE</span><span className="scroll-line"></span><span>HANDMADE IN SMALL BATCHES</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">A NOTE FROM THE MAKER</div>
        <div className="intro-grid"><h2>Not just made.<br/><em>Made meaningful.</em></h2><div><p className="lead">Every stitch, brushstroke and tiny detail has a little piece of someone’s happy place in it.</p><p>At Svea's Crafts, we believe the loveliest things are the ones made with care. From cozy crochet friends to small keepsakes, each piece is made by hand and meant to make someone smile.</p><a className="under-link" href="#contact">Come say hello <span>↗</span></a></div></div>
        <div className="stats"><div><b>1,284</b><span>pieces made by hand</span></div><div><b>37</b><span>shades of yarn on the shelf</span></div><div><b>2019</b><span>first stitch sold</span></div></div>
      </section>

      <section className="products section" id="products">
        <div className="section-heading"><div><div className="section-kicker">THE LITTLE SHOP</div><h2>Made to make you <em>smile.</em></h2></div><p>One-of-a-kind details, soft colors, and a whole lot of love in every piece.</p></div>
        <div className="filters">{['Everything', 'Soft & stitched', 'Little treasures'].map(f => <button className={active === f ? 'filter active' : 'filter'} onClick={() => setActive(f)} key={f}>{f}</button>)}</div>
        <div className="product-grid">{shown.map((p, i) => <article className="product-card" key={p.name}><button className={'product-art '+p.tint} onClick={() => setChosen(p)} aria-label={'View '+p.name}><span className="product-tag">{p.tag}</span><span className="product-emoji">{p.emoji}</span><span className="quick-view">Quick view ↗</span></button><div className="product-info"><div><h3>{p.name}</h3><span>{p.category}</span></div><b>{p.price}</b></div><button className="inquire" onClick={() => { setChosen(p); go('Contact') }}>Ask about this piece <span>↗</span></button></article>)}</div>
      </section>

      <section className="quote-band"><span>“</span><p>The best gifts aren't perfect.<br/><em>They're personal.</em></p><span>♡</span></section>

      <section className="gallery section" id="gallery">
        <div className="section-heading"><div><div className="section-kicker">A FEW FAVORITES</div><h2>Little glimpses of <em>joy.</em></h2></div><p>A peek at the happy things that have come off our craft table.</p></div>
        <div className="gallery-grid">{gallery.map((g, i) => <div className={'gallery-card g'+i} key={g[1]}><div className="gallery-art"><span>{g[0]}</span><i>✿</i></div><div className="gallery-caption"><b>{g[1]}</b><span>{g[2]}</span></div></div>)}</div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy"><div className="section-kicker">LET'S MAKE SOMETHING SPECIAL</div><h2>Have a little<br/><em>something in mind?</em></h2><p>Questions, custom ideas, or just want to say hello? We'd love to hear from you.</p><div className="contact-detail"><Mail size={17}/><a href="mailto:hello@sveascrafts.com">hello@sveascrafts.com</a></div><div className="contact-detail"><Instagram size={17}/><span>@sveascrafts</span></div><div className="hours"><b>MAKER'S HOURS</b><span>Tue – Fri <strong>10am – 5pm</strong></span><span>Saturday <strong>9am – 2pm</strong></span><span>Sun & Mon <strong>Crafting day off</strong></span></div></div>
        <form className="contact-form" onSubmit={e => { e.preventDefault(); setSent(true) }}><div className="form-heading">Drop us a note <span>♡</span></div>{chosen && <div className="selected-piece">Asking about: <b>{chosen.name}</b></div>}<label>Your name<input required placeholder="What should we call you?"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label><label>What’s on your mind?<textarea required rows={4} placeholder="Tell us a little something..."/></label><button className="primary submit" type="submit">Send your note <ArrowUpRight size={16}/></button>{sent && <p className="success">Thank you! Your message is ready. Please email us directly at hello@sveascrafts.com.</p>}<small>We usually reply within 1–2 maker days.</small></form>
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">s</span><span>Svea's <b>Crafts</b><small>MADE WITH A LITTLE EXTRA LOVE</small></span></a><span>© {new Date().getFullYear()} Svea's Crafts. Made by hand, with heart.</span><a href="#home">Back to top ↑</a></footer>

    {chosen && <div className="modal-backdrop" onClick={() => setChosen(null)}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setChosen(null)} aria-label="Close">×</button><div className={'modal-art '+chosen.tint}>{chosen.emoji}</div><div className="section-kicker">{chosen.category}</div><h2>{chosen.name}</h2><b>{chosen.price}</b><p>{chosen.desc}</p><button className="primary" onClick={() => { setChosen(null); go('Contact') }}>Ask about this piece <ArrowUpRight size={16}/></button></div></div>}
    <a className="floating-heart" href="#contact" aria-label="Contact Svea's Crafts"><Heart size={18}/></a>
  </div>
}