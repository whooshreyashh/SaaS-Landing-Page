import { motion } from 'motion/react'
import { 
  ChevronRight, Search, Sparkles, Paperclip, 
  Reply, Forward, Archive, Trash2, MoreHorizontal,
  Menu
} from 'lucide-react'
import { useState } from 'react'

const AppleLogo = () => (
  <svg viewBox="0 0 384 512" className="w-4 h-4 fill-current">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
)

const LogoMark = () => (
  <svg viewBox="0 0 256 256" className="w-8 h-8 fill-white">
    <path d="M 0 128 C 70.692 128 128 185.308 128 256 L 64 256 C 64 220.654 35.346 192 0 192 Z M 256 192 C 220.654 192 192 220.654 192 256 L 128 256 C 128 185.308 185.308 128 256 128 Z M 128 0 C 128 70.692 70.692 128 0 128 L 0 64 C 35.346 64 64 35.346 64 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z" />
  </svg>
)

const AppleButton = ({ label = "Download Aura", full = false }) => (
  <motion.a
    href="#"
    className={`group inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-medium text-sm px-5 py-3 transition-all hover:bg-white/90 active:scale-[0.98] ${full ? 'w-full' : ''}`}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <AppleLogo />
    {label}
    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
  </motion.a>
)

const SectionEyebrow = ({ label, tag }: { label: string; tag?: string }) => (
  <div className="flex items-center gap-2">
    <span className="w-1.5 h-1.5 rounded-full bg-white" />
    <span className="text-white/70 text-sm font-medium">{label}</span>
    {tag && (
      <span className="px-2 py-0.5 rounded-full border border-white/10 text-white/50 text-xs">
        {tag}
      </span>
    )}
  </div>
)

export default function Aura() {
  const [yearly, setYearly] = useState(false)

  const menuItems = ['Solutions', 'Pricing', 'Blog', 'Documentation', 'Careers']
  const macMenu = ['File', 'Edit', 'View', 'Go', 'Window', 'Help']
  
  const messages = [
    { name: 'Linear', subject: 'Weekly product digest', preview: 'Your team shipped 23 issues this week...', time: '9:41 AM', unread: true, active: true },
    { name: 'Sophia Chen', subject: 'Re: Q3 roadmap review', preview: 'Thanks for sending the deck over. I had a few thoughts...', time: '8:12 AM', unread: true, active: false },
    { name: 'Figma', subject: 'Marcus commented on your file', preview: 'Love the new direction on the landing hero.', time: 'Yesterday', unread: false, active: false },
    { name: 'Stripe', subject: 'Payout of $12,480.00 sent', preview: 'Your payout is on its way to your bank...', time: 'Yesterday', unread: false, active: false },
    { name: 'Vercel', subject: 'Deployment ready for aura-web', preview: 'Preview is live at aura-web-g3f.vercel.app', time: 'Mon', unread: false, active: false },
    { name: 'GitHub', subject: '[aura/core] PR #482 approved', preview: 'david-lim approved your pull request.', time: 'Mon', unread: false, active: false },
  ]

  const logos = ['Linear', 'Vercel', 'Figma', 'Stripe', 'Ramp', 'Notion', 'Loom', 'Arc']

  const gradientStyle = {
    backgroundImage: 'linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #00d2ff 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%)',
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0c0c] text-white">
      {/* SVG Filters */}
      <svg className="absolute w-0 h-0">
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
        </filter>
      </svg>
      <svg className="absolute w-0 h-0">
        <filter id="c3-noise-pricing">
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" stitchTiles="stitch" />
          <feComponentTransfer><feFuncA type="linear" slope="0.075" /></feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="overlay" />
        </filter>
      </svg>

      {/* Background Video */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover pointer-events-none">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Guide Lines */}
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-[calc(50%+36rem)] w-px bg-white/10 z-[5]" />
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 translate-x-[calc(-50%+36rem)] w-px bg-white/10 z-[5]" />

      {/* Main Content */}
      <div className="relative z-10">
        {/* Navbar */}
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between"
        >
          <LogoMark />
          
          <div className="hidden md:flex gap-8">
            {menuItems.map((item, i) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                className="text-white/70 text-sm font-medium hover:text-white transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="hidden md:block">
            <AppleButton />
          </div>

          <button className="md:hidden w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
            <Menu className="w-5 h-5 text-white/70" />
          </button>
        </motion.nav>

        {/* Hero */}
        <section className="pt-16 md:pt-28 pb-20 text-center flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-7xl font-semibold tracking-tight leading-[0.9]"
          >
            <div>Your email.</div>
            <div className="animate-shiny" style={gradientStyle}>Revitalized</div>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 text-white/60 max-w-md text-base leading-[1.5]"
          >
            Aura is the premier inbox platform for the current era. It leverages powerful AI to organize, prioritize, and refine your messages into total clarity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <AppleButton />
            <span className="text-xs text-white/40">Download for Intel / Apple Silicon</span>
          </motion.div>
        </section>

        {/* MacOS Menu Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="w-full h-10 bg-black/40 backdrop-blur-md border-t border-b border-white/10"
        >
          <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <AppleLogo />
              <span className="font-bold text-white">Aura</span>
              {macMenu.map((item, i) => (
                <span key={item} className={`text-white/60 hover:text-white transition-colors cursor-default ${i > 2 ? 'hidden sm:inline' : ''} ${i > 3 ? 'hidden md:inline' : ''}`}>
                  {item}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3 text-white/40">
              <Search className="w-3.5 h-3.5" />
              <span>Wed May 6 1:09 PM</span>
            </div>
          </div>
        </motion.div>
                {/* Inbox Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="max-w-6xl mx-auto px-6 py-16 md:py-24"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl">
            {/* Title Bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-xs text-white/50 ml-2">Aura — Inbox</span>
            </div>

            {/* Body */}
            <div className="grid grid-cols-12 h-[520px]">
              {/* Sidebar */}
              <div className="col-span-3 border-r border-white/5 bg-black/30 p-4 flex flex-col gap-1">
                <button className="flex items-center gap-2 rounded-lg bg-white text-black text-xs font-semibold px-3 py-2 w-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  Compose with Aura
                </button>
                
                <div className="mt-4 space-y-1">
                  {['Inbox', 'Starred', 'Sent', 'Drafts', 'Archive', 'Trash'].map((item, i) => {
                    const counts = [12, 3, null, 2, null, null]
                    const isActive = i === 0
                    return (
                      <div key={item} className={`flex items-center justify-between px-3 py-1.5 rounded-md text-sm ${isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5'}`}>
                        <span>{item}</span>
                        {counts[i] !== null && <span className="text-xs opacity-60">{counts[i]}</span>}
                      </div>
                    )
                  })}
                </div>

                <div className="mt-6 pt-4 border-t border-white/5">
                  <p className="text-[10px] uppercase tracking-widest text-white/30 mb-2">Labels</p>
                  <div className="flex gap-3">
                    {['#00d2ff', '#A4F4FD', '#f59e0b', '#10b981'].map((color) => (
                      <div key={color} className="flex items-center gap-1.5 text-xs text-white/50">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                      </div>
                    ))}
                    <span className="text-xs text-white/40 ml-1">Work</span>
                  </div>
                </div>
              </div>

              {/* Message List */}
              <div className="col-span-4 border-r border-white/5 flex flex-col">
                <div className="p-3 border-b border-white/5 flex items-center gap-2">
                  <Search className="w-4 h-4 text-white/30" />
                  <span className="text-sm text-white/30">Search mail</span>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {messages.map((msg, i) => (
                    <div key={i} className={`px-3 py-2.5 border-b border-white/5 hover:bg-white/5 cursor-pointer ${msg.active ? 'bg-white/5' : ''}`}>
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-sm font-medium ${msg.unread ? 'text-white' : 'text-white/60'}`}>
                              {msg.name}
                            </span>
                            {msg.unread && <span className="w-1.5 h-1.5 rounded-full bg-brand" style={{ backgroundColor: '#3D81E3' }} />}
                          </div>
                          <p className={`text-sm truncate ${msg.unread ? 'text-white/90' : 'text-white/60'}`}>
                            {msg.subject}
                          </p>
                          <p className="text-xs text-white/40 truncate">{msg.preview}</p>
                        </div>
                        <span className="text-xs text-white/30 whitespace-nowrap ml-2">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reader */}
              <div className="col-span-5 flex flex-col">
                <div className="p-2 border-b border-white/5 flex items-center gap-1">
                  {[Reply, Forward, Archive, Trash2].map((Icon, i) => (
                    <button key={i} className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-white/50" />
                    </button>
                  ))}
                  <MoreHorizontal className="w-4 h-4 text-white/30 ml-auto" />
                </div>

                <div className="flex-1 p-4 overflow-y-auto">
                  <h3 className="text-lg font-semibold">Weekly product digest</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0B2551] flex items-center justify-center text-xs font-bold">
                      L
                    </div>
                    <span className="text-sm text-white/80">Linear</span>
                    <span className="text-xs text-white/30">· to me · 9:41 AM</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/50">Work</span>
                  </div>

                  <div className="mt-4 liquid-glass rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-[#A4F4FD]" />
                      <span className="text-sm font-semibold text-[#A4F4FD]">Summary by Aura</span>
                    </div>
                    <p className="text-sm text-white/70">Your team closed 23 issues, merged 14 PRs, and shipped 2 features. Top contributor: Marcus. No action needed.</p>
                  </div>

                  <div className="mt-4 space-y-3 text-sm text-white/70 leading-relaxed">
                    <p>Hi team,</p>
                    <p>Here is your weekly digest of everything happening across your projects. This was a strong week with significant progress on the Q3 roadmap.</p>
                    <p>Twenty-three issues were closed, fourteen pull requests were merged, and two customer-facing features went out. The velocity trend continues to climb.</p>
                    <p>Let me know if you would like a deeper breakdown by project or contributor.</p>
                    <p className="text-white/50">— The Linear team</p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-sm text-white/50 border border-white/10 rounded-lg px-3 py-2 w-fit">
                    <Paperclip className="w-3.5 h-3.5" />
                    digest-may-6.pdf
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Triage */}
        <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <SectionEyebrow label="Triage" tag="AI-native" />
              <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
                Clear your inbox <br />in a single pass.
              </h2>
              <p className="mt-6 text-white/60 text-base leading-[1.6] max-w-md">
                Aura reads every message, understands intent, and routes the noise away from the signal. Focus on what moves your day forward — the rest handles itself.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Auto-categorize', 'Snooze for later', 'Silent newsletters', 'One-tap unsubscribe'].map((chip) => (
                  <span key={chip} className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="liquid-glass rounded-2xl p-5"
            >
              <p className="text-sm text-white/40 mb-4">Today · 42 messages triaged</p>
              <div className="space-y-3">
                {[
                  { label: 'Priority (4)', color: '#ffffff', items: ['Sophia Chen — Q3 review', 'David Lim — contract signoff'] },
                  { label: 'Follow-up (7)', color: '#e5e5e5', items: ['Marcus — design review', 'Figma — comment thread'] },
                  { label: 'Updates (18)', color: '#a3a3a3', items: ['Vercel — deploy ready', 'GitHub — PR #482 merged'] },
                  { label: 'Archived (13)', color: '#525252', items: ['Stripe payout · Newsletter · Receipts'] },
                ].map((group) => (
                  <div key={group.label} className="liquid-glass rounded-lg p-3">
                    <p className="text-xs font-medium mb-1.5" style={{ color: group.color }}>{group.label}</p>
                    <div className="space-y-0.5 text-xs text-white/50">
                      {group.items.map((item) => (
                        <div key={item}>{item}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Logo Cloud */}
        <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <p className="text-center text-xs uppercase tracking-widest text-white/40">Trusted by the world's most thoughtful teams</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 mt-10">
            {logos.map((logo, i) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                className="text-sm font-semibold tracking-tight text-white/50 hover:text-white text-center transition-colors"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 border-t border-white/10">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "Aura gave our leadership team four hours of their week back. It reads like email from the future.", name: "Parker Wilf", role: "Group Product Manager", company: "MERCURY" },
              { quote: "The command palette alone has changed how I process messages. I can't imagine going back to a traditional client.", name: "Andrew von Rosenbach", role: "Senior Engineering Program Manager", company: "COHERE" },
              { quote: "Triage that actually understands context. Our team stopped dreading Monday morning inboxes.", name: "Mathies Christensen", role: "Engineering Manager", company: "LUNAR" },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="liquid-glass rounded-2xl p-6"
              >
                <blockquote className="text-sm text-white/80 leading-[1.6]">"{testimonial.quote}"</blockquote>
                <figcaption className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-white/50">{testimonial.role}</p>
                  <p className="text-xs text-white font-semibold tracking-wide uppercase mt-0.5">{testimonial.company}</p>
                </figcaption>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="c3-pricing-section">
          <div className="c3-watermark-container">
            <div className="c3-watermark-main" style={{ filter: 'url(#c3-noise-pricing)' }}>
              <span className="c3-watermark-line-1">Your email.</span>
              <span className="c3-watermark-line-2">Revitalized</span>
            </div>
          </div>

          <div className="c3-grid">
            {[
              { tier: 'Free', price: '$0', desc: 'For creators taking their first steps with Forma.', features: ['Up to 3 projects in the cloud', 'Image export up to 1080p', 'Basic editing tools', 'Free templates and icons', 'Access via web and mobile app'] },
              { tier: 'Standard', price: yearly ? '$99,99/y' : '$9,99/m', desc: 'For freelancers and small teams who need more freedom and flexibility.', features: ['Up to 50 projects in the cloud', 'Export up to 4K', 'Advanced editing toolkit', 'Team collaboration (up to 5 members)', 'Access to premium template library'], pro: false },
              { tier: 'Pro', price: yearly ? '$199,99/y' : '$19,99/m', desc: 'For studios, agencies, and professional creators working with brands.', features: ['Unlimited projects', 'Export up to 8K + animations', 'AI-powered content generation tools', 'Unlimited team members', 'Brand customization'], pro: true },
            ].map((plan, i) => (
              <div key={i} className={`c3-card ${plan.pro ? 'c3-card-pro' : ''}`}>
                <div className="c3-tier-small">{plan.tier}</div>
                <div className="c3-tier-large">{plan.price}</div>
                <div className="c3-desc">{plan.desc}</div>
                <ul className="c3-list">
                  {plan.features.map((f, j) => (
                    <li key={j}>
                      <span className="c3-check">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="c3-btn">Choose Plan</button>
              </div>
            ))}
          </div>

          <div className="c3-toggle-wrap">
            <span className="text-sm text-white/50">Yearly</span>
            <button 
              className={`c3-toggle ${yearly ? 'active' : ''}`}
              onClick={() => setYearly(!yearly)}
            >
              <div className="c3-toggle-knob" />
            </button>
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 md:py-24 text-center"
          >
            <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ background: 'radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.15), transparent 70%)' }} />
            
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02] relative z-10">
              <div>Close the tabs.</div>
              <div>Open your day.</div>
            </h2>
            
            <p className="mt-6 text-white/60 max-w-md mx-auto text-sm leading-[1.6] relative z-10">
              Join thousands of builders, founders, and operators who treat email like a tool — not an obligation.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10">
              <AppleButton />
              <a href="#" className="rounded-full border border-white/15 text-white text-sm font-medium px-5 py-3 hover:bg-white/5 transition-colors flex items-center gap-2">
                Talk to sales
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  )
}