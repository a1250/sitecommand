// SiteCommand — Lead / quote form artboard

const LeadForm = ({ standalone = true }) => (
  <div className={`sc ${standalone?'sc-grain':''}`} style={{padding: standalone?'72px 56px':'0', position:'relative'}}>
    <div style={{display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:48}}>
      {/* LEFT — context */}
      <div style={{display:'flex', flexDirection:'column', justifyContent:'space-between', paddingRight:24}}>
        <div>
          {standalone && <Kicker tone="orange" style={{marginBottom:16}}>Project Intake</Kicker>}
          {standalone && (
            <h2 style={{fontSize:54, lineHeight:0.98, letterSpacing:'-0.03em'}}>
              Secure your site. Track your project. <span style={{color:'var(--cyber)'}}>Get a quote.</span>
            </h2>
          )}
          <p style={{fontSize:17, color:'var(--fog)', marginTop: standalone?22:0, lineHeight:1.55, maxWidth:480}}>
            Tell us what you need to monitor, where the site is located, and whether you are looking to rent or purchase.
          </p>
        </div>

        <div style={{display:'flex', flexDirection:'column', gap:14, marginTop:48}}>
          <ContactLine icon={<IconRadar size={20} />} label="Email" value="contact@sitecommand.la" />
          <ContactLine icon={<IconBolt size={20} />} label="Phone" value="Call to speak with a specialist" />
          <ContactLine icon={<IconShield size={20} />} label="Service Area" value="Los Angeles · Greater LA County" />
        </div>

        <div style={{display:'flex', gap:10, marginTop:32, paddingTop:24, borderTop:'1px solid var(--line)'}}>
          <span className="sc-tag">Los Angeles</span>
          <span className="sc-tag">Site Coverage</span>
          <span className="sc-tag">Rent or Buy</span>
        </div>
      </div>

      {/* RIGHT — form */}
      <div className="sc-card" style={{padding:'40px', position:'relative', background:'linear-gradient(180deg, var(--graphite) 0%, var(--asphalt-2) 100%)'}}>
        <div className="reg-corners">
          <span /><span /><span /><span />
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:28, paddingBottom:16, borderBottom:'1px solid var(--line)'}}>
          <Mono style={{fontSize:11, color:'var(--cyber)', letterSpacing:'0.22em'}}>QUOTE REQUEST · RENT OR BUY</Mono>
          <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.22em'}}>10 FIELDS</Mono>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:18}}>
          <Field label="Full Name" placeholder="" />
          <Field label="Company" placeholder="" />
          <Field label="Phone" placeholder="" />
          <Field label="Email" placeholder="" />
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:18, marginTop:18}}>
          <Field label="Site Location" placeholder="Address or ZIP" />
          <Field label="Number of Trailers" placeholder="1" />
        </div>

        <div style={{marginTop:18}}>
          <label className="sc-label">Interested In</label>
          <div style={{display:'flex', gap:8}}>
            {[
              {l:'Rent', active:true, sub:'Project-based'},
              {l:'Buy', sub:'Own outright'},
              {l:'Not sure', sub:'Tell us about the site'},
            ].map((o,i)=>(
              <button key={i} style={{
                flex:1, padding:'14px 16px', textAlign:'left',
                background: o.active?'rgba(255,106,26,0.08)':'rgba(255,255,255,0.02)',
                border: o.active?'1px solid var(--cyber)':'1px solid var(--line-strong)',
                color: 'var(--white)',
                cursor:'pointer', borderRadius:2,
                display:'flex', flexDirection:'column', gap:6,
              }}>
                <span style={{fontFamily:'var(--font-display)', fontSize:16, color: o.active?'var(--cyber)':'var(--white)'}}>{o.l}</span>
                <Mono style={{fontSize:9, color:'var(--concrete)', letterSpacing:'0.18em'}}>{o.sub.toUpperCase()}</Mono>
              </button>
            ))}
          </div>
        </div>

        <div style={{marginTop:18}}>
          <label className="sc-label">Project Type</label>
          <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:8}}>
            {[
              {l:'Construction', active:true},
              {l:'Infrastructure'},
              {l:'Parking'},
              {l:'Real Estate'},
              {l:'Municipal'},
              {l:'Logistics'},
              {l:'Events'},
              {l:'Other'},
            ].map((o,i)=>(
              <button key={i} style={{
                padding:'12px 10px',
                background: o.active?'rgba(255,106,26,0.1)':'rgba(255,255,255,0.02)',
                border: o.active?'1px solid var(--cyber)':'1px solid var(--line-strong)',
                color: o.active?'var(--cyber)':'var(--bone)',
                fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.18em',
                textTransform:'uppercase', cursor:'pointer', borderRadius:2,
              }}>{o.l}</button>
            ))}
          </div>
        </div>

        <div style={{marginTop:18}}>
          <Field label="Project Timeline" placeholder="e.g. starts in 4 weeks · 6 month project" />
        </div>

        <div style={{marginTop:18}}>
          <label className="sc-label">Message (optional)</label>
          <textarea className="sc-input" rows={3} placeholder="Perimeter notes, access constraints, existing power, etc." style={{resize:'vertical', minHeight:80, fontFamily:'var(--font-body)'}} />
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:32, paddingTop:24, borderTop:'1px solid var(--line)', gap:12}}>
          <Mono style={{fontSize:10, color:'var(--concrete)', letterSpacing:'0.18em'}}>
            A SPECIALIST WILL FOLLOW UP<br/>
            <span style={{color:'var(--live)'}}>● NOW SERVING LA</span>
          </Mono>
          <div style={{display:'flex', gap:8}}>
            <ArrowBtn label="Call Now" ghost />
            <ArrowBtn label="WhatsApp" ghost />
            <ArrowBtn label="Request Quote" primary lg />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Field = ({ label, placeholder, defaultValue }) => (
  <div>
    <label className="sc-label">{label}</label>
    <input className="sc-input" placeholder={placeholder} defaultValue={defaultValue} />
  </div>
);

const ContactLine = ({ icon, label, value }) => (
  <div style={{display:'flex', alignItems:'center', gap:14, padding:'14px 18px', border:'1px solid var(--line)', background:'rgba(255,255,255,0.015)'}}>
    <div style={{color:'var(--cyber)'}}>{icon}</div>
    <div style={{display:'flex', flexDirection:'column', gap:2}}>
      <Mono style={{fontSize:9, color:'var(--concrete)', letterSpacing:'0.2em'}}>{label.toUpperCase()}</Mono>
      <div style={{fontFamily:'var(--font-display)', fontSize:15, color:'var(--white)'}}>{value}</div>
    </div>
  </div>
);

window.LeadForm = LeadForm;
window.Field = Field;
window.ContactLine = ContactLine;
