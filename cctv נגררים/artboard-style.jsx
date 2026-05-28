// SiteCommand — Style board (colors, typography, components, icons, spacing)

const StyleBoard = () => {
  const swatches = [
    { name: 'Asphalt Black', hex: '#0B0D0F', sub: 'Surface · base', dark: true },
    { name: 'Deep Graphite', hex: '#12161B', sub: 'Surface · raised', dark: true },
    { name: 'Metal Panel', hex: '#242A32', sub: 'Surface · panel', dark: true },
    { name: 'Muted Text', hex: '#6F7680', sub: 'Text · muted', dark: true },
    { name: 'Secondary Text', hex: '#A8ADB4', sub: 'Text · secondary', dark: true },
    { name: 'Primary Text', hex: '#F3F4F1', sub: 'Text · primary', dark: false },
    { name: 'Action Orange', hex: '#FF6A1A', sub: 'CTA / active state', dark: false },
    { name: 'Burnt Orange', hex: '#E85A12', sub: 'CTA hover', dark: false },
    { name: 'Concrete Sand', hex: '#B8AA95', sub: 'Warm accent · kickers', dark: false },
    { name: 'Soft Amber', hex: '#DFA35A', sub: 'Subtle accent', dark: false },
    { name: 'Live Green', hex: '#36D399', sub: 'Indicator · online', dark: false },
    { name: 'Asphalt Grain', hex: '#181D23', sub: 'Surface · mid', dark: true },
  ];

  return (
    <div className="sc sc-grain" style={{ padding: '64px 72px', minHeight:'100%' }}>
      {/* HEADER */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:56, paddingBottom:24, borderBottom:'1px solid var(--line)'}}>
        <div>
          <Kicker tone="orange" style={{marginBottom:14}}>v.01 · Visual System</Kicker>
          <h1 style={{fontSize:64, lineHeight:0.95, letterSpacing:'-0.03em'}}>SiteCommand<span style={{color:'var(--cyber)'}}>.</span></h1>
          <p style={{color:'var(--fog)', marginTop:18, fontSize:16, maxWidth:560}}>
            Visual reference for the SiteCommand homepage. Color, typography, components, and layout patterns used across the site.
          </p>
        </div>
        <div style={{textAlign:'right', fontFamily:'var(--font-mono)', fontSize:11, color:'var(--concrete)', letterSpacing:'0.18em', lineHeight:1.8}}>
          <div>LOS ANGELES · CA</div>
          <div>BRAND SYSTEM / 2026</div>
          <div style={{color:'var(--cyber)'}}>STATUS · APPROVED</div>
        </div>
      </div>

      {/* COLOR PALETTE */}
      <section style={{marginBottom:72}}>
        <SectionLabel num="01" title="Palette" sub="Surfaces · accents · indicators" />
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:16}}>
          {swatches.map(s => (
            <div key={s.name} className="sc-card" style={{padding:0, overflow:'hidden'}}>
              <div style={{background:s.hex, height:140, position:'relative', borderBottom:'1px solid var(--line)'}}>
                <div style={{position:'absolute', top:14, left:16, fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:s.dark?'rgba(255,255,255,0.45)':'rgba(0,0,0,0.5)'}}>{s.hex}</div>
                {s.name==='Action Orange' && <div style={{position:'absolute', right:14, top:14, fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'rgba(0,0,0,0.6)'}}>CTA</div>}
                {s.name==='Live Green' && <div style={{position:'absolute', right:14, top:14, fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'rgba(0,0,0,0.6)'}}>LIVE</div>}
                {s.name==='Concrete Sand' && <div style={{position:'absolute', right:14, top:14, fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'rgba(0,0,0,0.6)'}}>WARM</div>}
              </div>
              <div style={{padding:'14px 16px'}}>
                <div style={{fontFamily:'var(--font-display)', fontSize:15, color:'var(--white)'}}>{s.name}</div>
                <div style={{fontFamily:'var(--font-mono)', fontSize:10, color:'var(--concrete)', letterSpacing:'0.15em', marginTop:4}}>{s.sub.toUpperCase()}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TYPOGRAPHY */}
      <section style={{marginBottom:72}}>
        <SectionLabel num="02" title="Typography" sub="Space Grotesk · Manrope · JetBrains Mono" />
        <div className="sc-card" style={{padding:'40px 44px'}}>
          <div style={{display:'grid', gridTemplateColumns:'140px 1fr', gap:24, paddingBottom:32, borderBottom:'1px solid var(--line)'}}>
            <div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--concrete)'}}>DISPLAY</div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--steel)', marginTop:4}}>SPACE GROTESK · 500</div>
            </div>
            <div>
              <h1 style={{fontSize:72, lineHeight:0.95, letterSpacing:'-0.035em', fontWeight:500}}>Command Every<br/>Jobsite.</h1>
            </div>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'140px 1fr', gap:24, padding:'32px 0', borderBottom:'1px solid var(--line)'}}>
            <div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--concrete)'}}>HEADING</div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--steel)', marginTop:4}}>SPACE GROTESK · 500 · 36PX</div>
            </div>
            <div>
              <h2 style={{fontSize:36}}>Built for the perimeter of every LA jobsite.</h2>
            </div>
          </div>

          <div style={{padding:'32px 0', display:'grid', gridTemplateColumns:'140px 1fr', gap:24, borderBottom:'1px solid var(--line)'}}>
            <div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--concrete)'}}>BODY</div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--steel)', marginTop:4}}>MANROPE · 400 · 17PX</div>
            </div>
            <div style={{fontSize:17, lineHeight:1.55, color:'var(--bone)', maxWidth:640}}>
              SiteCommand trailers are towed to the site, set up by our team, and brought online for your project.
              Rent or buy mobile surveillance with live visibility, smart motion alerts, and easy relocation as the job moves.
            </div>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'140px 1fr', gap:24, padding:'32px 0 0'}}>
            <div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--concrete)'}}>TECHNICAL</div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--steel)', marginTop:4}}>JETBRAINS MONO · 11PX</div>
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:10}}>
              <Mono style={{fontSize:11, letterSpacing:'0.22em', color:'var(--cyber)'}}>MOBILE SURVEILLANCE TRAILER</Mono>
              <Mono style={{fontSize:11, letterSpacing:'0.22em', color:'var(--fog)'}}>LOS ANGELES · ACTIVE SITE</Mono>
              <Mono style={{fontSize:11, letterSpacing:'0.22em', color:'var(--live)'}}>● LIVE · ALL CAMERAS ONLINE</Mono>
            </div>
          </div>
        </div>
      </section>

      {/* BUTTONS + INDICATORS */}
      <section style={{marginBottom:72}}>
        <SectionLabel num="03" title="Components" sub="Buttons, tags, indicators, form inputs" />
        <div style={{display:'grid', gridTemplateColumns:'1.1fr 1fr', gap:16}}>
          <div className="sc-card" style={{padding:'32px'}}>
            <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--concrete)', marginBottom:20}}>BUTTONS</div>
            <div style={{display:'flex', flexWrap:'wrap', gap:12}}>
              <ArrowBtn label="Rent a Trailer" primary lg />
              <ArrowBtn label="Buy a Trailer" ghost lg />
              <ArrowBtn label="Request Quote" primary sm />
            </div>
            <div style={{height:24}} />
            <div style={{display:'flex', flexWrap:'wrap', gap:12}}>
              <ArrowBtn label="Request Quote" primary />
              <ArrowBtn label="See How It Works" ghost />
            </div>
          </div>
          <div className="sc-card" style={{padding:'32px'}}>
            <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--concrete)', marginBottom:20}}>INDICATORS</div>
            <div style={{display:'flex', flexWrap:'wrap', gap:10}}>
              <span className="sc-tag"><LiveDot sm /> LIVE · CAMERAS ONLINE</span>
              <span className="sc-tag"><LiveDot sm orange /> MOTION DETECTED</span>
              <span className="sc-tag">REMOTE READY</span>
              <span className="sc-tag">SELF-POWERED</span>
              <span className="sc-tag" style={{color:'var(--cyber)', borderColor:'rgba(255,106,26,0.4)'}}>RENT OR BUY</span>
            </div>
          </div>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginTop:16}}>
          <div className="sc-card" style={{padding:'32px'}}>
            <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--concrete)', marginBottom:20}}>INPUT</div>
            <label className="sc-label">Project Name</label>
            <input className="sc-input" defaultValue="Vernon · Phase 2 · Construction" />
            <div style={{height:16}} />
            <label className="sc-label">Deployment Zip</label>
            <input className="sc-input" placeholder="90058 · Los Angeles" />
          </div>
          <div className="sc-card sc-card-corner" style={{padding:'28px 32px'}}>
            <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', color:'var(--cyber)', marginBottom:16}}>CARD · CORNERED</div>
            <div style={{fontFamily:'var(--font-display)', fontSize:22, color:'var(--white)', marginBottom:8}}>Surveillance without permanent infrastructure</div>
            <div style={{fontSize:14, color:'var(--fog)'}}>Self-contained trailer. Cameras, power, and connectivity in one mobile unit.</div>
          </div>
        </div>
      </section>

      {/* ICONS */}
      <section style={{marginBottom:72}}>
        <SectionLabel num="04" title="Iconography" sub="Single-weight line, 1.4px stroke, geometric primitives only" />
        <div className="sc-card" style={{padding:'32px', display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:24}}>
          {[
            ['Camera', <IconCamera size={28} />],
            ['Power', <IconBolt size={28} />],
            ['Signal', <IconSignal size={28} />],
            ['Shield', <IconShield size={28} />],
            ['Radar', <IconRadar size={28} />],
            ['Trailer', <IconTrailer size={28} />],
            ['AI Vision', <IconAI size={28} />],
            ['Solar', <IconSun size={28} />],
            ['Locked', <IconLock size={28} />],
            ['Crosshair', <IconCrosshair size={28} />],
          ].map(([name, icon]) => (
            <div key={name} style={{display:'flex', flexDirection:'column', alignItems:'flex-start', gap:10, padding:'18px 0'}}>
              <div style={{color:'var(--cyber)'}}>{icon}</div>
              <div style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.18em', color:'var(--concrete)', textTransform:'uppercase'}}>{name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* LOGO */}
      <section style={{marginBottom:72}}>
        <SectionLabel num="05" title="Wordmark" sub="Bold display lockup with locator subline" />
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
          <div className="sc-card" style={{padding:'56px 40px', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <Logo scale={2.2} />
          </div>
          <div className="sc-card" style={{padding:'56px 40px', background:'var(--bone)', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <div style={{display:'inline-flex', alignItems:'center', gap:14}}>
              <div style={{width:36, height:36, position:'relative', background:'var(--asphalt)'}}>
                <div style={{position:'absolute', inset:'5px', background:'var(--bone)'}} />
                <div style={{position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', width:8, height:8, background:'var(--cyber)'}} />
              </div>
              <div style={{display:'flex', flexDirection:'column'}}>
                <span style={{fontFamily:'var(--font-display)', fontWeight:600, fontSize:24, letterSpacing:'-0.015em', color:'#07080a'}}>SITECOMMAND</span>
                <span style={{fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.32em', color:'#6b7280', marginTop:3}}>LOS ANGELES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPACING */}
      <section>
        <SectionLabel num="06" title="Spacing & Grid" sub="4-pt scale · 12-column desktop · 4-column mobile" />
        <div className="sc-card" style={{padding:'36px', display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:16, alignItems:'flex-end'}}>
          {[4,8,12,16,24,32,48].map(s => (
            <div key={s} style={{display:'flex', flexDirection:'column', alignItems:'center', gap:10}}>
              <div style={{width:s, height:s, background:'var(--cyber)'}} />
              <div style={{fontFamily:'var(--font-mono)', fontSize:11, color:'var(--concrete)', letterSpacing:'0.1em'}}>{s}px</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const SectionLabel = ({ num, title, sub }) => (
  <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:22, paddingBottom:14, borderBottom:'1px solid var(--line)'}}>
    <div style={{display:'flex', alignItems:'baseline', gap:18}}>
      <Mono style={{fontSize:11, color:'var(--cyber)', letterSpacing:'0.22em'}}>{num}</Mono>
      <h3 style={{fontSize:26}}>{title}</h3>
    </div>
    <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.2em', textTransform:'uppercase'}}>{sub}</Mono>
  </div>
);

window.StyleBoard = StyleBoard;
