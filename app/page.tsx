import Link from "next/link";
import { ArrowRight, CheckCircle2, Cloud, Code2, Cpu, Database, Gauge, Headphones, Layers3, LockKeyhole, Server, Settings2, ShieldCheck, Sparkles, Workflow } from "lucide-react";

const services = [
  { icon: Code2, title: "Software Engineering", text: "Modern web applications, APIs, integrations and scalable software solutions built around business outcomes." },
  { icon: Server, title: "IT Infrastructure", text: "Linux administration, servers, storage, virtualization, networking and reliable enterprise infrastructure." },
  { icon: Cloud, title: "Cloud Solutions", text: "Cloud adoption, migration, architecture, cost optimization and resilient cloud infrastructure." },
  { icon: Workflow, title: "DevOps & Automation", text: "CI/CD, infrastructure automation, configuration management, monitoring and operational efficiency." },
  { icon: ShieldCheck, title: "Security & Reliability", text: "Hardening, access controls, patching, monitoring, backup readiness and reliability practices." },
  { icon: Layers3, title: "Enterprise IT Solutions", text: "Technology roadmaps, modernization, managed services and practical solutions for growing organizations." }
];

const industries = ["Technology & Startups","Healthcare","Banking & Finance","Education","Manufacturing","Retail & E-commerce","Real Estate","Professional Services"];

export default function Home() {
  return <main>
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="container flex h-18 items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-white font-black">E</div>
          <div><div className="text-lg font-extrabold tracking-tight">TechEnjaz</div><div className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-500">Software Solutions</div></div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
          <Link href="#services" className="hover:text-blue-600">Services</Link><Link href="#about" className="hover:text-blue-600">About</Link><Link href="#industries" className="hover:text-blue-600">Industries</Link><Link href="#contact" className="hover:text-blue-600">Contact</Link>
        </nav>
        <Link href="#contact" className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700">Let's Talk</Link>
      </div>
    </header>

    <section className="grid-bg overflow-hidden border-b border-slate-100">
      <div className="container grid min-h-[650px] items-center gap-12 py-20 lg:grid-cols-[1.08fr_.92fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700"><Sparkles size={15}/> DIGITAL ENGINEERING & IT SOLUTIONS</div>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.04] tracking-[-.04em] sm:text-6xl lg:text-7xl">Engineering Technology.<br/><span className="gradient-text">Enabling Growth.</span></h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">TechEnjaz helps businesses build, modernize, secure and scale technology with practical expertise across software engineering, IT infrastructure, cloud, DevOps, automation and enterprise IT.</p>
          <div className="mt-9 flex flex-wrap gap-4"><Link href="#contact" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 font-bold text-white hover:bg-slate-800">Start a Conversation <ArrowRight size={18}/></Link><Link href="#services" className="rounded-full border border-slate-300 px-6 py-3.5 font-bold hover:bg-white">Explore Services</Link></div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-slate-600">{["Business-focused","Scalable by design","Reliability first"].map(x=><span key={x} className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-blue-600"/>{x}</span>)}</div>
        </div>
        <div className="relative">
          <div className="shadow-soft rounded-[32px] border border-slate-200 bg-white p-6">
            <div className="rounded-2xl bg-slate-950 p-7 text-white">
              <div className="mb-10 flex items-center justify-between"><span className="text-sm font-bold">TECHNOLOGY OPERATIONS</span><span className="h-3 w-3 rounded-full bg-emerald-400"/></div>
              <div className="grid grid-cols-2 gap-4">
                {[["Software","Engineering",Code2],["Cloud","Infrastructure",Cloud],["Automation","DevOps",Workflow],["Security","Reliability",LockKeyhole]].map(([a,b,I])=><div key={String(a)} className="rounded-2xl border border-white/10 bg-white/5 p-5"><I size={22}/><div className="mt-6 text-xs text-slate-400">{a}</div><div className="font-bold">{b}</div></div>)}
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-5"><div className="flex justify-between text-sm"><span>Operational maturity</span><span>Optimized</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[86%] rounded-full bg-cyan-400"/></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="services" className="py-24"><div className="container">
      <div className="max-w-2xl"><div className="text-sm font-extrabold uppercase tracking-[.2em] text-blue-600">What we do</div><h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Technology that works for your business.</h2><p className="mt-5 text-lg leading-8 text-slate-600">From infrastructure foundations to modern applications, we connect engineering decisions with measurable business value.</p></div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(({icon:Icon,title,text})=><div key={title} className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600"><Icon size={23}/></div><h3 className="mt-7 text-xl font-extrabold">{title}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p><div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600">Learn more <ArrowRight size={15}/></div></div>)}</div>
    </div></section>

    <section id="about" className="bg-slate-950 py-24 text-white"><div className="container grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
      <div><div className="text-sm font-extrabold uppercase tracking-[.2em] text-cyan-300">Why TechEnjaz</div><h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Complex technology. Practical solutions.</h2><p className="mt-6 text-lg leading-8 text-slate-300">We turn complex technology challenges into secure, scalable and business-focused solutions designed to improve performance, strengthen reliability and accelerate growth.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">{[
        [Gauge,"Performance","Engineer systems for speed, efficiency and predictable operations."],[ShieldCheck,"Reliability","Build resilient environments with monitoring, backup and operational discipline."],[Settings2,"Automation","Reduce repetitive work and standardize delivery with automation."],[Headphones,"Partnership","Work as an extension of your team with clear communication and ownership."]
      ].map(([I,t,d])=><div key={String(t)} className="rounded-3xl border border-white/10 bg-white/5 p-6"><I size={23} className="text-cyan-300"/><h3 className="mt-5 font-extrabold text-lg">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{d}</p></div>)}</div>
    </div></section>

    <section id="industries" className="py-24"><div className="container"><div className="text-center"><div className="text-sm font-extrabold uppercase tracking-[.2em] text-blue-600">Industries</div><h2 className="mt-3 text-4xl font-black tracking-tight">Built for modern organizations.</h2><p className="mx-auto mt-5 max-w-2xl text-slate-600">Flexible technology capabilities that adapt to the needs, scale and operating models of different industries.</p></div><div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map((x,i)=><div key={x} className="rounded-2xl border border-slate-200 p-5 font-bold transition hover:border-blue-300 hover:bg-blue-50"><span className="mr-3 text-xs text-blue-600">0{i+1}</span>{x}</div>)}</div></div></section>

    <section className="bg-blue-600 py-20 text-white"><div className="container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><h2 className="text-4xl font-black tracking-tight">Ready to modernize your technology?</h2><p className="mt-3 max-w-2xl text-blue-100">Tell us what you're building, fixing or scaling. We'll help turn the challenge into a practical technology plan.</p></div><Link href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-extrabold text-blue-700">Request a Consultation <ArrowRight size={18}/></Link></div></section>

    <section id="contact" className="py-24"><div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><div className="text-sm font-extrabold uppercase tracking-[.2em] text-blue-600">Contact</div><h2 className="mt-3 text-4xl font-black tracking-tight">Let's build what comes next.</h2><p className="mt-5 leading-7 text-slate-600">For partnerships, technology projects, infrastructure support or general enquiries, send us a message.</p><div className="mt-8 space-y-4 text-sm text-slate-600"><div><b className="text-slate-900">Email</b><br/>info@techenjaz.com</div><div><b className="text-slate-900">Website</b><br/>techenjaz.com</div><div><b className="text-slate-900">Service model</b><br/>India • Remote • Project & Managed Services</div></div></div>
      <form action="https://formsubmit.co/info@techenjaz.com" method="POST" className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
        <input type="hidden" name="_subject" value="New enquiry from TechEnjaz website"/><input type="hidden" name="_captcha" value="false"/><input type="hidden" name="_template" value="table"/>
        <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold">Name<input required name="name" className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3.5 font-normal outline-none focus:border-blue-500" placeholder="Your name"/></label><label className="text-sm font-bold">Email<input required type="email" name="email" className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3.5 font-normal outline-none focus:border-blue-500" placeholder="you@company.com"/></label><label className="text-sm font-bold sm:col-span-2">Company<input name="company" className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3.5 font-normal outline-none focus:border-blue-500" placeholder="Company name"/></label><label className="text-sm font-bold sm:col-span-2">How can we help?<textarea required name="message" rows={5} className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3.5 font-normal outline-none focus:border-blue-500" placeholder="Tell us about your project or requirement..."/></label></div>
        <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 font-bold text-white hover:bg-slate-800">Send Enquiry <ArrowRight size={17}/></button><p className="mt-3 text-xs text-slate-500">By submitting, you agree to be contacted about your enquiry.</p>
      </form>
    </div></section>

    <footer className="border-t border-slate-200 bg-slate-50"><div className="container grid gap-8 py-12 md:grid-cols-[1fr_auto] md:items-center"><div><div className="font-black text-xl">TechEnjaz</div><p className="mt-2 text-sm text-slate-500">Digital Engineering & IT Solutions</p></div><div className="flex flex-wrap gap-5 text-sm font-semibold text-slate-600"><Link href="#services">Services</Link><Link href="#about">About</Link><Link href="#contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div><div className="container border-t border-slate-200 py-5 text-xs text-slate-500">© {new Date().getFullYear()} TechEnjaz Software Solutions. All rights reserved.</div></footer>
  </main>;
}