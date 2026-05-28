// SiteCommand — Product features bento grid artboard

const BentoGrid = ({ standalone = true }) => (
  <div className={`sc ${standalone?'sc-grain':''}`} style={{padding: standalone?'80px 64px':'0'}}>
    {standalone && (
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, paddingBottom:20, borderBottom:'1px solid var(--line)'}}>
        <div>
          <Kicker style={{marginBottom:14}}>02 · The Product</Kicker>
          <h2 style={{fontSize:56, lineHeight:0.98, letterSpacing:'-0.03em', maxWidth:840}}>
            A mobile security tower built for real field conditions.
          </h2>
          <p style={{fontSize:17, color:'var(--fog)', marginTop:18, lineHeight:1.55, maxWidth:680}}>
            Deploy a connected camera trailer without installing permanent infrastructure.
          </p>
        </div>
        <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.22em', textAlign:'right'}}>
          SURVEILLANCE TRAILER<br/>
          <span style={{color:'var(--sand)'}}>EIGHT CAPABILITIES</span>
        </Mono>
      </div>
    )}

    <div style={{display:'grid', gridTemplateColumns:'repeat(12, 1fr)', gridAutoRows:'minmax(0, 200px)', gap:14}}>
      {/* 1. BIG — Live camera monitoring */}
      <BentoCell colSpan={6} rowSpan={2} accent>
        <div style={{padding:'28px', display:'flex', flexDirection:'column', height:'100%', position:'relative'}}>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <Mono style={{fontSize:10, color:'var(--cyber)', letterSpacing:'0.22em'}}>01 / LIVE MONITORING</Mono>
            <span className="sc-tag" style={{padding:'4px 8px', fontSize:9}}><LiveDot sm /> ONLINE</span>
          </div>

          <div style={{marginTop:'auto'}}>
            <div style={{color:'var(--cyber)', marginBottom:18}}><IconCamera size={36} /></div>
            <h3 style={{fontSize:34, letterSpacing:'-0.025em', maxWidth:420}}>Live camera monitoring on a telescoping mast.</h3>
            <p style={{color:'var(--fog)', marginTop:14, fontSize:14, maxWidth:440, lineHeight:1.5}}>
              See the whole perimeter from a single high vantage point. Pan, tilt, and zoom into any zone from web or mobile.
            </p>
          </div>

          <div style={{position:'absolute', right:24, top:60, width:140, padding:'14px 16px', border:'1px solid var(--line-strong)', display:'flex', flexDirection:'column', gap:8}}>
            <Mono style={{fontSize:9, color:'var(--concrete)', letterSpacing:'0.2em'}}>VANTAGE</Mono>
            <div style={{fontFamily:'var(--font-display)', fontSize:22, color:'var(--white)', letterSpacing:'-0.02em', lineHeight:1.1}}>Mast-mounted</div>
            <Mono style={{fontSize:9, color:'var(--steel)', letterSpacing:'0.2em', marginTop:4}}>FULL PERIMETER</Mono>
          </div>
        </div>
      </BentoCell>

      {/* 2. Remote viewing */}
      <BentoCell colSpan={3} rowSpan={1}>
        <FeatureMini num="02" icon={<IconSignal />} title="Remote viewing" sub="Live feeds available from web and mobile." />
      </BentoCell>

      {/* 3. Motion alerts */}
      <BentoCell colSpan={3} rowSpan={1}>
        <FeatureMini num="03" icon={<IconAI />} title="Motion alerts" sub="Zone-based notifications routed to your team." />
      </BentoCell>

      {/* 4. Night visibility */}
      <BentoCell colSpan={3} rowSpan={1} accent>
        <div style={{padding:'22px', position:'relative', height:'100%'}}>
          <Mono style={{fontSize:10, color:'var(--cyber)', letterSpacing:'0.22em'}}>04 / NIGHT</Mono>
          <div style={{marginTop:18, color:'var(--cyber)'}}><IconRadar size={28} /></div>
          <h4 style={{fontSize:18, marginTop:12, letterSpacing:'-0.02em'}}>Night visibility</h4>
          <p style={{fontSize:12.5, color:'var(--fog)', marginTop:8, lineHeight:1.5}}>Coverage that holds up after the crew clocks out.</p>
        </div>
      </BentoCell>

      {/* 5. Solar / battery */}
      <BentoCell colSpan={3} rowSpan={1}>
        <FeatureMini num="05" icon={<IconSun />} title="Solar / battery-ready" sub="Self-powered setup. No grid hookup required." />
      </BentoCell>

      {/* 6. Command dashboard — WIDE */}
      <BentoCell colSpan={6} rowSpan={2}>
        <div style={{padding:'24px 28px 0', display:'flex', flexDirection:'column', height:'100%', position:'relative'}}>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <Mono style={{fontSize:10, color:'var(--sand)', letterSpacing:'0.22em'}}>06 / RECORDING</Mono>
            <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.22em'}}>WEB · MOBILE</Mono>
          </div>
          <h3 style={{fontSize:26, letterSpacing:'-0.025em', marginTop:10, maxWidth:380}}>Recording and documentation for the whole project.</h3>

          <div style={{marginTop:18, marginLeft:-28, marginRight:-28, marginBottom:-1, flex:1, background:'var(--asphalt)', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)', position:'relative', overflow:'hidden'}}>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:1, height:'100%', background:'var(--line)'}}>
              {['CAM A','CAM B','CAM C','CAM D'].map((u,i)=>(
                <div key={u} style={{background:'var(--asphalt-2)', padding:'12px 14px', display:'flex', flexDirection:'column', justifyContent:'space-between', position:'relative'}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <Mono style={{fontSize:9, color: i===2?'var(--cyber)':'var(--fog)', letterSpacing:'0.18em'}}>{u}</Mono>
                    <span style={{width:5, height:5, borderRadius:'50%', background: i===2?'var(--cyber)':'var(--live)', boxShadow: i===2?'0 0 6px rgba(255,106,26,0.6)':'0 0 6px var(--live-glow)'}} />
                  </div>
                  <div style={{flex:1, marginTop:8, background:`repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0 6px, transparent 6px 12px)`, border:'1px solid rgba(255,255,255,0.04)'}} />
                  <Mono style={{fontSize:8, color:'var(--steel)', letterSpacing:'0.18em', marginTop:8}}>
                    {i===2?'MOTION · ZONE 2':'RECORDING'}
                  </Mono>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BentoCell>

      {/* 7. Easy relocation */}
      <BentoCell colSpan={3} rowSpan={1}>
        <FeatureMini num="07" icon={<IconTrailer />} title="Easy relocation" sub="Tow to the next site as your project moves." />
      </BentoCell>

      {/* 8. Multi-site scalability */}
      <BentoCell colSpan={3} rowSpan={1}>
        <FeatureMini num="08" icon={<IconShield />} title="Multi-site scalability" sub="Add trailers as the project grows." />
      </BentoCell>
    </div>

    {standalone && (
      <div style={{marginTop:48, paddingTop:24, borderTop:'1px solid var(--line)', display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:24}}>
        <ValueLine label="Built for temporary sites" />
        <ValueLine label="Rent or purchase options" />
        <ValueLine label="Mobile trailer coverage" />
        <ValueLine label="Jobsite progress visibility" />
      </div>
    )}
  </div>
);

const BentoCell = ({ children, colSpan = 3, rowSpan = 1, accent }) => (
  <div className={`sc-card ${accent?'sc-card--bordered':''}`} style={{
    gridColumn:`span ${colSpan}`,
    gridRow:`span ${rowSpan}`,
    position:'relative',
    overflow:'hidden',
    borderColor: accent ? 'rgba(255,106,26,0.32)' : undefined,
    background: accent ? 'linear-gradient(180deg, #1c1611 0%, var(--asphalt-2) 100%)' : undefined,
  }}>
    {children}
    {accent && <div style={{position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg, transparent, var(--cyber), transparent)'}} />}
  </div>
);

const FeatureMini = ({ num, icon, title, sub }) => (
  <div style={{padding:'22px', display:'flex', flexDirection:'column', justifyContent:'space-between', height:'100%'}}>
    <div style={{display:'flex', justifyContent:'space-between'}}>
      <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.22em'}}>{num} / FEATURE</Mono>
      <div style={{color:'var(--fog)'}}>{icon}</div>
    </div>
    <div>
      <h4 style={{fontSize:18, letterSpacing:'-0.02em', lineHeight:1.2}}>{title}</h4>
      <p style={{fontSize:12.5, color:'var(--fog)', marginTop:8, lineHeight:1.5}}>{sub}</p>
    </div>
  </div>
);

const StatLine = ({ label, value }) => (
  <div style={{display:'flex', flexDirection:'column', gap:6}}>
    <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.2em'}}>{label.toUpperCase()}</Mono>
    <div style={{fontFamily:'var(--font-display)', fontSize:20, color:'var(--white)', letterSpacing:'-0.02em'}}>{value}</div>
  </div>
);

const ValueLine = ({ label }) => (
  <div style={{display:'flex', flexDirection:'column', gap:10}}>
    <span style={{width:24, height:1, background:'var(--sand)'}} />
    <div style={{fontFamily:'var(--font-display)', fontSize:17, color:'var(--white)', letterSpacing:'-0.02em', lineHeight:1.3}}>{label}</div>
  </div>
);

window.BentoGrid = BentoGrid;
window.BentoCell = BentoCell;
window.FeatureMini = FeatureMini;
window.StatLine = StatLine;
window.ValueLine = ValueLine;
