// SiteCommand — Hero close-up artboard

const HeroCloseup = () => (
  <div className="sc sc-grain" style={{ position:'relative', minHeight:'100%' }}>
    <TopNav size="desktop" />

    <div style={{position:'relative'}}>
      {/* Hero grid */}
      <div style={{display:'grid', gridTemplateColumns:'1.05fr 1fr', gap:48, padding:'70px 56px 48px'}}>
        {/* LEFT — copy */}
        <div style={{display:'flex', flexDirection:'column', justifyContent:'center'}}>
          <div style={{display:'flex', alignItems:'center', gap:14, marginBottom:32}}>
            <Kicker tone="orange">Mobile Surveillance Trailers · Los Angeles</Kicker>
          </div>

          <h1 style={{ fontSize: 96, lineHeight: 0.92, letterSpacing:'-0.04em', fontWeight: 500 }}>
            Command<br/>
            Every Jobsite.<br/>
            <span style={{color:'var(--cyber)'}}>From Anywhere.</span>
          </h1>

          <p style={{ fontSize: 19, lineHeight: 1.5, color:'var(--fog)', marginTop: 36, maxWidth: 580 }}>
            Rent or buy mobile surveillance trailers built to secure construction
            sites, monitor project progress, and give teams live visibility
            across Los Angeles.
          </p>

          <div style={{display:'flex', gap:14, marginTop:40}}>
            <ArrowBtn label="Rent a Trailer" primary lg />
            <ArrowBtn label="Buy a Trailer" ghost lg />
          </div>
          <Mono style={{fontSize:11, color:'var(--concrete)', letterSpacing:'0.22em', marginTop:18, display:'block'}}>
            OR <span style={{color:'var(--white)'}}>SEE HOW IT WORKS →</span>
          </Mono>

          {/* trust strip */}
          <div style={{display:'flex', gap:36, marginTop:52, paddingTop:24, borderTop:'1px solid var(--line)'}}>
            <ValueBlock label="24/7 site visibility" />
            <ValueBlock label="Rent or purchase options" />
            <ValueBlock label="Fast field deployment" />
            <ValueBlock label="Remote monitoring ready" />
          </div>
        </div>

        {/* RIGHT — visual + HUD */}
        <div style={{position:'relative'}}>
          <div style={{
            position:'relative', border:'1px solid var(--line-strong)', borderRadius:4,
            overflow:'hidden', background:'#07080a',
            boxShadow:'0 30px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.02)',
          }}>
            {/* HUD top bar */}
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--line)', background:'rgba(0,0,0,0.5)'}}>
              <div style={{display:'flex', gap:14, alignItems:'center'}}>
                <Mono style={{fontSize:10, letterSpacing:'0.22em', color:'var(--white)'}}>MOBILE SURVEILLANCE TRAILER</Mono>
                <span className="sc-tag" style={{padding:'3px 7px', fontSize:9, color:'var(--live)', borderColor:'rgba(25,230,140,0.3)'}}><LiveDot sm /> LIVE</span>
              </div>
              <Mono style={{fontSize:10, letterSpacing:'0.22em', color:'var(--concrete)'}}>ACTIVE SITE · LA</Mono>
            </div>
            <TrailerScene height={520} showOverlays />
          </div>

          {/* hardware caption strip outside the panel */}
          <div style={{marginTop:12, display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:12}}>
            {[
              {k:'A', l:'Camera mast'},
              {k:'B', l:'Solar + battery'},
              {k:'C', l:'Towable chassis'},
            ].map(c=>(
              <div key={c.k} style={{display:'flex', alignItems:'center', gap:10, padding:'12px 14px', border:'1px solid var(--line)', background:'rgba(255,255,255,0.015)'}}>
                <Mono style={{fontSize:11, color:'var(--cyber)', letterSpacing:'0.22em'}}>{c.k}</Mono>
                <span style={{fontFamily:'var(--font-display)', fontSize:13, color:'var(--white)', letterSpacing:'-0.01em'}}>{c.l}</span>
              </div>
            ))}
          </div>

          {/* floating side card */}
          <div className="sc-card sc-card-corner" style={{position:'absolute', right:-24, bottom:-30, width:260, padding:'18px 18px 18px', background:'linear-gradient(180deg,#14171b,#07080a)'}}>
            <Mono style={{fontSize:10, color:'var(--cyber)', letterSpacing:'0.22em'}}>SURVEILLANCE TRAILER</Mono>
            <div style={{fontFamily:'var(--font-display)', fontSize:20, color:'var(--white)', marginTop:10, lineHeight:1.15}}>Multi-camera mast · self-contained</div>
            <div style={{display:'flex', justifyContent:'space-between', marginTop:18, gap:8}}>
              <MiniStat label="Uplink" value="Connected" />
              <MiniStat label="Power" value="Self" />
              <MiniStat label="Cameras" value="Live" />
            </div>
          </div>

          {/* floating top-left ticker */}
          <div style={{position:'absolute', left:-18, top:36, padding:'10px 14px', background:'rgba(10,12,15,0.85)', border:'1px solid var(--line-strong)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', gap:10}}>
            <LiveDot sm orange />
            <Mono style={{fontSize:10, color:'var(--white)', letterSpacing:'0.18em'}}>MOTION DETECTED · ZONE 2</Mono>
          </div>
        </div>
      </div>

      {/* lower coverage strip */}
      <div style={{padding:'24px 56px 36px', display:'flex', gap:24, alignItems:'center', borderTop:'1px solid var(--line)'}}>
        <Mono style={{fontSize:11, color:'var(--cyber)', letterSpacing:'0.22em'}}>COVERAGE</Mono>
        <div style={{flex:1, height:1, background:'var(--line)'}} />
        {['Construction','Infrastructure','Parking','Real Estate','Municipal','Public Works','Logistics','Temporary'].map((u,i)=>(
          <Mono key={u} style={{fontSize:10, color:'var(--fog)', letterSpacing:'0.18em'}}>{u.toUpperCase()}</Mono>
        ))}
      </div>
    </div>
  </div>
);

const StatBlock = ({ value, label }) => (
  <div>
    <div style={{fontFamily:'var(--font-display)', fontSize:28, color:'var(--white)', fontWeight:500, letterSpacing:'-0.02em', lineHeight:1}}>{value}</div>
    <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.2em', textTransform:'uppercase', marginTop:8, display:'block'}}>{label}</Mono>
  </div>
);

const ValueBlock = ({ label }) => (
  <div style={{display:'flex', flexDirection:'column', gap:10, maxWidth:140}}>
    <span style={{width:24, height:1, background:'var(--sand)'}} />
    <span style={{fontFamily:'var(--font-display)', fontSize:15, color:'var(--white)', letterSpacing:'-0.01em', lineHeight:1.25}}>{label}</span>
  </div>
);

const MiniStat = ({ label, value }) => (
  <div>
    <Mono style={{fontSize:9, color:'var(--concrete)', letterSpacing:'0.18em', display:'block'}}>{label.toUpperCase()}</Mono>
    <div style={{fontFamily:'var(--font-display)', fontSize:18, color:'var(--white)', marginTop:3, lineHeight:1}}>{value}</div>
  </div>
);

window.HeroCloseup = HeroCloseup;
window.StatBlock = StatBlock;
window.ValueBlock = ValueBlock;
window.MiniStat = MiniStat;
