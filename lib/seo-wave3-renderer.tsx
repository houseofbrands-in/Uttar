import Link from 'next/link';
import { getVerse } from './gita';
import './seo-wave3.css';
export type Wave3Page = { slug:string; route:string; lang:'en'|'hi'; title:string; desc:string; h1:string; intro:string[]; sections:[string,string[]][]; refs:number[][]; links:[string,string][]; faqs:[string,string][] };
const origin='https://getuttar.com';
export function Wave3Renderer({page:p}:{page:Wave3Page}){
 const canonical=origin+'/'+p.route;
 const breadcrumbs={ '@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
  {'@type':'ListItem',position:1,name:'UTTAR',item:origin+'/'},
  {'@type':'ListItem',position:2,name:p.route.startsWith('ram-shalaka')?'Ram Shalaka':'Gita Library',item:origin+(p.route.startsWith('ram-shalaka')?'/ram-shalaka':'/gita/library')},
  {'@type':'ListItem',position:3,name:p.h1,item:canonical}]};
 return <main className="w3" lang={p.lang}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbs).replace(/</g,'\\u003c')}}/><div className="w3-inner"><nav className="w3-bread"><Link href="/">UTTAR</Link><span>/</span><Link href={p.route.startsWith('ram-shalaka')?'/ram-shalaka':'/gita/library'}>{p.route.startsWith('ram-shalaka')?'Ram Shalaka':'Gita Library'}</Link></nav>
 <header className="w3-hero"><span className="w3-kicker">UTTAR · {p.lang==='hi'?'मूल शास्त्र के साथ अध्ययन':'ORIGINAL TEXT & CONTEXT'}</span><h1>{p.h1}</h1>{p.intro.map((s,i)=><p key={i}>{s}</p>)}<Link className="w3-cta" href={p.route.startsWith('ram-shalaka')?'/ram-shalaka':'/gita/library'}>{p.lang==='hi'?'मूल पाठ और अनुभव देखें':'Explore the original experience'} →</Link></header>
 {p.sections.map(([title,paras],i)=><section className="w3-section" key={title}><h2>{i+1}. {title}</h2>{paras.map((para,j)=><p key={j}>{para}</p>)}</section>)}
 {p.refs.length>0&&<section className="w3-section"><h2>{p.lang==='hi'?'मूल भगवद्गीता श्लोक पढ़ें':'Read the original Bhagavad Gita verses'}</h2><p>{p.lang==='hi'?'नीचे दिए लिंक से मूल संस्कृत और स्रोत हिन्दी अर्थ पढ़ें।':'Open these original Sanskrit verses with their source English and Hindi translations. These translations are not rewritten on this page.'}</p><div className="w3-refgrid">{p.refs.map(([c,v])=>{const item=getVerse(c,v);return <article key={`${c}.${v}`} className="w3-ref"><b>{p.lang==='hi'?'भगवद्गीता':'Bhagavad Gita'} {c}.{v}</b><p>{item?(p.lang==='hi'?item.translation.hi:item.translation.en).slice(0,160)+'…':''}</p><Link href={`/gita/verse/${c}/${v}${p.lang==='hi'?'?lang=hi':''}`}>{p.lang==='hi'?'मूल श्लोक पढ़ें':'Read source verse'} →</Link></article>})}</div></section>}
 <section className="w3-section"><h2>{p.lang==='hi'?'संबंधित पृष्ठ':'Continue exploring'}</h2><div className="w3-links">{p.links.map(([href,label])=><Link key={href} href={href}>{label} →</Link>)}</div></section>
 <section className="w3-section"><h2>{p.lang==='hi'?'अक्सर पूछे जाने वाले सवाल':'Frequently asked questions'}</h2>{p.faqs.map(([q,a])=><article key={q} className="w3-faq"><h3>{q}</h3><p>{a}</p></article>)}</section>
 <footer className="w3-foot">{p.lang==='hi'?'यह सामग्री अध्ययन और चिंतन के लिए है। किसी महत्वपूर्ण निर्णय या जोखिम के लिए विश्वसनीय मानवीय सलाह लें।':'Editorial commentary is for study and reflection, not predictions or professional advice.'} <Link href="/">UTTAR</Link></footer></div></main>;
}
