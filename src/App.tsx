import { useState } from 'react'
const palette = [
  { name: 'Lucky Yellow', hex: '#F8E656', role: 'Optimism · hero moments', className: 'bg-yellow' },
  { name: 'Lucky Green', hex: '#00BF63', role: 'Action · success · luck', className: 'bg-green' },
  { name: 'Cloud', hex: '#F5F5F5', role: 'Breathing room · base', className: 'bg-cloud' },
  { name: 'Soft Black', hex: '#302F34', role: 'Type · stamp · contrast', className: 'bg-ink' },
]

const gradients = [
  { name: 'Lucky Streak', css: 'linear-gradient(135deg, #F8E656 0%, #7DD86A 52%, #00BF63 100%)', text: 'ink', use: 'Launches · big news', headline: 'New drop. Same weird charm.' },
  { name: 'Sunny Side', css: 'linear-gradient(160deg, #FFF6B8 0%, #F8E656 48%, #FFB547 100%)', text: 'ink', use: 'Offers · festive posts', headline: 'Gift happy. Get lucky.' },
  { name: 'Mint Fizz', css: 'linear-gradient(180deg, #E9FBF1 0%, #8EE6B8 55%, #00BF63 100%)', text: 'ink', use: 'Product drops · gifts to self', headline: 'To: me. From: excellent taste.' },
  { name: 'Midnight Clover', css: 'radial-gradient(120% 90% at 85% 8%, #00BF63 0%, #0F5A39 40%, #302F34 80%)', text: 'light', use: 'Night drops · limited editions', headline: 'Late night? Lucky find.' },
  { name: 'Clover Field', css: 'radial-gradient(60% 55% at 12% 10%, #F8E656 0%, rgba(248,230,86,0) 100%), radial-gradient(70% 65% at 95% 100%, #00BF63 0%, rgba(0,191,99,0) 100%), #F5F5F5', text: 'ink', use: 'Carousels · quotes · reviews', headline: 'Saw this. Thought of you.' },
  { name: 'Paper Sun', css: 'radial-gradient(circle at 50% 118%, #F8E656 0%, #FBF3B8 30%, #F5F5F5 62%)', text: 'ink', use: 'Long reads · updates', headline: 'Small things. Long inside jokes.' },
]

const favicons = [
  { file: 'favicon-a-clover-yellow.svg', name: 'A · Clover on yellow', note: 'Recommended. Clearest at 16 px and the warmest tab in the row.', pick: true },
  { file: 'favicon-b-clover-ink.svg', name: 'B · Clover on soft black', note: 'Same mark for dark browser themes and app icons on dark wallpapers.' },
  { file: 'favicon-c-g-green.svg', name: 'C · The green G', note: 'Bold and simple. Borrows the “Go” from the wordmark.' },
  { file: 'favicon-d-hgl-yellow.svg', name: 'D · hgl monogram', note: 'Closest to the old top bar mark. Gets busy below 24 px.' },
]

const personality = ['CHEERFUL', 'THOUGHTFUL', 'WITTY', 'WARM', 'HONEST']

const voicePairs = [
  ['A small gift. A very specific “this is so you.”', 'Unique gifts for every occasion.'],
  ['Your desk called. It wants a personality.', 'Your desk is boring. Fix it.'],
  ['Payment didn’t go through. Try another method.', 'Oopsie! Your wallet said nope.'],
]

const slogans = [
  'Gift happy. Get lucky.',
  'Objects. With main-character energy.',
  'Less “for you.” More “so you.”',
  'Your desk called. It wants a personality.',
  'For no occasion. Quite the occasion.',
  'Small things. Long-running inside jokes.',
]

const phrases = [
  ['Saw this. Thought of your weird little shelf.', 'Gift discovery · personal, not generic'],
  ['A little “arre, this!” for your everyday.', 'Collection intro · light Hinglish'],
  ['Plot twist: it’s for you.', 'Self-gifting · no excuse required'],
  ['The occasion? You saw this.', 'Everyday gifting · no calendar pressure'],
  ['Keep the box. We gave it lines.', 'Packaging · a second life, not a second bin'],
]

const touchpoints = [
  { place: '01 / THE FIRST SCROLL', title: 'Your “just browsing” has a plot now.', body: 'Odd little finds for desks, shelves and people with very specific taste.', label: 'Homepage hero' },
  { place: '02 / THE PRODUCT PAGE', title: 'For meetings that could’ve been a doodle.', body: 'A notebook gets a point of view. Its size, paper and price still get their own plain-English lines.', label: 'Illustrative notebook copy' },
  { place: '03 / THE SELF-GIFT', title: 'To: me. From: excellent taste.', body: 'A gift doesn’t need a witness. Or a birthday. Or a convincing backstory.', label: 'Self-gifting collection' },
  { place: '04 / THE DOORSTEP', title: 'Your screen time has become a real thing.', body: 'Start with “Delivered”, then add the grin. Never let a joke replace an order status.', label: 'Delivery confirmation' },
]

const unboxing = [
  ['OUTSIDE LID', 'There’s a “where did you get this?” in here.'],
  ['OPENING FLAP', 'Oh good. You’re an opener.'],
  ['TISSUE SEAL', 'A tiny drumroll, in sticker form.'],
  ['INSIDE BASE', 'Empty? Please. I’m a cable organiser now.'],
]

function Clover({ className = '' }: { className?: string }) {
  return <span className={`clover ${className}`} aria-hidden="true">✣</span>
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <p>{children}</p>
    </div>
  )
}

function CopyButton({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }
  return (
    <button type="button" className={`copy-btn${copied ? ' done' : ''}`} onClick={copy} title={text}>
      <span aria-live="polite">{copied ? 'Copied ✓' : label}</span>
    </button>
  )
}

const logoFiles = [
  'logo-horizontal-primary', 'logo-stacked-primary',
  'logo-horizontal-reverse', 'logo-stacked-reverse',
  'logo-horizontal-on-green', 'logo-stacked-on-green',
  'logo-horizontal-on-yellow', 'logo-stacked-on-yellow',
  'logo-horizontal-mono-ink', 'logo-stacked-mono-ink',
  'mark-green', 'mark-ink',
]

function App() {
  const publicAsset = (file: string) => `${import.meta.env.BASE_URL}${file}`

  return (
    <main>
      <nav className="topbar">
        <a className="nav-logo" href="#top" aria-label="Happy Go Lucky home">
          <img src={publicAsset('brand/logo/hgl-logo-horizontal-primary.svg')} alt="Happy Go Lucky" />
        </a>
        <div className="nav-links">
          <a href="#brand">Brand</a>
          <a href="#voice">Voice</a>
          <a href="#visuals">Visuals</a>
          <a href="#gradients">Gradients</a>
          <a href="#application">In action</a>
        </div>
        <div className="edition">
          <a href={publicAsset('brand-book.md')}>Markdown</a>
          <a href={publicAsset('llms.txt')}>AI index</a>
          <a className="kit-link" href="#downloads">Brand kit ↓</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">HAPPY GO LUCKY / THE PERSONALITY EDIT <Clover /></p>
          <h1>Gift happy.<br /><em>Get lucky.</em></h1>
          <p className="hero-intro">Because “add to cart” shouldn’t mean “subtract personality.” A brand book for small things that make a very good point.</p>
          <a className="chapter-link" href="#application">Meet the voice. It has things to say. <span aria-hidden="true">↗</span></a>
          <div className="author-row">
            <span>Oct 25, 2026</span>
            <span>Made with care by <a href="https://whattheweb.co.in" target="_blank" rel="noopener">WhatTheWeb</a></span>
          </div>
        </div>
        <div className="hero-art">
          <div className="burst burst-one">SO<br />YOU.</div>
          <div className="hero-sticker"><img src={publicAsset('brand/logo/hgl-logo-stacked-primary.svg')} alt="Happy Go Lucky logo" /></div>
          <div className="scribble">not another “nice gift.” ↓</div>
          <div className="hero-stamp">SMALL<br />TALK?<br />BIG NO.</div>
        </div>
      </header>

      <section className="manifesto" id="brand">
        <SectionLabel number="01">Brand heart</SectionLabel>
        <div className="manifesto-grid">
          <h2>A little odd.<br /><span>A lot of thought.</span></h2>
          <div>
            <p className="lead">The internet has enough things. We’re here for the “this is SO you” things.</p>
            <p>A mug can hold tea. It can also understand your entire morning. That’s our territory: novelty with a reason to stay. For your people. For your desk. For a perfectly ordinary Tuesday.</p>
          </div>
        </div>
        <div className="archetype">
          <div className="ratio">
            <div><strong>70</strong><span>%</span><p>Jester</p></div>
            <div><strong>30</strong><span>%</span><p>Caregiver</p></div>
          </div>
          <div className="archetype-notes">
            <p><strong>70% makes you look.</strong> Objects get a point of view.</p>
            <p><strong>30% looks after you.</strong> People never become the joke.</p>
            <p><strong>100% tells the truth.</strong> Especially at checkout.</p>
          </div>
        </div>
      </section>

      <section className="personality">
        <p className="eyebrow dark">IF WE WERE A PERSON...</p>
        <blockquote>“The friend who names your desk plant, remembers your oddly specific obsession, and brings a gift that becomes <u>an inside joke.</u>”</blockquote>
        <div className="traits">
          {personality.map((trait, index) => <span key={trait} className={index === 1 || index === 4 ? 'green' : ''}>{trait}</span>)}
        </div>
      </section>

      <section className="story">
        <SectionLabel number="02">Our story</SectionLabel>
        <div className="story-grid">
          <div className="story-title">
            <p>Our point of view.<br />Not a made-up origin story.</p>
            <h2>Less stuff.<br />More<br />“that’s me.”</h2>
          </div>
          <div className="story-copy">
            <p>Scroll. Scroll. Same mug. Different website. Somewhere along the way, shopping got very good at showing us things—and a little bad at making us feel anything.</p>
            <p>We want the pause. The oddly accurate find. The “sending this to you immediately.” Useful little objects with enough character to become part of someone’s day.</p>
            <p className="highlight">Not “I needed to buy something.”<br /><strong>“I saw this and there you were.”</strong></p>
          </div>
          <div className="meaning">
            <div><b>Happy</b><p>The involuntary grin. Before the price tag.</p></div>
            <div><b>Go</b><p>From “look at this” to “this is yours.”</p></div>
            <div><b>Lucky</b><p>Someone gets you. Even when that someone is you.</p></div>
          </div>
        </div>
      </section>

      <section className="voice" id="voice">
        <SectionLabel number="03">Voice & tone</SectionLabel>
        <div className="voice-head">
          <h2>Give the mug<br /><span>a speaking part.</span></h2>
          <p>Spot something true. Give it a small twist. Stop before it becomes a stand-up set. Gen Z timing, not a slang subscription.</p>
        </div>
        <div className="rules">
          {[
            ['01', 'Start with a real thing.', 'A cold cup of chai. A cable drawer. Not “good vibes.”'],
            ['02', 'Give it one twist.', 'Let a desk call. Let a box apply for a second job.'],
            ['03', 'Care is not a punchline.', 'No jokes about bodies, budgets, identity or distress.'],
            ['04', 'Know when to be quiet.', 'Money, delays and returns need facts, not a bit.'],
          ].map(([n, title, copy]) => (
            <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
        <div className="say-grid">
          <div className="say yes">
            <h3>YES, SAY THIS <span>✓</span></h3>
            {voicePairs.map(([yes]) => <p key={yes}>“{yes}”</p>)}
          </div>
          <div className="say no">
            <h3>NOPE, NOT THIS <span>×</span></h3>
            {voicePairs.map(([, no]) => <p key={no}>“{no}”</p>)}
          </div>
        </div>
        <div className="tone-meter">
          <p className="eyebrow">SAME FRIEND. DIFFERENT VOLUME.</p>
          <div><b>Discovery / 8</b><p>“Your shelf has entered its interesting era.”</p></div>
          <div><b>Product details / 4</b><p>“A home for your pens. Dimensions and material below.”</p></div>
          <div><b>Support / 0</b><p>“We’re sorry your item arrived damaged. Here’s how to request help.”</p></div>
        </div>
      </section>

      <section className="visuals" id="visuals">
        <SectionLabel number="04">Visual world</SectionLabel>
        <div className="visual-heading">
          <h2>Bright. Bold.<br />Easy on the eyes.</h2>
          <p>Use generous neutral space, confident type and one happy colour at a time. Fun should feel intentional—not noisy.</p>
        </div>
        <div className="palette">
          {palette.map((color) => (
            <article key={color.hex} className={color.className}>
              <div className="color-top"><Clover /><CopyButton label={`${color.hex} · copy`} text={color.hex} /></div>
              <div><h3>{color.name}</h3><p>{color.role}</p></div>
            </article>
          ))}
        </div>
        <p className="ratio-note"><strong>THE COLOUR RULE</strong> 70% Cloud · 20% Soft Black · 10% bright, lucky colour</p>

        <div className="type-specimen">
          <div>
            <p className="eyebrow dark">DISPLAY + LOGO · BRICOLAGE GROTESQUE</p>
            <div className="display-type">Big joy.<br /><span>Zero fuss.</span></div>
            <p>ExtraBold, slightly condensed. The same face draws the wordmark, so every headline already sounds like the logo. Its little ink traps keep it playful, never childish.</p>
            <div className="font-dl">
              <a href={publicAsset('downloads/BricolageGrotesqueCondensed-ExtraBold.ttf')} download>Logo cut · TTF</a>
              <a href={publicAsset('downloads/BricolageGrotesque-Variable.ttf')} download>Full family · variable TTF</a>
            </div>
          </div>
          <div>
            <p className="eyebrow dark">BODY + UI · POPPINS</p>
            <div className="body-type">Clear enough for every Lucky One.</div>
            <p>Poppins keeps details friendly, readable and fuss-free—from product names to payment facts.</p>
            <div className="alphabet">Aa Bb Cc Dd Ee<br />0123456789 ₹?!</div>
            <div className="font-dl">
              <a href={publicAsset('downloads/hgl-fonts.zip')} download>Both fonts · ZIP</a>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-section" id="logo">
        <SectionLabel number="05">Logo system</SectionLabel>
        <div className="logo-intro">
          <h2>Bigger mark.<br />Zero wasted space.</h2>
          <p>The old file was a stacked sticker inside a big empty square, so it always rendered tiny. The new system is drawn edge to edge in vector, with a horizontal lockup for anywhere short and wide, and a clover that works alone.</p>
        </div>
        <div className="logo-grid">
          <div className="logo-card light wide"><img src={publicAsset('brand/logo/hgl-logo-horizontal-primary.svg')} alt="Primary horizontal Happy Go Lucky logo" /><span>01 · PRIMARY · HORIZONTAL</span></div>
          <div className="logo-card green-card"><img className="stacked" src={publicAsset('brand/logo/hgl-logo-stacked-on-green.svg')} alt="Stacked Happy Go Lucky logo on green" /><span>02 · STACKED · HIGH ENERGY</span></div>
          <div className="logo-card ink-card"><img src={publicAsset('brand/logo/hgl-logo-horizontal-reverse.svg')} alt="Happy Go Lucky logo on soft black" /><span>03 · REVERSE</span></div>
          <div className="logo-card light"><img className="mark" src={publicAsset('brand/logo/hgl-mark-green.svg')} alt="Happy Go Lucky clover mark" /><span>04 · THE CLOVER</span></div>
          <div className="stamp-card">
            <div className="round-stamp"><img src={publicAsset('brand/logo/hgl-mark-ink.svg')} alt="" /><b>HAPPY GO LUCKY</b><small>GIFT HAPPY · GET LUCKY</small></div>
            <span>05 · PACKAGING STAMP</span>
          </div>
        </div>
        <div className="logo-rules">
          <p><b>WHICH ONE</b> Horizontal for nav bars, emails and footers. Stacked for squares, stories and packaging. Clover alone for avatars and favicons.</p>
          <p><b>MINIMUM SIZE</b> Horizontal 24 px tall. Stacked 64 px tall. Clover 16 px. Clear space all round equals the height of the “o” in Go.</p>
          <p><b>DON’T</b> Stretch it, outline it, add shadows or put it on a busy photo. Only “Go” and the clover get the lucky colour.</p>
        </div>
        <div className="kit" id="downloads">
          <div className="kit-copy">
            <p className="eyebrow">THE BRAND KIT</p>
            <h3>Everything, in one download.</h3>
            <p>All 12 logo files as SVG and transparent PNG, four favicon sets (SVG, ICO and PNG from 16 to 512 px), and both brand fonts with their free licence. A short README in each folder says which file goes where.</p>
          </div>
          <div className="kit-buttons">
            <a className="kit-main" href={publicAsset('downloads/hgl-brand-kit.zip')} download>
              <span>Full brand kit</span><small>Logos, favicons, fonts · ZIP · 1.3 MB</small>
            </a>
            <a href={publicAsset('downloads/hgl-logo-kit.zip')} download>
              <span>Logos + favicons</span><small>SVG, PNG, ICO · ZIP · 0.6 MB</small>
            </a>
            <a href={publicAsset('downloads/hgl-fonts.zip')} download>
              <span>Fonts only</span><small>Bricolage Grotesque + Poppins · ZIP · 0.6 MB</small>
            </a>
          </div>
          <div className="kit-dev">
            <b>For developers and AI tools</b>
            <a href={publicAsset('DESIGN.md')}>DESIGN.md</a>
            <a href={publicAsset('tokens.css')}>tokens.css</a>
            <a href={publicAsset('design-tokens.json')}>design-tokens.json</a>
            <a href={publicAsset('tailwind-theme.css')}>Tailwind theme</a>
            <a href={publicAsset('llms.txt')}>llms.txt</a>
          </div>
        </div>
        {(['svg', 'png'] as const).map((ext) => (
          <div className="downloads" key={ext}>
            <b>Single {ext.toUpperCase()}</b>
            {logoFiles.map((v) => (
              <a key={v} href={publicAsset(`brand/logo/${ext === 'png' ? 'png/' : ''}hgl-${v}.${ext}`)} download>{v.replace(/^logo-/, '').replace(/-/g, ' ')}</a>
            ))}
          </div>
        ))}

        <div className="favicon-block">
          <h3>Favicon options</h3>
          <div className="favicon-grid">
            {favicons.map((f) => (
              <article key={f.file} className={f.pick ? 'pick' : ''}>
                <div className="browser-tab"><img src={publicAsset(`brand/favicon/${f.file}`)} alt="" /><span>Happy Go Lucky</span><i>×</i></div>
                <div className="favicon-sizes">
                  <img src={publicAsset(`brand/favicon/${f.file}`)} alt={`${f.name} favicon at 64 pixels`} style={{ width: 64 }} />
                  <img src={publicAsset(`brand/favicon/${f.file}`)} alt="" style={{ width: 32 }} />
                  <img src={publicAsset(`brand/favicon/${f.file}`)} alt="" style={{ width: 16 }} />
                </div>
                <h4>{f.name}{f.pick && <em>LIVE ON THIS SITE</em>}</h4>
                <p>{f.note}</p>
                <div className="favicon-links">
                  <a href={publicAsset(`brand/favicon/${f.file}`)} download>SVG</a>
                  <a href={publicAsset('downloads/hgl-logo-kit.zip')} download>All sizes + ICO</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gradients" id="gradients">
        <SectionLabel number="06">Gradients for posts</SectionLabel>
        <div className="gradient-head">
          <h2>Two brand colours.<br /><span>One soft blend.</span></h2>
          <p>Gradients are for social posts, stories and campaign banners, not the website UI. Each one mixes Lucky Yellow and Lucky Green with their own tints, so the feed stays recognisably ours.</p>
        </div>
        <div className="gradient-grid">
          {gradients.map((g) => (
            <article key={g.name}>
              <div className={`post ${g.text}`} style={{ background: g.css }}>
                <img src={publicAsset(g.text === 'light' ? 'brand/logo/hgl-logo-horizontal-reverse.svg' : 'brand/logo/hgl-logo-horizontal-primary.svg')} alt="" />
                <h3>{g.headline}</h3>
                <p>Odd little finds for people with very specific taste.</p>
              </div>
              <div className="gradient-meta">
                <b>{g.name}</b><span>{g.use}</span>
                <code>{g.css}</code>
                <div className="copy-row">
                  <CopyButton label="Copy CSS" text={`background: ${g.css};`} />
                  <CopyButton label="Copy hex colours" text={[...new Set(g.css.match(/#[0-9A-Fa-f]{6}/g) ?? [])].join(', ')} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="type-on-gradient">
          <div>
            <p className="eyebrow dark">HEADLINE ON GRADIENT</p>
            <div className="sample-head">Bricolage Grotesque<br />ExtraBold 800</div>
            <p>Width 75, tracking −2%, line height 0.95. At least 72 px on a 1080 px post. Heavy strokes hold their shape over colour where thin type goes muddy.</p>
          </div>
          <div>
            <p className="eyebrow dark">SUPPORTING LINE</p>
            <div className="sample-body">Poppins Medium 500</div>
            <p>At least 28 px on a 1080 px post, line height 1.4. One short line under the headline. Prices, dates and terms always in Poppins.</p>
          </div>
          <ul>
            <li>One gradient per post. Never two side by side.</li>
            <li>Soft Black text on light blends, Cloud text on Midnight Clover.</li>
            <li>No gradient on text itself. The type stays solid.</li>
            <li>Keep the logo in the calm corner of the blend.</li>
          </ul>
        </div>
      </section>

      <section className="language" id="application">
        <SectionLabel number="07">Brand language</SectionLabel>
        <h2>Not more copy.<br /><em>More character.</em></h2>
        <p className="language-intro">The slogan stays. The rest earns its place by sounding like it could only belong here.</p>
        <div className="slogan-grid">
          {slogans.map((slogan, i) => <div key={slogan} className={i === 0 ? 'featured' : ''}><span>0{i + 1}</span><p>{slogan}</p></div>)}
        </div>
        <div className="phrases">
          <h3>A few ways we enter the chat</h3>
          {phrases.map(([phrase, use]) => <div key={phrase}><b>{phrase}</b><span>{use}</span></div>)}
        </div>
      </section>

      <section className="copy-in-action">
        <SectionLabel number="08">From scroll to doorstep</SectionLabel>
        <div className="action-heading"><h2>One voice.<br />Different little plots.</h2><p>Original sample copy, not live offers or product claims. Use the pattern; don’t paste the same joke everywhere.</p></div>
        <div className="touchpoint-grid">
          {touchpoints.map(({ place, title, body, label }) => <article key={place}><span className="eyebrow">{place}</span><h3>{title}</h3><p>{body}</p><small>{label}</small></article>)}
        </div>
        <div className="care-strip"><b>Retail delight. Not retail pressure.</b><p>“Plot twist: it’s for you.” Yes. “Buy this to fix your mood.” No. We sell interesting things, not cures, guilt trips or permission to overspend.</p></div>
      </section>

      <section className="packaging">
        <div className="package-copy">
          <SectionLabel number="09">The box gets a speaking part</SectionLabel>
          <h2>Good things<br />come in<br />chatty boxes.</h2>
          <p>The parcel is not an ad with tape on it. It’s a tiny story: one line to get curious, one to open, one to keep. Let each surface say something new.</p>
          <p className="packaging-caption">Proposed unboxing copy and placement—not a claim about current packaging or included extras.</p>
          <div className="stamp-list">
            <span>NOT A BORING BOX</span><span>OPEN FOR A PLOT TWIST</span><span>KEEP ME. I HAVE RANGE.</span>
          </div>
          <div className="unboxing-lines">{unboxing.map(([place, line]) => <div key={place}><small>{place}</small><p>“{line}”</p></div>)}</div>
        </div>
        <div className="box-visual">
          <div className="box">
            <div className="round-stamp small"><img src={publicAsset('brand/logo/hgl-mark-ink.svg')} alt="" /><b>HAPPY GO LUCKY</b><small>GIFT HAPPY · GET LUCKY</small></div>
            <p>SECOND CAREER: KEEPER OF ODD LITTLE THINGS.</p>
          </div>
          <div className="note"><b>A small thing.<br />A very you thing.</b><p>Someone saw this and their brain went straight to you. We’re just here to make the introduction.</p><strong>Keep the note. Start a tiny museum.</strong></div>
        </div>
      </section>

      <footer>
        <div className="footer-mark"><img src={publicAsset('brand/logo/hgl-mark-green.svg')} alt="" /></div>
        <h2>Less “nice gift.”<br /><span>More “you get me.”</span></h2>
        <div className="machine-links" aria-label="Machine-readable brand book formats">
          <a href={publicAsset('brand-book.md')}>Markdown</a>
          <a href={publicAsset('brand-book.xml')}>XML</a>
          <a href={publicAsset('llms.txt')}>LLMs index</a>
          <a href={publicAsset('llms-full.txt')}>LLMs full</a>
          <a href={publicAsset('brand-book.dxt')}>DXT · custom text</a>
          <a href={publicAsset('brand-book-manifest.json')}>JSON manifest</a>
        </div>
        <div className="footer-bottom"><p>HAPPY GO LUCKY © 2026</p><p>Gift happy. Get lucky.</p><p>#UNBOXTHELUCK</p></div>
      </footer>
    </main>
  )
}

export default App
