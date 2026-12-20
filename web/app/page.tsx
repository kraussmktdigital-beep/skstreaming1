'use client';
import { useState } from 'react';

const copy = {
  pt: { nav:['Explorar','Ao vivo','Minha sala','Entrar'], hero:'Sua comunidade. Seu palco. Seu espaço.', sub:'Uma plataforma feita para aproximar criadores e comunidades.', live:'AO VIVO AGORA', rooms:'Salas em destaque', join:'Conhecer a plataforma', watch:'Assistir demonstração', footer:'SK STREAMING • Uma nova casa para quem cria.' },
  en: { nav:['Explore','Live','My room','Sign in'], hero:'Your community. Your stage. Your space.', sub:'A platform built to bring creators and communities closer.', live:'LIVE NOW', rooms:'Featured rooms', join:'Discover the platform', watch:'Watch demo', footer:'SK STREAMING • A new home for creators.' },
  es: { nav:['Explorar','En vivo','Mi sala','Entrar'], hero:'Tu comunidad. Tu escenario. Tu espacio.', sub:'Una plataforma creada para acercar a creadores y comunidades.', live:'EN VIVO', rooms:'Salas destacadas', join:'Conocer la plataforma', watch:'Ver demostración', footer:'SK STREAMING • Un nuevo hogar para creadores.' }
};
const creators = [
  {name:'NEXUS GAMING', category:'Games • Comunidade', viewers:'1,2 mil', color:'#1e78ff', initials:'NG'},
  {name:'LUNA LIVE', category:'Música • Conversa', viewers:'845', color:'#db4f9a', initials:'LL'},
  {name:'ARENA SK', category:'Esportes • Batalhas', viewers:'620', color:'#8c75ff', initials:'AS'}
];

export default function Home() {
  const [lang,setLang] = useState<'pt'|'en'|'es'>('pt');
  const [active,setActive] = useState(0);
  const t = copy[lang];
  return <main>
    <header className="topbar">
      <a className="brand" href="#"><span className="brandMark">SK</span><span>STREAMING</span></a>
      <nav>{t.nav.map((n,i)=><a key={n} href={i===0?'#explorar':i===1?'#ao-vivo':'#salas'}>{n}</a>)}</nav>
      <div className="actions"><select aria-label="Idioma" value={lang} onChange={e=>setLang(e.target.value as 'pt'|'en'|'es')}><option value="pt">PT</option><option value="en">EN</option><option value="es">ES</option></select><button className="login">{t.nav[3]}</button></div>
    </header>
    <section className="hero" id="explorar">
      <div className="heroGlow" />
      <div className="heroText"><div className="eyebrow"><span className="pulse"/> SK BUILDING · CREATOR COMMUNITY</div>
        <h1>{t.hero}</h1><p>{t.sub}</p>
        <div className="heroButtons"><a className="primary" href="#salas">{t.join}</a><a className="secondary" href="#ao-vivo">{t.watch}</a></div>
        <div className="stats"><div><b>03</b><span>IDIOMAS</span></div><div><b>∞</b><span>POSSIBILIDADES</span></div><div><b>01</b><span>ECOSSISTEMA</span></div></div>
      </div>
      <div className="heroVisual"><div className="orb"><div className="orbInner">SK</div></div><div className="orbit orbitOne"/><div className="orbit orbitTwo"/><div className="floatingTag">● CREATOR FIRST</div></div>
    </section>
    <section className="section" id="ao-vivo"><div className="sectionHead"><div><span className="eyebrow">{t.live}</span><h2>{t.rooms}</h2></div><span className="livePill">● LIVE</span></div>
      <div className="creatorGrid">{creators.map((c,i)=><article className={'creatorCard '+(active===i?'selected':'')} key={c.name} onClick={()=>setActive(i)}><div className="cover" style={{'--cover':c.color} as React.CSSProperties}><span className="coverInitials">{c.initials}</span><span className="liveBadge">● AO VIVO</span></div><div className="creatorInfo"><div><h3>{c.name}</h3><p>{c.category}</p></div><span className="viewers">◉ {c.viewers}</span></div></article>)}</div>
      <div className="roomPreview"><div><span className="eyebrow">MINHA SALA SK · PRÉVIA</span><h3>{creators[active].name}</h3><p>Uma sala com identidade própria, mantendo a navegação e os recursos essenciais da SK.</p></div><div className="roomSwatches"><i/><i/><i/><i/></div></div>
    </section>
    <section className="featureStrip" id="salas"><div><span>01</span><b>MINHA SALA SK</b><small>Personalização controlada</small></div><div><span>02</span><b>PRESENTES SK</b><small>Interações com a comunidade</small></div><div><span>03</span><b>COMUNIDADE SK</b><small>Conexões além da live</small></div><div><span>04</span><b>ESTÚDIO SK</b><small>Ferramentas para criadores</small></div></section>
    <footer>{t.footer}<span>skstreaming.com</span></footer>
  </main>;
}
