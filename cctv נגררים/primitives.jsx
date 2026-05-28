// SiteCommand — shared design primitives (icons, chrome, trailer scene, etc.)
// Exports everything to `window` so other Babel scripts can use them.

const Mono = ({ children, style, ...rest }) => (
  <span style={{ fontFamily: 'var(--font-mono)', ...(style||{}) }} {...rest}>{children}</span>
);

const Kicker = ({ children, tone = 'gray', style }) => (
  <div className={`sc-kicker ${tone==='orange'?'sc-kicker--orange':tone==='white'?'sc-kicker--white':''}`} style={style}>
    {children}
  </div>
);

const LiveDot = ({ orange, sm }) => (
  <span className={`sc-dot ${sm?'sc-dot--sm':''} ${orange?'sc-dot--orange':''}`} />
);

const ArrowBtn = ({ label, primary, ghost, lg, sm, style }) => (
  <button
    className={`sc-btn ${primary?'sc-btn--primary':ghost?'sc-btn--ghost':'sc-btn--dark'} ${lg?'sc-btn--lg':''} ${sm?'sc-btn--sm':''}`}
    style={style}
  >
    <span>{label}</span>
    <span className="arr" />
  </button>
);

// ------------------ ICONS (simple geometric only — no figurative SVGs) ------------------
const IconCamera = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <rect x="2" y="7" width="14" height="11" rx="1" />
    <path d="M16 10l5-3v10l-5-3z" />
    <circle cx="9" cy="12.5" r="2.5" />
  </svg>
);
const IconBolt = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" strokeLinejoin="round" />
  </svg>
);
const IconSignal = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <path d="M3 18l4-4 4 4 4-4 6 4" />
    <circle cx="12" cy="6" r="1.2" fill={color} />
    <path d="M8 9.5a5 5 0 018 0" />
    <path d="M5 6.5a9 9 0 0114 0" />
  </svg>
);
const IconShield = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" strokeLinejoin="round" />
  </svg>
);
const IconRadar = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5.5" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 12L20 7" />
  </svg>
);
const IconTrailer = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 28 24" fill="none" stroke={color} strokeWidth="1.4">
    <rect x="2" y="9" width="20" height="8" />
    <circle cx="8" cy="19" r="2.2" />
    <circle cx="17" cy="19" r="2.2" />
    <path d="M22 13h4" />
    <path d="M12 9V3" />
    <circle cx="12" cy="2.5" r="1.2" fill={color} />
  </svg>
);
const IconAI = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <rect x="5" y="5" width="14" height="14" rx="1" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M2 9h3M2 15h3M19 9h3M19 15h3M9 2v3M15 2v3M9 19v3M15 19v3" />
  </svg>
);
const IconSun = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
  </svg>
);
const IconLock = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <rect x="5" y="11" width="14" height="10" rx="1" />
    <path d="M8 11V8a4 4 0 018 0v3" />
  </svg>
);
const IconCrosshair = ({ size = 22, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
    <circle cx="12" cy="12" r="1.4" fill={color} />
  </svg>
);

// ------------------ NAV ------------------
const TopNav = ({ size = 'desktop' }) => (
  <div style={{
    display:'flex', alignItems:'center', justifyContent:'space-between',
    padding: size==='desktop' ? '22px 56px' : '18px 24px',
    borderBottom:'1px solid var(--line-soft)', position:'relative', zIndex:5,
  }}>
    <div style={{display:'flex', alignItems:'center', gap:12}}>
      <Logo />
      {size==='desktop' && (
        <div style={{display:'flex', gap:32, marginLeft:48, fontFamily:'var(--font-display)', fontSize:13.5, color:'var(--fog)'}}>
          <span>Product</span><span>Use Cases</span><span>Rent & Buy</span><span>Process</span><span>Quote</span>
        </div>
      )}
    </div>
    <div style={{display:'flex', alignItems:'center', gap: size==='desktop'?16:10}}>
      {size==='desktop' && (
        <span style={{display:'inline-flex', alignItems:'center', gap:8, fontFamily:'var(--font-mono)', fontSize:11, color:'var(--fog)', letterSpacing:'0.15em', textTransform:'uppercase'}}>
          <LiveDot sm /> LA · Mobile Deployment
        </span>
      )}
      <button className="sc-btn sc-btn--primary sc-btn--sm">Request Quote <span className="arr" /></button>
    </div>
  </div>
);

const Logo = ({ scale = 1 }) => (
  <div style={{display:'inline-flex', alignItems:'center', gap:10}}>
    <div style={{
      width:26*scale, height:26*scale, position:'relative',
      background:'var(--white)',
    }}>
      <div style={{position:'absolute', inset:'4px', background:'var(--asphalt)'}} />
      <div style={{position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', width:6*scale, height:6*scale, background:'var(--cyber)'}} />
    </div>
    <div style={{display:'flex', flexDirection:'column', lineHeight:1}}>
      <span style={{fontFamily:'var(--font-display)', fontWeight:600, fontSize:15*scale, letterSpacing:'-0.01em', color:'var(--white)'}}>SITECOMMAND</span>
      <span style={{fontFamily:'var(--font-mono)', fontSize:8*scale, letterSpacing:'0.32em', color:'var(--concrete)', marginTop:3*scale}}>LOS ANGELES</span>
    </div>
  </div>
);

// ------------------ SCENE: surveillance trailer ------------------
// Geometric, not figurative. Long flatbed trailer silhouette + camera mast.
const TrailerScene = ({ height = 460, showOverlays = true }) => (
  <div style={{ position:'relative', width:'100%', height, overflow:'hidden', background:'linear-gradient(180deg,#0a0c0f 0%, #0e1115 55%, #07080a 100%)' }}>
    {/* horizon / distant haze */}
    <div style={{position:'absolute', left:0, right:0, top:'58%', height:1, background:'rgba(255,106,26,0.18)'}} />
    <div style={{position:'absolute', left:0, right:0, top:'58%', height:140, background:'linear-gradient(180deg, rgba(255,106,26,0.08), transparent 70%)'}} />

    {/* distant LA skyline as flat geometric forms */}
    <div style={{position:'absolute', left:0, right:0, top:'42%', height:'18%', display:'flex', alignItems:'flex-end', gap:3, padding:'0 6%'}}>
      {[18,28,40,22,55,32,68,44,30,60,38,24,46,52,22,34,28].map((h,i)=>(
        <div key={i} style={{flex:1, height:`${h}%`, background:'rgba(255,255,255,0.045)', borderTop:'1px solid rgba(255,255,255,0.06)'}} />
      ))}
    </div>

    {/* ground plane perspective grid */}
    <div style={{
      position:'absolute', left:'-10%', right:'-10%', top:'58%', bottom:0,
      background:`
        linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 80%),
        repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 32px),
        radial-gradient(ellipse at 50% 0%, rgba(255,106,26,0.06), transparent 60%)
      `,
      transform:'perspective(700px) rotateX(62deg)',
      transformOrigin:'top',
    }}>
      <div style={{position:'absolute', inset:0, background:`
        repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 60px)
      `}} />
    </div>

    {/* ground shadow under trailer */}
    <div style={{position:'absolute', left:'50%', bottom:'14%', transform:'translateX(-50%)', width:'70%', height:24, background:'radial-gradient(ellipse, rgba(0,0,0,0.7), transparent 70%)', filter:'blur(8px)'}} />

    {/* TRAILER assembly */}
    <div style={{
      position:'absolute', left:'50%', bottom:'14%', transform:'translateX(-50%)',
      width:'68%', height:'46%', display:'flex', flexDirection:'column', alignItems:'center',
    }}>
      {/* Telescoping mast (3 segments — widest at base, narrow at top) */}
      <div style={{position:'absolute', left:'50%', bottom:'58%', transform:'translateX(-50%)', display:'flex', flexDirection:'column-reverse', alignItems:'center', height:'120%'}}>
        <div style={{width:10, flex:'0 0 38%', background:'linear-gradient(180deg, #2a2e35, #1c2026)', borderLeft:'1px solid rgba(255,255,255,0.18)', borderRight:'1px solid rgba(0,0,0,0.7)', position:'relative'}}>
          <div style={{position:'absolute', left:0, right:0, top:-2, height:2, background:'rgba(0,0,0,0.7)'}} />
        </div>
        <div style={{width:7, flex:'0 0 34%', background:'linear-gradient(180deg, #20242a, #14171b)', borderLeft:'1px solid rgba(255,255,255,0.14)', borderRight:'1px solid rgba(0,0,0,0.7)', position:'relative'}}>
          <div style={{position:'absolute', left:0, right:0, top:-2, height:2, background:'rgba(0,0,0,0.7)'}} />
        </div>
        <div style={{width:4.5, flex:'0 0 28%', background:'linear-gradient(180deg, #14171b, #0a0c0f)', borderLeft:'1px solid rgba(255,255,255,0.1)', borderRight:'1px solid rgba(0,0,0,0.7)'}} />
      </div>

      {/* Camera head — 4 lens "eyes" pointing 360° */}
      <div style={{position:'absolute', left:'50%', top:'-26%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center'}}>
        {/* PTZ dome on top */}
        <div style={{
          width:24, height:12, marginBottom:-1,
          background:'radial-gradient(ellipse at 50% 30%, #2a2e35, #07080a 70%)',
          border:'1px solid rgba(255,255,255,0.12)',
          borderRadius:'50% 50% 0 0',
          position:'relative',
          zIndex:2,
        }}>
          <div style={{position:'absolute', left:'50%', top:'45%', transform:'translate(-50%,-50%)', width:5, height:5, borderRadius:'50%', background:'#0a0c0f', border:'1px solid rgba(255,106,26,0.4)'}} />
        </div>
        {/* main camera box — wider and clearer */}
        <div style={{
          width:130, height:44,
          background:'linear-gradient(180deg, #20242a, #0e1115)',
          border:'1px solid rgba(255,255,255,0.16)',
          borderRadius:3,
          position:'relative',
          display:'flex', alignItems:'center', justifyContent:'space-around',
          padding:'0 10px',
          boxShadow:'0 8px 16px rgba(0,0,0,0.6)',
        }}>
          {[0,1,2,3].map(i=>(
            <div key={i} style={{
              width:22, height:22, borderRadius:'50%',
              background:'radial-gradient(circle at 35% 30%, #3a3f48, #07080a 70%)',
              border:'1.5px solid rgba(255,255,255,0.22)',
              boxShadow:'inset 0 0 0 3px #0a0c0f, inset 0 0 0 5px rgba(255,106,26,0.35), 0 0 4px rgba(0,0,0,0.7)',
              position:'relative',
            }}>
              <div style={{position:'absolute', inset:'34%', borderRadius:'50%', background:'radial-gradient(circle, rgba(255,106,26,0.7), rgba(255,106,26,0) 70%)'}} />
              <div style={{position:'absolute', top:'18%', left:'22%', width:3, height:3, borderRadius:'50%', background:'rgba(255,255,255,0.4)'}} />
            </div>
          ))}
          {/* status leds */}
          <div style={{position:'absolute', right:6, top:5, display:'flex', flexDirection:'column', gap:3}}>
            <div style={{width:4, height:4, borderRadius:'50%', background:'var(--live)', boxShadow:'0 0 6px var(--live-glow)'}} />
            <div style={{width:4, height:4, borderRadius:'50%', background:'rgba(255,255,255,0.2)'}} />
          </div>
          {/* IR strip on top */}
          <div style={{position:'absolute', left:'8%', right:'8%', top:-3, height:2, background:'rgba(255,106,26,0.18)', display:'flex', justifyContent:'space-around'}}>
            {Array.from({length:6}).map((_,i)=>(
              <div key={i} style={{width:3, height:2, background:'rgba(255,106,26,0.7)', borderRadius:1}} />
            ))}
          </div>
        </div>
        {/* mount block under camera head */}
        <div style={{width:18, height:10, background:'#14171b', border:'1px solid rgba(255,255,255,0.1)', marginTop:-1}} />
      </div>

      {/* Trailer body (rectangular industrial enclosure) */}
      <div style={{
        marginTop:'auto',
        width:'100%', height:'58%',
        background:`
          linear-gradient(180deg, #1c2026 0%, #0e1115 100%)
        `,
        border:'1px solid rgba(255,255,255,0.16)',
        borderRadius:2,
        position:'relative',
        boxShadow:'inset 0 -20px 30px rgba(0,0,0,0.6), 0 20px 40px rgba(0,0,0,0.5)',
      }}>
        {/* solar panels on top */}
        <div style={{position:'absolute', left:0, right:0, top:-12, height:12, background:'linear-gradient(180deg,#0e1115,#070a0d)', borderTop:'1px solid rgba(255,255,255,0.14)', borderBottom:'1px solid rgba(0,0,0,0.6)', display:'flex'}}>
          {Array.from({length:12}).map((_,i)=>(
            <div key={i} style={{flex:1, borderRight: i<11?'1px solid rgba(255,255,255,0.06)':'none', background:'linear-gradient(180deg, rgba(70,90,140,0.18), rgba(20,30,55,0.6))'}} />
          ))}
        </div>
        {/* side panel detail */}
        <div style={{position:'absolute', inset:'12% 6% 18% 6%', border:'1px solid rgba(255,255,255,0.08)', display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:0}}>
          <div style={{borderRight:'1px solid rgba(255,255,255,0.06)', padding:'10px 14px', display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
            <div style={{fontFamily:'var(--font-display)', fontSize:18, color:'rgba(255,255,255,0.85)', letterSpacing:'-0.02em', fontWeight:600}}>SITECOMMAND</div>
            <div style={{fontFamily:'var(--font-mono)', fontSize:8, color:'rgba(255,255,255,0.4)', letterSpacing:'0.3em'}}>MOBILE SURVEILLANCE TRAILER</div>
          </div>
          <div style={{padding:'10px 12px', display:'flex', flexDirection:'column', justifyContent:'space-between', alignItems:'flex-start'}}>
            <div style={{display:'flex', gap:4, alignItems:'center', fontFamily:'var(--font-mono)', fontSize:8, color:'var(--live)', letterSpacing:'0.2em'}}>
              <span style={{width:4, height:4, borderRadius:'50%', background:'var(--live)', boxShadow:'0 0 6px var(--live-glow)'}} /> ONLINE
            </div>
            <div style={{width:'100%', height:24, background:'rgba(0,0,0,0.4)', border:'1px solid rgba(255,255,255,0.06)', display:'flex'}}>
              {Array.from({length:8}).map((_,i)=>(
                <div key={i} style={{flex:1, borderRight: i<7?'1px solid rgba(255,255,255,0.04)':'none', background: i<6?'linear-gradient(180deg,#ff6a1a,#c0480a)':'transparent'}} />
              ))}
            </div>
          </div>
        </div>
        {/* lower vents */}
        <div style={{position:'absolute', left:'6%', right:'6%', bottom:'4%', height:8, display:'flex', gap:3}}>
          {Array.from({length:18}).map((_,i)=>(
            <div key={i} style={{flex:1, background:'rgba(0,0,0,0.5)', border:'1px solid rgba(255,255,255,0.04)'}} />
          ))}
        </div>
      </div>

      {/* Wheels */}
      <div style={{position:'absolute', left:'8%', right:'8%', bottom:'-8%', height:'18%', display:'flex', justifyContent:'space-between'}}>
        {[0,1].map(i=>(
          <div key={i} style={{
            width:'14%', aspectRatio:'1/1',
            background:'radial-gradient(circle at 35% 30%, #2a2e35, #07080a 70%)',
            border:'1px solid rgba(255,255,255,0.12)',
            borderRadius:'50%',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <div style={{width:'40%', height:'40%', background:'#14171b', border:'1px solid rgba(255,255,255,0.18)', borderRadius:'50%'}} />
          </div>
        ))}
      </div>

      {/* Drawbar / tow hitch (extends from front-left of trailer) */}
      <div style={{position:'absolute', left:'-12%', bottom:'4%', width:'18%', height:'8%', display:'flex', alignItems:'center'}}>
        <div style={{width:'72%', height:5, background:'linear-gradient(180deg,#2a2e35,#14171b)', border:'1px solid rgba(255,255,255,0.1)'}} />
        {/* coupler ball */}
        <div style={{width:14, height:14, borderRadius:'50%', background:'radial-gradient(circle at 35% 30%, #2a2e35, #07080a 70%)', border:'1px solid rgba(255,255,255,0.18)', marginLeft:-3}} />
      </div>

      {/* Outrigger stabilizer feet (front + rear) */}
      <div style={{position:'absolute', left:'2%', bottom:'-2%', width:6, height:'18%', display:'flex', flexDirection:'column', alignItems:'center'}}>
        <div style={{width:2, flex:1, background:'#2a2e35'}} />
        <div style={{width:12, height:3, background:'#2a2e35', border:'1px solid rgba(255,255,255,0.1)'}} />
      </div>
      <div style={{position:'absolute', right:'2%', bottom:'-2%', width:6, height:'18%', display:'flex', flexDirection:'column', alignItems:'center'}}>
        <div style={{width:2, flex:1, background:'#2a2e35'}} />
        <div style={{width:12, height:3, background:'#2a2e35', border:'1px solid rgba(255,255,255,0.1)'}} />
      </div>
    </div>

    {/* light pole on left */}
    <div style={{position:'absolute', left:'8%', bottom:'14%', width:2, height:'58%', background:'linear-gradient(180deg, #2a2e35, #14171b)'}}>
      <div style={{position:'absolute', top:-2, left:-14, width:30, height:6, background:'rgba(255,200,140,0.18)', filter:'blur(2px)'}} />
    </div>

    {/* SCENE ANNOTATIONS — leader lines + labels make the trailer
        unmistakably a physical product the moment you look at it */}
    {showOverlays && <SceneAnnotations />}

    {/* COMMAND OVERLAYS */}
    {showOverlays && <CommandOverlays />}
  </div>
);

// Leader-line annotations on the trailer scene that make the physical
// product unmistakable.
const SceneAnnotations = () => (
  <>
    {/* A — camera mast */}
    <div style={{position:'absolute', left:'58%', top:'10%', display:'flex', alignItems:'center', gap:10}}>
      <div style={{fontFamily:'var(--font-mono)', fontSize:9, color:'var(--cyber)', letterSpacing:'0.22em', whiteSpace:'nowrap'}}>
        A · CAMERA MAST
      </div>
      <div style={{width:80, height:1, background:'var(--cyber)'}} />
      <div style={{width:6, height:6, borderRadius:'50%', border:'1px solid var(--cyber)'}} />
    </div>

    {/* B — solar bank */}
    <div style={{position:'absolute', left:'12%', top:'58%', display:'flex', alignItems:'center', gap:10}}>
      <div style={{width:6, height:6, borderRadius:'50%', border:'1px solid var(--bone)'}} />
      <div style={{width:60, height:1, background:'rgba(255,255,255,0.4)'}} />
      <div style={{fontFamily:'var(--font-mono)', fontSize:9, color:'var(--bone)', letterSpacing:'0.22em', whiteSpace:'nowrap'}}>
        B · SOLAR + BATTERY
      </div>
    </div>

    {/* C — towable chassis */}
    <div style={{position:'absolute', right:'10%', bottom:'22%', display:'flex', alignItems:'center', gap:10, flexDirection:'row-reverse'}}>
      <div style={{fontFamily:'var(--font-mono)', fontSize:9, color:'var(--bone)', letterSpacing:'0.22em', whiteSpace:'nowrap'}}>
        C · TOWABLE CHASSIS
      </div>
      <div style={{width:60, height:1, background:'rgba(255,255,255,0.4)'}} />
      <div style={{width:6, height:6, borderRadius:'50%', border:'1px solid var(--bone)'}} />
    </div>
  </>
);

const CommandOverlays = () => (
  <>
    {/* top-left status */}
    <div style={{position:'absolute', top:24, left:24, fontFamily:'var(--font-mono)', fontSize:10, color:'var(--fog)', letterSpacing:'0.18em', display:'flex', flexDirection:'column', gap:6}}>
      <div style={{display:'flex', alignItems:'center', gap:8}}>
        <LiveDot sm /> <span style={{color:'var(--live)'}}>LIVE FEED · ALL CAMERAS</span>
      </div>
      <div>LOS ANGELES · ACTIVE SITE</div>
      <div style={{color:'var(--steel)'}}>SURVEILLANCE TRAILER · DEPLOYED</div>
    </div>

    {/* top-right channel readout */}
    <div style={{position:'absolute', top:24, right:24, fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.18em', color:'var(--fog)', textAlign:'right', display:'flex', flexDirection:'column', gap:6}}>
      <div>UPLINK · CONNECTED</div>
      <div>POWER · SELF-CONTAINED</div>
      <div style={{color:'var(--cyber)'}}>MOTION DETECTED · ZONE 2</div>
    </div>

    {/* bottom HUD strip */}
    <div style={{position:'absolute', left:24, right:24, bottom:18, display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
      <div style={{display:'flex', gap:8}}>
        {['CAM A','CAM B','CAM C','CAM D'].map((c,i)=>(
          <div key={c} style={{
            width:62, height:42, background:'rgba(10,12,15,0.7)', border:'1px solid rgba(255,255,255,0.1)',
            display:'flex', flexDirection:'column', justifyContent:'space-between', padding:'4px 6px',
            backdropFilter:'blur(6px)',
          }}>
            <div style={{fontFamily:'var(--font-mono)', fontSize:8, color: i===1?'var(--cyber)':'var(--fog)', letterSpacing:'0.15em'}}>{c}</div>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <span style={{width:4, height:4, borderRadius:'50%', background: i===1?'var(--cyber)':'var(--live)'}} />
              <span style={{fontFamily:'var(--font-mono)', fontSize:7, color:'var(--concrete)'}}>LIVE</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{fontFamily:'var(--font-mono)', fontSize:9, color:'var(--steel)', letterSpacing:'0.2em', textAlign:'right'}}>
        <div>LIVE FEED</div>
        <div>LOS ANGELES · CA</div>
      </div>
    </div>

    {/* crosshair marker over zone 2 */}
    <div style={{position:'absolute', left:'34%', top:'52%', color:'var(--cyber)', opacity:0.9}}>
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="2" y="2" width="40" height="40" />
        <path d="M22 0v8M22 36v8M0 22h8M36 22h8" />
      </svg>
      <div style={{position:'absolute', top:-14, left:46, fontFamily:'var(--font-mono)', fontSize:9, letterSpacing:'0.15em', whiteSpace:'nowrap'}}>
        ZONE 2 · MOTION
      </div>
    </div>
  </>
);

Object.assign(window, {
  Mono, Kicker, LiveDot, ArrowBtn,
  IconCamera, IconBolt, IconSignal, IconShield, IconRadar, IconTrailer, IconAI, IconSun, IconLock, IconCrosshair,
  TopNav, Logo, TrailerScene, CommandOverlays, SceneAnnotations,
});
