// SiteCommand — Mobile homepage

const MobileHome = () => (
  <div className="sc sc-grain" style={{minHeight:'100%', width:'100%'}}>
    {/* status bar */}
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 24px 0', fontFamily:'var(--font-mono)', fontSize:11, color:'var(--white)', letterSpacing:'0.1em'}}>
      <span>9:41</span>
      <div style={{display:'flex', gap:6, alignItems:'center', color:'var(--bone)'}}>
        <span>•••</span><span>▮▮▮</span>
      </div>
    </div>

    <TopNav size="mobile" />

    {/* HERO */}
    <section style={{padding:'28px 24px 24px'}}>
      <Kicker tone="orange" style={{marginBottom:14}}>Mobile Surveillance Trailers · LA</Kicker>
      <h1 style={{fontSize:44, lineHeight:0.95, letterSpacing:'-0.035em', fontWeight:500}}>
        Command<br/>Every Jobsite.<br/>
        <span style={{color:'var(--cyber)'}}>From Anywhere.</span>
      </h1>
      <p style={{fontSize:15, color:'var(--fog)', marginTop:18, lineHeight:1.5}}>
        Rent or buy mobile surveillance trailers built to secure construction sites, monitor project progress, and give teams live visibility across Los Angeles.
      </p>

      <div style={{display:'flex', flexDirection:'column', gap:10, marginTop:24}}>
        <ArrowBtn label="Rent a Trailer" primary lg style={{width:'100%', justifyContent:'space-between'}} />
        <ArrowBtn label="Buy a Trailer" ghost lg style={{width:'100%', justifyContent:'space-between'}} />
      </div>

      {/* trailer preview */}
      <div style={{marginTop:28, border:'1px solid var(--line-strong)'}}>
        <div style={{display:'flex', justifyContent:'space-between', padding:'8px 12px', borderBottom:'1px solid var(--line)', background:'rgba(0,0,0,0.5)'}}>
          <Mono style={{fontSize:9, color:'var(--white)', letterSpacing:'0.22em'}}>MOBILE SURVEILLANCE TRAILER</Mono>
          <Mono style={{fontSize:9, color:'var(--live)', letterSpacing:'0.22em'}}>● LIVE</Mono>
        </div>
        <TrailerScene height={280} />
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', borderTop:'1px solid var(--line)', background:'rgba(0,0,0,0.5)'}}>
          {[
            {k:'A', l:'Mast'},
            {k:'B', l:'Solar + battery'},
            {k:'C', l:'Towable'},
          ].map((c,i)=>(
            <div key={c.k} style={{padding:'10px 10px', borderLeft: i>0?'1px solid var(--line)':'none', display:'flex', alignItems:'center', gap:6}}>
              <Mono style={{fontSize:9, color:'var(--cyber)', letterSpacing:'0.22em'}}>{c.k}</Mono>
              <span style={{fontFamily:'var(--font-display)', fontSize:11, color:'var(--white)', letterSpacing:'-0.01em'}}>{c.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* VALUE STRIP */}
    <section style={{padding:'24px 0', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:0, padding:'0 24px', rowGap:18}}>
        {[
          {l:'24/7 site visibility'},
          {l:'Rent or purchase'},
          {l:'Fast field deployment'},
          {l:'Remote monitoring ready'},
        ].map((s,i)=>(
          <div key={s.l} style={{textAlign:'left', borderLeft: (i%2===1)?'1px solid var(--line)':'none', paddingLeft: (i%2===1)?16:0}}>
            <span style={{display:'block', width:18, height:1, background:'var(--sand)', marginBottom:10}} />
            <div style={{fontFamily:'var(--font-display)', fontSize:14, color:'var(--white)', letterSpacing:'-0.01em', lineHeight:1.25}}>{s.l}</div>
          </div>
        ))}
      </div>
    </section>

    {/* COVERAGE */}
    <section style={{padding:'20px 24px', borderBottom:'1px solid var(--line)'}}>
      <Mono style={{fontSize:9, color:'var(--concrete)', letterSpacing:'0.22em', display:'block', marginBottom:12}}>BUILT FOR LA JOBSITES</Mono>
      <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
        {['CONSTRUCTION','INFRASTRUCTURE','PARKING','REAL ESTATE','MUNICIPAL','PUBLIC WORKS'].map(c=>(
          <Mono key={c} style={{fontSize:10, color:'var(--bone)', opacity:0.75, letterSpacing:'0.18em', padding:'4px 8px', border:'1px solid var(--line-strong)'}}>{c}</Mono>
        ))}
      </div>
    </section>

    {/* NO PERMANENT INFRASTRUCTURE */}
    <section style={{padding:'40px 24px', borderBottom:'1px solid var(--line)'}}>
      <Kicker tone="orange" style={{marginBottom:14}}>Why mobile trailers</Kicker>
      <h2 style={{fontSize:30, lineHeight:1.0, letterSpacing:'-0.025em'}}>
        Surveillance without permanent infrastructure.
      </h2>
      <p style={{fontSize:14, color:'var(--fog)', marginTop:16, lineHeight:1.55}}>
        Job sites move. Trailers move with them. Cameras, power, and connectivity in a single self-contained unit you can position, relocate, and remove.
      </p>
      <div style={{display:'flex', flexWrap:'wrap', gap:6, marginTop:18}}>
        {['No poles or buildout','Faster setup','Easy relocation'].map(t=>(
          <span className="sc-tag" key={t}>{t.toUpperCase()}</span>
        ))}
      </div>
    </section>

    {/* PROBLEM */}
    <section style={{padding:'56px 24px 32px'}}>
      <Kicker style={{marginBottom:14}}>01 / Problem</Kicker>
      <h2 style={{fontSize:30, lineHeight:1.0, letterSpacing:'-0.025em'}}>
        Unwatched sites create expensive problems.
      </h2>
      <div style={{display:'flex', flexDirection:'column', gap:10, marginTop:20}}>
        {[
          {t:'Equipment theft', d:'Copper, tools, and materials disappear.'},
          {t:'No live visibility', d:'Most sites have zero coverage between shifts.'},
          {t:'Delayed progress updates', d:'Supervisors fly blind between site visits.'},
          {t:'Temporary sites, no fixed cams', d:'Active sites rarely justify permanent infrastructure.'},
        ].map(p=>(
          <div key={p.t} className="sc-card" style={{padding:'16px 16px'}}>
            <span style={{display:'block', width:18, height:1, background:'var(--sand)', marginBottom:10}} />
            <div style={{fontFamily:'var(--font-display)', fontSize:16, color:'var(--white)', letterSpacing:'-0.02em'}}>{p.t}</div>
            <p style={{fontSize:12.5, color:'var(--fog)', marginTop:6, lineHeight:1.5}}>{p.d}</p>
          </div>
        ))}
      </div>
    </section>

    {/* FEATURES (mobile bento) */}
    <section style={{padding:'24px 24px 24px'}}>
      <Kicker style={{marginBottom:14}}>02 / The Product</Kicker>
      <h2 style={{fontSize:30, lineHeight:1.0, letterSpacing:'-0.025em'}}>
        A mobile security tower built for real field conditions.
      </h2>
      <p style={{fontSize:14, color:'var(--fog)', marginTop:14, lineHeight:1.55}}>
        Deploy a connected camera trailer without permanent infrastructure.
      </p>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginTop:24}}>
        <BentoCell colSpan={2}>
          <div style={{padding:'20px', position:'relative'}}>
            <Mono style={{fontSize:9, color:'var(--cyber)', letterSpacing:'0.22em'}}>01 / LIVE</Mono>
            <div style={{color:'var(--cyber)', marginTop:14}}><IconCamera size={28} /></div>
            <h4 style={{fontSize:20, marginTop:10, letterSpacing:'-0.02em'}}>Live camera monitoring</h4>
            <p style={{fontSize:12, color:'var(--fog)', marginTop:8, lineHeight:1.55}}>Multi-camera mast that watches the whole perimeter.</p>
          </div>
        </BentoCell>
        <BentoCell colSpan={1}>
          <FeatureMini num="02" icon={<IconSignal size={20} />} title="Remote viewing" sub="Live feeds on web and mobile." />
        </BentoCell>
        <BentoCell colSpan={1}>
          <FeatureMini num="03" icon={<IconAI size={20} />} title="Motion alerts" sub="Zone-based notifications." />
        </BentoCell>
        <BentoCell colSpan={1} accent>
          <div style={{padding:'18px'}}>
            <Mono style={{fontSize:9, color:'var(--cyber)', letterSpacing:'0.22em'}}>04 / NIGHT</Mono>
            <div style={{color:'var(--cyber)', marginTop:12}}><IconRadar size={22} /></div>
            <h4 style={{fontSize:15, marginTop:10, letterSpacing:'-0.02em'}}>Night visibility</h4>
          </div>
        </BentoCell>
        <BentoCell colSpan={1}>
          <FeatureMini num="05" icon={<IconSun size={20} />} title="Solar / battery" sub="Self-powered setup." />
        </BentoCell>
        <BentoCell colSpan={1}>
          <FeatureMini num="06" icon={<IconShield size={20} />} title="Recording" sub="Documentation for the project." />
        </BentoCell>
        <BentoCell colSpan={1}>
          <FeatureMini num="07" icon={<IconTrailer size={20} />} title="Easy relocation" sub="Tow to the next site." />
        </BentoCell>
      </div>
    </section>

    {/* USE CASES (horizontal scroll feel) */}
    <section style={{padding:'24px 0 24px'}}>
      <div style={{padding:'0 24px', marginBottom:16}}>
        <Kicker style={{marginBottom:10}}>03 / Use Cases</Kicker>
        <h2 style={{fontSize:30, lineHeight:1.0, letterSpacing:'-0.025em'}}>Built for sites that move, grow, and change.</h2>
      </div>
      <div style={{display:'flex', gap:10, overflow:'hidden', padding:'0 24px'}}>
        {[
          {n:'01', t:'Construction', tag:'COMMON'},
          {n:'02', t:'Infrastructure', tag:'PROJECT'},
          {n:'03', t:'Parking Lots', tag:'ONGOING'},
        ].map(c=>(
          <div key={c.n} className="sc-card" style={{minWidth:200, padding:0, overflow:'hidden'}}>
            <div className="sc-img-placeholder" style={{height:90, borderTop:'none', borderLeft:'none', borderRight:'none'}}>[ {c.t.toUpperCase()} ]</div>
            <div style={{padding:'14px'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
                <Mono style={{fontSize:9, color:'var(--cyber)', letterSpacing:'0.22em'}}>{c.n}</Mono>
                <Mono style={{fontSize:8, color:'var(--fog)', letterSpacing:'0.18em'}}>{c.tag}</Mono>
              </div>
              <div style={{fontFamily:'var(--font-display)', fontSize:16, color:'var(--white)', letterSpacing:'-0.02em'}}>{c.t}</div>
            </div>
          </div>
        ))}
        <div style={{minWidth:60, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--cyber)'}}>
          <Mono style={{fontSize:11, letterSpacing:'0.22em'}}>+3</Mono>
        </div>
      </div>
    </section>

    {/* RENT VS BUY */}
    <section style={{padding:'40px 24px'}}>
      <Kicker style={{marginBottom:14}}>04 / Rent or Buy</Kicker>
      <h2 style={{fontSize:30, lineHeight:1.0, letterSpacing:'-0.025em'}}>Rent for the project. Buy for the fleet.</h2>

      <div style={{display:'flex', gap:6, marginTop:24, padding:4, background:'var(--graphite)', border:'1px solid var(--line)'}}>
        <button style={{flex:1, padding:'10px', background:'var(--cyber)', color:'#1a0c00', fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', border:'none'}}>RENT</button>
        <button style={{flex:1, padding:'10px', background:'transparent', color:'var(--fog)', fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.2em', border:'none'}}>BUY</button>
      </div>

      <div className="sc-card" style={{marginTop:14, padding:24}}>
        <Mono style={{fontSize:10, color:'var(--cyber)', letterSpacing:'0.22em'}}>RENT A TRAILER</Mono>
        <div style={{fontFamily:'var(--font-display)', fontSize:22, color:'var(--white)', letterSpacing:'-0.025em', marginTop:14, lineHeight:1.15}}>
          For short-term jobs and project-based monitoring.
        </div>
        <p style={{fontSize:13, color:'var(--fog)', marginTop:10}}>Flexible terms · no capital outlay</p>
        <div style={{height:1, background:'var(--line)', margin:'18px 0'}} />
        {[
          'Ideal for emergency coverage and temporary lots',
          'Trailer delivered and set up for you',
          'Pause, relocate, or scale as the site evolves',
          'Remote access from the SiteCommand platform',
        ].map(f=>(
          <div key={f} style={{display:'flex', gap:10, alignItems:'flex-start', fontSize:13, color:'var(--bone)', marginBottom:8}}>
            <span style={{width:10, height:10, marginTop:3, borderLeft:'1.5px solid var(--cyber)', borderBottom:'1.5px solid var(--cyber)', transform:'rotate(-45deg) translate(2px,-2px)', flexShrink:0}} />
            <span>{f}</span>
          </div>
        ))}
        <div style={{marginTop:20}}>
          <ArrowBtn label="Get Rental Pricing" primary lg style={{width:'100%', justifyContent:'space-between'}} />
        </div>
        <Mono style={{fontSize:9, color:'var(--steel)', letterSpacing:'0.2em', marginTop:12, display:'block', textAlign:'center'}}>
          PRICING TAILORED TO PROJECT
        </Mono>
      </div>
    </section>

    {/* HOW IT WORKS */}
    <section style={{padding:'24px'}}>
      <Kicker style={{marginBottom:14}}>05 / How It Works</Kicker>
      <h2 style={{fontSize:30, lineHeight:1.0, letterSpacing:'-0.025em'}}>From request to field deployment.</h2>

      <div style={{marginTop:24, display:'flex', flexDirection:'column', gap:0, position:'relative'}}>
        <div style={{position:'absolute', left:7, top:6, bottom:6, width:1, background:'var(--line)'}} />
        {[
          {step:'01', title:'Tell us about the site', body:'Site location, timeline, what you need.'},
          {step:'02', title:'Choose rent or purchase', body:'We help you pick the right model.'},
          {step:'03', title:'Deploy the trailer', body:'Towed in, leveled, mast raised.'},
          {step:'04', title:'Connect & monitor', body:'Cameras online · alerts routed.'},
          {step:'05', title:'Move, extend, or scale', body:'Relocate, extend, or add trailers.'},
        ].map((s,i)=>(
          <div key={s.step} style={{display:'flex', gap:18, padding:'14px 0', borderBottom: i<4?'1px solid var(--line)':'none'}}>
            <div style={{paddingTop:6}}>
              <div style={{width:15, height:15, borderRadius:'50%', background: i===0?'var(--cyber)':'var(--graphite)', border:'1px solid '+(i===0?'var(--cyber)':'var(--steel)'), boxShadow: i===0?'0 0 0 3px rgba(255,106,26,0.18)':'none'}} />
            </div>
            <div style={{flex:1}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                <h4 style={{fontSize:17, letterSpacing:'-0.02em'}}>{s.title}</h4>
                <Mono style={{fontSize:10, color:'var(--sand)', letterSpacing:'0.22em'}}>STEP {s.step}</Mono>
              </div>
              <p style={{fontSize:13, color:'var(--fog)', marginTop:6, lineHeight:1.5}}>{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* QUOTE FORM (compact) */}
    <section style={{padding:'40px 24px'}}>
      <Kicker style={{marginBottom:14}}>06 / Project Intake</Kicker>
      <h2 style={{fontSize:30, lineHeight:1.0, letterSpacing:'-0.025em'}}>
        Secure your site. <span style={{color:'var(--cyber)'}}>Get a quote.</span>
      </h2>
      <p style={{fontSize:14, color:'var(--fog)', marginTop:14, lineHeight:1.55}}>
        Tell us what you need to monitor, where the site is, and whether you want to rent or purchase.
      </p>

      <div className="sc-card" style={{padding:24, marginTop:24, position:'relative'}}>
        <div className="reg-corners"><span /><span /><span /><span /></div>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          <Field label="Full Name" placeholder="J. Reyes" />
          <Field label="Work Email" placeholder="jreyes@vernon.co" />
          <Field label="Site ZIP" placeholder="90058" />
          <div>
            <label className="sc-label">Project Type</label>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:6}}>
              {[
                {l:'Construction', active:true},
                {l:'Infrastructure'},
                {l:'Parking'},
                {l:'Municipal'},
              ].map((o,i)=>(
                <button key={i} style={{
                  padding:'12px', background: o.active?'rgba(255,106,26,0.1)':'rgba(255,255,255,0.02)',
                  border: o.active?'1px solid var(--cyber)':'1px solid var(--line-strong)',
                  color: o.active?'var(--cyber)':'var(--bone)', borderRadius:2,
                  fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.15em', textTransform:'uppercase',
                }}>{o.l}</button>
              ))}
            </div>
          </div>
          <div style={{marginTop:6, display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
            <ArrowBtn label="Call" ghost style={{width:'100%', justifyContent:'space-between'}} />
            <ArrowBtn label="WhatsApp" ghost style={{width:'100%', justifyContent:'space-between'}} />
          </div>
          <ArrowBtn label="Request Quote" primary lg style={{width:'100%', justifyContent:'space-between'}} />
          <Mono style={{fontSize:9, color:'var(--concrete)', letterSpacing:'0.18em', textAlign:'center'}}>
            A SPECIALIST WILL FOLLOW UP · <span style={{color:'var(--live)'}}>● NOW SERVING LA</span>
          </Mono>
        </div>
      </div>
    </section>

    {/* FOOTER (mobile) */}
    <footer style={{padding:'32px 24px 100px', borderTop:'1px solid var(--line)', background:'var(--asphalt-2)'}}>
      <Logo />
      <p style={{fontSize:13, color:'var(--fog)', marginTop:18, lineHeight:1.55}}>
        Mobile surveillance trailers for smarter jobsites across Los Angeles.
      </p>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginTop:28}}>
        {[
          {h:'Product', l:['The Trailer','Live Monitoring','Remote View','Coverage']},
          {h:'Use Cases', l:['Construction','Infra.','Parking','Public']},
          {h:'Company', l:['About','Contact']},
          {h:'Resources', l:['Process','Quote','Support']},
        ].map(col=>(
          <div key={col.h}>
            <Mono style={{fontSize:9, color:'var(--concrete)', letterSpacing:'0.22em', display:'block', marginBottom:10}}>{col.h.toUpperCase()}</Mono>
            <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:8}}>
              {col.l.map(l=>(<li key={l} style={{fontSize:13, color:'var(--bone)'}}>{l}</li>))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{paddingTop:24, marginTop:24, borderTop:'1px solid var(--line)'}}>
        <Mono style={{fontSize:9, color:'var(--steel)', letterSpacing:'0.22em'}}>© 2026 SITECOMMAND · LOS ANGELES, CA</Mono>
      </div>
    </footer>

    {/* STICKY BOTTOM CTA BAR (mobile) */}
    <div style={{
      position:'sticky', bottom:0, left:0, right:0, zIndex:50,
      background:'rgba(11,13,15,0.92)',
      backdropFilter:'blur(12px)',
      WebkitBackdropFilter:'blur(12px)',
      borderTop:'1px solid var(--line-strong)',
      padding:'10px 12px',
      display:'grid', gridTemplateColumns:'1fr 1fr 1.2fr', gap:8,
      boxShadow:'0 -8px 24px rgba(0,0,0,0.5)',
    }}>
      <button style={{
        padding:'14px 10px', border:'1px solid var(--line-strong)', background:'transparent',
        color:'var(--white)', fontFamily:'var(--font-display)', fontSize:13, fontWeight:500,
        letterSpacing:'-0.005em', borderRadius:2, display:'flex', alignItems:'center', justifyContent:'center', gap:8,
      }}>
        <span style={{width:5, height:5, borderRadius:'50%', background:'var(--live)', boxShadow:'0 0 6px var(--live-glow)'}} />
        Call
      </button>
      <button style={{
        padding:'14px 10px', border:'1px solid var(--line-strong)', background:'transparent',
        color:'var(--white)', fontFamily:'var(--font-display)', fontSize:13, fontWeight:500,
        letterSpacing:'-0.005em', borderRadius:2,
      }}>
        WhatsApp
      </button>
      <button style={{
        padding:'14px 12px', border:'none', background:'var(--cyber)',
        color:'#1a0c00', fontFamily:'var(--font-display)', fontSize:13, fontWeight:600,
        letterSpacing:'-0.005em', borderRadius:2, display:'flex', alignItems:'center', justifyContent:'space-between', gap:6,
      }}>
        <span>Request Quote</span>
        <span style={{width:12, height:1.5, background:'currentColor', position:'relative'}}>
          <span style={{position:'absolute', right:-1, top:'50%', width:6, height:6, borderRight:'1.5px solid currentColor', borderTop:'1.5px solid currentColor', transform:'translateY(-50%) rotate(45deg)'}} />
        </span>
      </button>
    </div>
  </div>
);

window.MobileHome = MobileHome;
