import type {Metadata} from 'next';
import Link from 'next/link';
import {questionTopics} from '../../lib/uttar-questions';
import './questions.css';

export const metadata:Metadata={
 title:'Life Questions & Answers — Relationships, Peace, Purpose | UTTAR',
 description:'Find thoughtful, practical answers to common questions about overthinking, relationships, anger, purpose and karma. Explore supporting Gita verses.',
 alternates:{canonical:'/questions'},
 openGraph:{title:'Life Questions & Answers | UTTAR',url:'/questions',images:['/krishna.webp']}
};
const categories=['Mind & emotions','Relationships','Purpose & karma'];
export default function QuestionsHub(){
 const url='https://getuttar.com/questions';
 const ld={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'UTTAR',item:'https://getuttar.com/'},{'@type':'ListItem',position:2,name:'Life questions',item:url}]};
 return <main className="uq-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,'\\u003c')}}/>
 <div className="uq-wrap"><nav className="uq-breadcrumb"><Link href="/">UTTAR</Link> / Life questions</nav>
 <header className="uq-hero"><p className="uq-kicker">REAL QUESTIONS · THOUGHTFUL ANSWERS</p><h1>Life questions, explored with care</h1><p>Start with a direct, practical answer, then explore a related spiritual perspective. UTTAR separates editorial guidance from the original Bhagavad Gita text and does not promise predictions or one-size-fits-all decisions.</p><Link className="uq-cta" href="/gita">Ask your own question →</Link></header>
 {categories.map(cat=><section className="uq-section" key={cat}><h2>{cat}</h2><div className="uq-grid">{questionTopics.filter(t=>t.category===cat).map(t=><article className="uq-card" key={t.slug}><h3><Link href={`/questions/${t.slug}`}>{t.title}</Link></h3><p>{t.answer[0]}</p><Link className="uq-arrow" href={`/questions/${t.slug}`}>Read the answer →</Link></article>)}</div></section>)}
 <aside className="uq-note">Questions involving abuse, personal safety or severe distress require particular care. These pages are general information and spiritual reflection, not professional medical, legal or relationship counseling.</aside>
 <footer className="uq-footer"><Link href="/gita/library">Original Gita verses</Link><Link href="/guidance">Gita guidance topics</Link><Link href="/ram-shalaka">Ram Shalaka</Link></footer>
 </div></main>
}
