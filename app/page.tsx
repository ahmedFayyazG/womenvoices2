"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => <span aria-hidden className={diagonal ? "arrow diagonal" : "arrow"}>→</span>;
const sourceBase = "https://womenvoices.vercel.app";

const policies = [
  ["Women’s Empowerment", "Strengthening confidence, independence, and influence for women within their communities."],
  ["Community Voice", "Creating safe and accessible spaces for support, learning, and connection."],
  ["Equality & Inclusion", "Challenging inequality, social isolation, discrimination, and barriers to opportunity."],
  ["Education & Growth", "Supporting learning, mentoring, skills development, and community participation."],
  ["Health & Wellbeing", "Improving wellbeing through practical support, creative engagement, and connection."],
  ["Collective Strength", "Building collaboration, compassion, advocacy, and spaces where every woman’s voice matters."],
];

const news = [
  ["Story", "Community Voices", "Building Confidence Again"],
  ["Story", "Community Voices", "Learning and Independence"],
  ["Story", "Community Voices", "Healing Through Community"],
];

function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => { const fn = () => setStuck(scrollY > 65); addEventListener("scroll", fn, { passive: true }); fn(); return () => removeEventListener("scroll", fn); }, []);
  return <>
    <header className={`header ${stuck ? "is-stuck" : ""}`}>
      <div className="utility"><a href={sourceBase}>Women’s Voices</a><a href={`${sourceBase}/donate`}>Support Women’s Voices</a></div>
      <div className="nav-shell">
        <a className="brand" href="#top" aria-label="Women’s Voices home"><span className="brand-mark logo-mark"><Image src="/images/womens-voices-logo.png" alt="" width={1536} height={1024} priority/></span></a>
        <nav className="desktop-nav">
          {['About','Reports and Publications','Blogs','Upcoming Events','Donate'].map((item, i) => <div className="nav-item" key={item}><a href={i === 0 ? "#mission" : i === 1 ? "#research" : i === 2 ? "#latest" : i === 3 ? "#events" : `${sourceBase}/donate`}>{item}{i !== 3 && <span>⌄</span>}</a>{i !== 3 && <div className="dropdown"><a href={`${sourceBase}/about`}>About us</a><a href={`${sourceBase}/reports-publications`}>Reports & Publications</a><a href={`${sourceBase}/blogs`}>Blogs</a></div>}</div>)}
        </nav>
        <div className="nav-actions"><button onClick={() => setSearch(true)} aria-label="Search">⌕</button><button className="hamburger" onClick={() => setMenu(true)} aria-label="Open menu"><i/><i/></button></div>
      </div>
    </header>
    <div className={`search-panel ${search ? "open" : ""}`}><button onClick={() => setSearch(false)}>Close ×</button><label>Search Women’s Voices<input autoFocus={search} placeholder="What are you looking for?"/></label></div>
    <div className={`mobile-menu ${menu ? "open" : ""}`}><div className="mobile-top"><span>Women’s Voices</span><button onClick={() => setMenu(false)}>Close ×</button></div>{['About','Reports and Publications','Blogs','Upcoming Events','Donate'].map(x => <a key={x} onClick={() => setMenu(false)} href={x === "Donate" ? `${sourceBase}/donate` : "#mission"}>{x}<Arrow/></a>)}<div className="mobile-foot">Empowering women<br/>Manchester · Est. 2013</div></div>
  </>;
}

export default function Home() {
  const [cookie, setCookie] = useState(true);
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: .12 });
    els.forEach(e => obs.observe(e)); return () => obs.disconnect();
  }, []);
  return <main id="top">
    <Header/>
    <section className="hero">
      <div className="hero-title"><h1>Building stronger communities through women’s empowerment.</h1></div><Image className="botanical" src="/images/leaves.png" alt="" width={1024} height={1536} priority aria-hidden/>
      <div className="hero-media"><div className="hero-photo left"><Image className="hero-group-photo" src="/images/group.png" alt="Women’s Voices community group" fill priority sizes="(max-width: 800px) 100vw, 70vw"/></div><div className="hero-photo right"><Image className="hero-nadia-photo" src="/images/Nadia.png" alt="Nadia from Women’s Voices" fill priority sizes="30vw"/></div><div className="hero-card"><p>Women’s Voices creates safe spaces for growth, healing, learning, leadership, and opportunity.</p><a href="#mission">Read More <Arrow/></a></div></div>
    </section>

    <section id="mission" className="mission reveal"><p>Women’s Voices works alongside women from diverse ethnic, migrant, refugee, and underserved communities who face isolation, inequality, language barriers, and social exclusion.</p><a href={`${sourceBase}/about`}>About Us <Arrow/></a></section>

    <section id="latest" className="latest section-pad"><div className="section-head reveal"><div><span className="eyebrow">Stories</span><h2>Community<br/>Voices</h2></div><p>Stories of confidence, independence, friendship, support, and belonging.</p></div><div className="latest-grid reveal"><div className="news-list">{news.map(([type,date,title]) => <a className="news-row" href={`${sourceBase}/stories`} key={title}><div><span>{type}</span><time>{date}</time></div><h3>{title}</h3><Arrow/></a>)}</div><a className="latest-image" href={`${sourceBase}/blogs`}><Image src="/images/community-voices-illustration.png" alt="Women’s voices illustration" fill sizes="50vw"/><span>Read community stories <Arrow/></span></a></div></section>

    <section id="priorities" className="policies section-pad"><div className="section-head reveal"><div><span className="eyebrow">Our Values</span><h2>What Guides Us</h2></div><p>Our work is rooted in empowerment, equality, inclusion, wellbeing, education, and collective strength.</p></div><div className="policy-grid">{policies.map(([title,desc],i)=><a className="policy-card reveal" href="#research" style={{transitionDelay:`${i%3*90}ms`}} key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p><Arrow/></a>)}</div></section>

    <section id="research" className="flagship"><div className="flagship-inner"><div className="section-head dark reveal"><div><span className="eyebrow">Our Creed</span><h2>Safe Spaces<br/>For Every Voice</h2></div><p>Women’s Voices strengthens the voice, confidence, and influence of women within their communities.</p></div><div className="flagship-list reveal"><a href={`${sourceBase}/about`}><span>01</span><div><h3>Support, Learning, and Connection</h3><p>We work alongside Black, Asian, minority ethnic, refugee, asylum-seeking, and migrant women to create safe and accessible spaces.</p></div><Arrow diagonal/></a><a href={`${sourceBase}/about`}><span>02</span><div><h3>Confidence, Leadership, and Opportunity</h3><p>Our work encourages resilience, independence, leadership, and community participation by supporting women to develop skills and opportunities.</p></div><Arrow diagonal/></a></div></div></section>

    <section id="events" className="events section-pad"><div className="section-head reveal"><div><span className="eyebrow">Upcoming Events</span><h2>Community<br/>Activities</h2></div><p>Community updates, events, workshops, and opportunities from Women’s Voices.</p></div><div className="event-grid reveal"><a className="event-card" href={`${sourceBase}/events`}><Image src="/images/wv-community.jpg" alt="Women’s Voices community gathering" fill sizes="50vw"/><div><span>Community stories</span><h3>Community cooking — sharing food, culture, and friendship</h3><b>View event <Arrow/></b></div></a><a className="event-card" href={`${sourceBase}/events`}><Image src="/images/wv-hero-right.jpg" alt="Women’s Voices community workshop" fill sizes="50vw"/><div><span>Community activities</span><h3>Women’s leadership programme — building confidence and skills</h3><b>View event <Arrow/></b></div></a></div></section>

    <section className="subscribe reveal"><div><span className="eyebrow">Stay Connected</span><h2>Newsletter</h2></div><div><p>Community updates, events, workshops, and opportunities from Women’s Voices.</p><a href={`${sourceBase}/blogs`}>Subscribe to Newsletter <Arrow/></a></div></section>

    <footer><div className="footer-brand"><span className="brand-mark logo-mark"><Image src="/images/womens-voices-logo.png" alt="Women’s Voices CIC" width={1536} height={1024}/></span></div><div className="footer-grid"><p>Women’s Voices empowers women from refugee, asylum-seeking, migrant, and minoritised communities through wellbeing support, education, advocacy, and leadership development.</p><div><a href={`${sourceBase}/about`}>About us</a><a href={`${sourceBase}/reports-publications`}>Reports & Publications</a><a href={`${sourceBase}/blogs`}>Blogs</a><a href={`${sourceBase}/events`}>Upcoming Events</a></div><div className="socials"><a href={`${sourceBase}/donate`}>Donate</a><a href={sourceBase}>womenvoices.vercel.app</a><a>Manchester</a><a>Est. 2013</a></div></div><div className="copyright">© 2026 Women’s Voices <span>Empowering women · Manchester</span></div></footer>
    {cookie && <div className="cookie"><p>We use cookies for analytics and to improve your site experience.</p><div><button onClick={()=>setCookie(false)}>Accept</button><button onClick={()=>setCookie(false)}>Reject</button></div></div>}
  </main>;
}
