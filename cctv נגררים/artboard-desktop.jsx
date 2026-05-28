// SiteCommand — Full desktop homepage (all sections)

const DesktopHome = () => (
  <div className="sc sc-grain" style={{minHeight:'100%'}}>
    <TopNav size="desktop" />

    {/* ============ HERO ============ */}
    <section style={{position:'relative', padding:'72px 56px 0'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'center'}}>
        <div>
          <div style={{display:'flex', alignItems:'center', gap:14, marginBottom:28}}>
            <Kicker tone="orange">Mobile Surveillance Trailers · Los Angeles</Kicker>
          </div>
          <h1 style={{fontSize:88, lineHeight:0.92, letterSpacing:'-0.04em', fontWeight:500}}>
            Command<br/>
            Every Jobsite.<br/>
            <span style={{color:'var(--cyber)'}}>From Anywhere.</span>
          </h1>
          <p style={{fontSize:18, lineHeight:1.55, color:'var(--fog)', marginTop:32, maxWidth:540}}>
            Rent or buy mobile surveillance trailers built to secure construction
            sites, monitor project progress, and give teams live visibility
            across Los Angeles.
          </p>
          <div style={{display:'flex', gap:14, marginTop:38}}>
            <ArrowBtn label="Rent a Trailer" primary lg />
            <ArrowBtn label="Buy a Trailer" ghost lg />
          </div>
          <Mono style={{fontSize:11, color:'var(--concrete)', letterSpacing:'0.22em', marginTop:18, display:'block'}}>
            OR <span style={{color:'var(--white)'}}>SEE HOW IT WORKS →</span>
          </Mono>
        </div>

        <div style={{position:'relative'}}>
          <div style={{border:'1px solid var(--line-strong)', boxShadow:'0 30px 80px rgba(0,0,0,0.6)'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--line)', background:'rgba(0,0,0,0.4)'}}>
              <Mono style={{fontSize:10, color:'var(--white)', letterSpacing:'0.22em'}}>MOBILE SURVEILLANCE TRAILER</Mono>
              <Mono style={{fontSize:10, color:'var(--live)', letterSpacing:'0.22em'}}>● LIVE</Mono>
            </div>
            <TrailerScene height={480} />
            {/* hardware caption strip — makes the physical product unmistakable */}
            <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', borderTop:'1px solid var(--line)', background:'rgba(0,0,0,0.5)'}}>
              {[
                {k:'A', l:'Camera mast'},
                {k:'B', l:'Solar + battery'},
                {k:'C', l:'Towable chassis'},
              ].map((c,i)=>(
                <div key={c.k} style={{padding:'14px 16px', borderLeft: i>0?'1px solid var(--line)':'none', display:'flex', alignItems:'center', gap:10}}>
                  <Mono style={{fontSize:11, color:'var(--cyber)', letterSpacing:'0.22em'}}>{c.k}</Mono>
                  <span style={{fontFamily:'var(--font-display)', fontSize:14, color:'var(--white)', letterSpacing:'-0.01em'}}>{c.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ============ VALUE STRIP ============ */}
    <section style={{padding:'56px 56px 0'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'28px 0', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
        <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.22em'}}>BUILT FOR LA JOBSITES</Mono>
        <div style={{display:'flex', gap:48, alignItems:'center'}}>
          {['CONSTRUCTION','INFRASTRUCTURE','PARKING LOTS','REAL ESTATE','MUNICIPAL','PUBLIC WORKS'].map(c=>(
            <Mono key={c} style={{fontSize:12, color:'var(--bone)', letterSpacing:'0.18em', opacity:0.75}}>{c}</Mono>
          ))}
        </div>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:0, paddingTop:32}}>
        {[
          {l:'24/7 site visibility', d:'Live feeds and recorded footage, day or night.'},
          {l:'Rent or purchase options', d:'Pick the model that fits the project.'},
          {l:'Fast field deployment', d:'Towed in, set up, brought online for your site.'},
          {l:'Remote monitoring ready', d:'See every camera on web and mobile.'},
        ].map((s,i)=>(
          <div key={s.l} style={{padding:'0 28px', borderLeft: i>0?'1px solid var(--line)':'none'}}>
            <span style={{display:'block', width:28, height:1, background:'var(--sand)', marginBottom:18}} />
            <div style={{fontFamily:'var(--font-display)', fontSize:22, color:'var(--white)', letterSpacing:'-0.02em', lineHeight:1.2}}>{s.l}</div>
            <p style={{fontSize:13.5, color:'var(--fog)', marginTop:10, lineHeight:1.5}}>{s.d}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ============ NO PERMANENT INFRASTRUCTURE ============ */}
    <section style={{padding:'80px 56px 0'}}>
      <div className="sc-card" style={{padding:'56px 64px', position:'relative', overflow:'hidden', background:'linear-gradient(180deg, var(--graphite-2) 0%, var(--asphalt-2) 100%)', borderColor:'var(--line-strong)'}}>
        <div style={{position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg, transparent, var(--sand), transparent)'}} />
        <div className="reg-corners"><span /><span /><span /><span /></div>
        <div style={{display:'grid', gridTemplateColumns:'1.1fr 1fr', gap:64, alignItems:'center'}}>
          <div>
            <Kicker tone="orange" style={{marginBottom:18}}>Why mobile trailers</Kicker>
            <h2 style={{fontSize:64, lineHeight:0.96, letterSpacing:'-0.035em'}}>
              Surveillance without permanent infrastructure.
            </h2>
            <p style={{fontSize:17, color:'var(--fog)', marginTop:24, lineHeight:1.55, maxWidth:540}}>
              Job sites move. Trailers move with them. Bring cameras, power, and connectivity to the site in a single self-contained unit you can position, relocate, and remove — without trenching, mounting, or wiring anything in.
            </p>
            <div style={{display:'flex', gap:10, marginTop:32, flexWrap:'wrap'}}>
              {['No poles or buildout','Faster than fixed cameras','Ideal for changing sites'].map(t=>(
                <span className="sc-tag" key={t}>{t.toUpperCase()}</span>
              ))}
            </div>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:14}}>
            {[
              {n:'01', t:'No poles or permanent buildout', d:'Skip the fixed infrastructure most sites don’t justify.'},
              {n:'02', t:'Faster setup than fixed cameras', d:'A trailer arrives, levels, and goes live.'},
              {n:'03', t:'Easy relocation between jobsites', d:'Tow to the next phase or project when the site changes.'},
              {n:'04', t:'Built for sites that move and grow', d:'Construction, lots, storage yards, infrastructure projects.'},
            ].map(s=>(
              <div key={s.n} style={{display:'flex', gap:18, padding:'16px 18px', border:'1px solid var(--line)', background:'rgba(255,255,255,0.015)'}}>
                <Mono style={{fontSize:11, color:'var(--sand)', letterSpacing:'0.22em'}}>{s.n}</Mono>
                <div>
                  <div style={{fontFamily:'var(--font-display)', fontSize:17, color:'var(--white)', letterSpacing:'-0.02em'}}>{s.t}</div>
                  <p style={{fontSize:13, color:'var(--fog)', marginTop:4, lineHeight:1.5}}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ============ PROBLEM ============ */}
    <section style={{padding:'120px 56px'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:64}}>
        <div>
          <Kicker style={{marginBottom:16}}>01 / The Problem</Kicker>
          <h2 style={{fontSize:56, lineHeight:0.98, letterSpacing:'-0.03em'}}>
            Unwatched sites create expensive problems.
          </h2>
          <p style={{fontSize:16, color:'var(--fog)', marginTop:22, lineHeight:1.55, maxWidth:480}}>
            Active sites are exposed during the hours nobody is watching.
            Teams lose visibility, equipment, and time to issues they could have caught on a feed.
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, alignSelf:'center'}}>
          {[
            {t:'Equipment theft', d:'Copper, tools, and materials disappear from open sites.'},
            {t:'No live visibility', d:'Most sites have zero coverage between shifts and on weekends.'},
            {t:'Delayed progress updates', d:'Without a live feed, supervisors fly blind between visits.'},
            {t:'Temporary sites, no fixed cams', d:'Active sites rarely justify permanent camera infrastructure.'},
          ].map(p=>(
            <div key={p.t} className="sc-card" style={{padding:'24px 22px'}}>
              <span style={{display:'block', width:24, height:1, background:'var(--sand)', marginBottom:18}} />
              <div style={{fontFamily:'var(--font-display)', fontSize:22, color:'var(--white)', letterSpacing:'-0.02em', lineHeight:1.15}}>{p.t}</div>
              <p style={{fontSize:13.5, color:'var(--fog)', marginTop:12, lineHeight:1.55}}>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ============ BENTO ============ */}
    <section style={{padding:'0 56px 120px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:40, paddingBottom:20, borderBottom:'1px solid var(--line)'}}>
        <div>
          <Kicker style={{marginBottom:14}}>02 / The Product</Kicker>
          <h2 style={{fontSize:56, lineHeight:0.98, letterSpacing:'-0.03em', maxWidth:840}}>
            A mobile security tower built for real field conditions.
          </h2>
          <p style={{fontSize:17, color:'var(--fog)', marginTop:18, lineHeight:1.55, maxWidth:680}}>
            Deploy a connected camera trailer without installing permanent infrastructure.
          </p>
        </div>
        <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.22em', textAlign:'right'}}>
          THE PRODUCT<br/>
          <span style={{color:'var(--sand)'}}>EIGHT CAPABILITIES</span>
        </Mono>
      </div>
      <BentoGrid standalone={false} />
    </section>

    {/* ============ USE CASES ============ */}
    <section style={{padding:'0 56px 120px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:40, paddingBottom:20, borderBottom:'1px solid var(--line)'}}>
        <div>
          <Kicker style={{marginBottom:14}}>03 / Use Cases</Kicker>
          <h2 style={{fontSize:56, lineHeight:0.98, letterSpacing:'-0.03em', maxWidth:840}}>
            Built for sites that move, grow, and change.
          </h2>
        </div>
        <ArrowBtn label="View All Use Cases" ghost />
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14}}>
        {[
          {n:'01', t:'Construction Sites', d:'Active build zones, materials, tools, and equipment.', tag:'COMMON'},
          {n:'02', t:'Infrastructure Projects', d:'Long-running corridors, bridge and tunnel work.', tag:'PROJECT'},
          {n:'03', t:'Parking Lots & Outdoor Assets', d:'Operator perimeters, retail, hospitality.', tag:'ONGOING'},
          {n:'04', t:'Temporary Events & Lots', d:'Equipment staging, container yards, event setups.', tag:'FLEXIBLE'},
          {n:'05', t:'Real Estate Development', d:'Pre-occupancy buildings and unfinished structures.', tag:'PHASED'},
          {n:'06', t:'Municipal & Government Sites', d:'Parks, depots, public works yards, county facilities.', tag:'PUBLIC'},
        ].map((c,i)=>(
          <UseCaseCard key={c.n} {...c} idx={i} />
        ))}
      </div>
    </section>

    {/* ============ RENT VS BUY ============ */}
    <section style={{padding:'0 56px 120px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:40, paddingBottom:20, borderBottom:'1px solid var(--line)'}}>
        <div>
          <Kicker style={{marginBottom:14}}>04 / Rent or Buy</Kicker>
          <h2 style={{fontSize:56, lineHeight:0.98, letterSpacing:'-0.03em', maxWidth:840}}>
            Rent for the project. Buy for the fleet.
          </h2>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, position:'relative'}}>
        <PlanCard
          label="Rent a Trailer"
          headline="For short-term jobs and project-based monitoring."
          highlight={false}
          subtitle="Flexible terms · no capital outlay"
          features={[
            'Ideal for emergency coverage and temporary lots',
            'Trailer delivered, set up, and connected for you',
            'Switched on within your project timeline',
            'Pause, relocate, or scale as the site evolves',
            'Remote access from the SiteCommand platform',
          ]}
          cta="Get Rental Pricing"
        />
        <PlanCard
          label="Buy a Trailer"
          headline="For contractors and fleets managing long-term sites."
          highlight
          subtitle="Own the hardware · keep the platform"
          features={[
            'Ideal for developers and security operators',
            'Full ownership of the surveillance trailer',
            'Custom branding and configuration on request',
            'Ongoing platform access for live monitoring',
            'White-glove fleet onboarding and training',
          ]}
          cta="Request Purchase Options"
        />
      </div>
    </section>

    {/* ============ HOW IT WORKS — TIMELINE ============ */}
    <section style={{padding:'0 56px 120px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:40, paddingBottom:20, borderBottom:'1px solid var(--line)'}}>
        <div>
          <Kicker style={{marginBottom:14}}>05 / How It Works</Kicker>
          <h2 style={{fontSize:56, lineHeight:0.98, letterSpacing:'-0.03em', maxWidth:840}}>
            From request to field deployment.
          </h2>
        </div>
        <Mono style={{fontSize:10, color:'var(--sand)', letterSpacing:'0.22em', textAlign:'right'}}>5 STEPS · ONE TEAM</Mono>
      </div>

      <div style={{position:'relative', padding:'12px 0 0'}}>
        {/* horizontal rail */}
        <div style={{position:'absolute', left:0, right:0, top:46, height:1, background:'var(--line)'}} />
        <div style={{position:'absolute', left:0, top:46, height:1, width:'10%', background:'var(--cyber)'}} />

        <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:14, position:'relative'}}>
          {[
            {step:'01', title:'Tell us about the site', body:'Site location, timeline, what you need to monitor.'},
            {step:'02', title:'Choose rent or purchase', body:'We help you pick the right model for the project.'},
            {step:'03', title:'Deploy the trailer', body:'Towed in, leveled, and the mast raised for full coverage.'},
            {step:'04', title:'Connect & monitor', body:'Cameras online. Alerts and live feeds routed to your team.'},
            {step:'05', title:'Move, extend, or scale', body:'Relocate to the next phase, extend the term, or add trailers.'},
          ].map((s,i)=>(
            <div key={s.step} style={{paddingTop:0}}>
              <Mono style={{fontSize:11, color:'var(--sand)', letterSpacing:'0.22em'}}>STEP {s.step}</Mono>
              <div style={{position:'relative', marginTop:24, marginBottom:24}}>
                <div style={{width:16, height:16, borderRadius:'50%', background: i===0?'var(--cyber)':'var(--graphite)', border:'1px solid '+(i===0?'var(--cyber)':'var(--steel)'), boxShadow: i===0?'0 0 0 4px rgba(255,106,26,0.18)':'none'}} />
              </div>
              <h4 style={{fontSize:22, marginTop:8, letterSpacing:'-0.02em', lineHeight:1.15}}>{s.title}</h4>
              <p style={{fontSize:13.5, color:'var(--fog)', marginTop:10, lineHeight:1.55}}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ============ QUOTE FORM ============ */}
    <section style={{padding:'0 56px 120px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:32, paddingBottom:20, borderBottom:'1px solid var(--line)'}}>
        <div>
          <Kicker style={{marginBottom:14}}>06 / Project Intake</Kicker>
          <h2 style={{fontSize:56, lineHeight:0.98, letterSpacing:'-0.03em', maxWidth:880}}>
            Secure your site. Track your project. Get a quote.
          </h2>
          <p style={{fontSize:17, color:'var(--fog)', marginTop:18, lineHeight:1.55, maxWidth:720}}>
            Tell us what you need to monitor, where the site is located, and whether you are looking to rent or purchase.
          </p>
        </div>
      </div>

      {/* three trust/value cards above the form */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14, marginBottom:24}}>
        {[
          {n:'01', t:'Fast quote', d:'Tell us about the site and we’ll get back with options.'},
          {n:'02', t:'Rent or buy options', d:'We help you pick the right path for the project.'},
          {n:'03', t:'Site-specific recommendation', d:'Coverage and positioning matched to your site.'},
        ].map(c=>(
          <div key={c.n} className="sc-card" style={{padding:'22px 24px'}}>
            <Mono style={{fontSize:10, color:'var(--sand)', letterSpacing:'0.22em'}}>{c.n}</Mono>
            <div style={{fontFamily:'var(--font-display)', fontSize:20, color:'var(--white)', marginTop:10, letterSpacing:'-0.02em'}}>{c.t}</div>
            <p style={{fontSize:13, color:'var(--fog)', marginTop:8, lineHeight:1.55}}>{c.d}</p>
          </div>
        ))}
      </div>

      <LeadForm standalone={false} />
    </section>

    {/* ============ FOOTER ============ */}
    <Footer />
  </div>
);

const UseCaseCard = ({ n, t, d, tag, idx }) => (
  <div className="sc-card" style={{padding:0, overflow:'hidden', position:'relative', minHeight:280, display:'flex', flexDirection:'column'}}>
    <div className="sc-img-placeholder" style={{height:140, borderBottom:'1px solid var(--line)', borderTop:'none', borderLeft:'none', borderRight:'none'}}>
      [ {t.toUpperCase()} · IMG ]
    </div>
    <div style={{padding:'22px 24px', display:'flex', flexDirection:'column', flex:1}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14}}>
        <Mono style={{fontSize:10, color:'var(--cyber)', letterSpacing:'0.22em'}}>{n}</Mono>
        <span className="sc-tag" style={{padding:'3px 8px', fontSize:9}}>{tag}</span>
      </div>
      <h3 style={{fontSize:22, letterSpacing:'-0.02em'}}>{t}</h3>
      <p style={{fontSize:13.5, color:'var(--fog)', marginTop:10, lineHeight:1.55, flex:1}}>{d}</p>
      <div style={{marginTop:18, display:'flex', alignItems:'center', gap:8, color:'var(--white)', fontFamily:'var(--font-display)', fontSize:13}}>
        <span>View Use Case</span><span className="arr" />
      </div>
    </div>
  </div>
);

const PlanCard = ({ label, headline, subtitle, features, cta, highlight }) => (
  <div className="sc-card" style={{
    padding:'40px',
    position:'relative',
    border: highlight?'1px solid var(--cyber)':'1px solid var(--line)',
    background: highlight?'linear-gradient(180deg, #1a1410 0%, #0c0e11 100%)':'linear-gradient(180deg, #14171b 0%, #0c0e11 100%)',
  }}>
    {highlight && <div style={{position:'absolute', top:0, left:0, right:0, height:2, background:'var(--cyber)'}} />}
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24}}>
      <div>
        <Mono style={{fontSize:11, color: highlight?'var(--cyber)':'var(--concrete)', letterSpacing:'0.22em'}}>{label.toUpperCase()}</Mono>
        <div style={{fontFamily:'var(--font-display)', fontSize:34, color:'var(--white)', letterSpacing:'-0.028em', marginTop:16, lineHeight:1.05, maxWidth:380}}>
          {headline}
        </div>
        <p style={{fontSize:14, color:'var(--fog)', marginTop:16}}>{subtitle}</p>
      </div>
      {highlight && <span className="sc-tag" style={{color:'var(--cyber)', borderColor:'rgba(255,106,26,0.4)'}}>OWN IT</span>}
    </div>
    <div style={{height:1, background:'var(--line)', margin:'8px 0 24px'}} />
    <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:12}}>
      {features.map(f=>(
        <li key={f} style={{display:'flex', gap:12, alignItems:'flex-start', fontSize:14, color:'var(--bone)'}}>
          <span style={{width:14, height:14, marginTop:3, borderLeft:'1.5px solid var(--cyber)', borderBottom:'1.5px solid var(--cyber)', transform:'rotate(-45deg) translate(2px,-2px)', flexShrink:0}} />
          <span>{f}</span>
        </li>
      ))}
    </ul>
    <div style={{marginTop:36}}>
      <ArrowBtn label={cta} primary={highlight} ghost={!highlight} lg style={{width:'100%', justifyContent:'space-between'}} />
    </div>
    <Mono style={{fontSize:10, color:'var(--steel)', letterSpacing:'0.2em', marginTop:14, display:'block', textAlign:'center'}}>
      PRICING TAILORED TO PROJECT
    </Mono>
  </div>
);

const Footer = () => (
  <footer style={{borderTop:'1px solid var(--line)', padding:'48px 56px 32px', background:'#070809'}}>
    <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr 1fr 1fr', gap:32, paddingBottom:36, borderBottom:'1px solid var(--line)'}}>
      <div>
        <Logo />
        <p style={{fontSize:13, color:'var(--fog)', marginTop:20, lineHeight:1.55, maxWidth:300}}>
          Mobile surveillance trailers for smarter jobsites across Los Angeles.
        </p>
        <div style={{display:'flex', gap:8, marginTop:20}}>
          <span className="sc-tag" style={{fontSize:9, padding:'4px 8px'}}><LiveDot sm /> NOW SERVING LA</span>
        </div>
      </div>
      {[
        {h:'Product', l:['The Trailer','Live Monitoring','Remote Viewing','Coverage']},
        {h:'Use Cases', l:['Construction','Infrastructure','Parking','Municipal']},
        {h:'Company', l:['About','Contact']},
        {h:'Resources', l:['Process','Quote','Support']},
      ].map(col=>(
        <div key={col.h}>
          <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.22em', display:'block', marginBottom:18}}>{col.h.toUpperCase()}</Mono>
          <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:10}}>
            {col.l.map(l=>(<li key={l} style={{fontSize:13.5, color:'var(--bone)'}}>{l}</li>))}
          </ul>
        </div>
      ))}
    </div>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:24}}>
      <Mono style={{fontSize:10, color:'var(--steel)', letterSpacing:'0.22em'}}>© 2026 SITECOMMAND · LOS ANGELES, CA</Mono>
      <div style={{display:'flex', gap:24}}>
        <Mono style={{fontSize:10, color:'var(--steel)', letterSpacing:'0.22em'}}>PRIVACY</Mono>
        <Mono style={{fontSize:10, color:'var(--steel)', letterSpacing:'0.22em'}}>TERMS</Mono>
        <Mono style={{fontSize:10, color:'var(--steel)', letterSpacing:'0.22em'}}>SECURITY</Mono>
      </div>
    </div>
  </footer>
);

window.DesktopHome = DesktopHome;
window.UseCaseCard = UseCaseCard;
window.PlanCard = PlanCard;
window.Footer = Footer;
