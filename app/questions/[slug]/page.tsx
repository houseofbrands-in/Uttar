import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getQuestionTopic,questionTopics} from '../../../lib/uttar-questions';
import '../questions.css';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return questionTopics.map(t=>({slug:t.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const t=getQuestionTopic(slug);
 if(!t)return {title:'Question not found',robots:{index:false,follow:false}};
 const canonical=`/questions/${t.slug}`;
 return {title:`${t.title} | UTTAR`,description:t.description,alternates:{canonical},openGraph:{title:t.title,description:t.description,url:canonical,images:['/krishna.webp']},twitter:{card:'summary_large_image',title:t.title,description:t.description,images:['/krishna.webp']}};
}
export default async function QuestionPage({params}:Props){
 const {slug}=await params;const t=getQuestionTopic(slug);if(!t)notFound();
 const url=`https://getuttar.com/questions/${t.slug}`;
 const related=questionTopics.filter(other=>other.slug!==t.slug&&(other.category===t.category)).slice(0,3);
 const ld={'@context':'https://schema.org','@graph':[
  {'@type':'WebPage','@id':url,url,name:t.title,description:t.description,inLanguage:slug==='overthinking-in-hindi'?'hi':'en',isPartOf:{'@id':'https://getuttar.com/#website'}},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'UTTAR',item:'https://getuttar.com/'},{'@type':'ListItem',position:2,name:'Life questions',item:'https://getuttar.com/questions'},{'@type':'ListItem',position:3,name:t.title,item:url}]}
 ]};
 return <main className="uq-page" lang={slug==='overthinking-in-hindi'?'hi':'en'}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,'\\u003c')}}/>
 <div className="uq-wrap uq-article"><nav className="uq-breadcrumb"><Link href="/">UTTAR</Link> / <Link href="/questions">Life questions</Link> / {t.category}</nav>
 <header className="uq-hero"><p className="uq-kicker">{t.category.toUpperCase()} · UTTAR ANSWERS</p><h1>{t.title}</h1><p>{t.answer[0]}</p></header>
 <section className="uq-section"><h2>{slug==='overthinking-in-hindi'?'बात को समझें':'Understanding the question'}</h2><p>{t.answer[1]}</p></section>
 <section className="uq-section"><h2>{slug==='overthinking-in-hindi'?'आज क्या कर सकते हैं':'What you can do today'}</h2><ol className="uq-steps">{t.steps.map((step,i)=><li key={i}>{step}</li>)}</ol></section>
 <section className="uq-section uq-wisdom"><p className="uq-kicker">SPIRITUAL PERSPECTIVE · NOT A SCRIPTURE QUOTE</p><h2>{slug==='overthinking-in-hindi'?'गीता का दृष्टिकोण':'A perspective from the Bhagavad Gita'}</h2><p>{t.spiritual}</p><div className="uq-links">{t.verses.map(ref=><Link key={`${ref.chapter}-${ref.verse}`} href={`/gita/verse/${ref.chapter}/${ref.verse}${slug==='overthinking-in-hindi'?'?lang=hi':''}`}>Read Bhagavad Gita {ref.chapter}.{ref.verse} →</Link>)}</div><p className="uq-small">The original Sanskrit and its source translations are presented separately on verse pages. Interpretations vary by tradition.</p></section>
 <section className="uq-section"><h2>{slug==='overthinking-in-hindi'?'अक्सर पूछे जाने वाले सवाल':'Frequently asked questions'}</h2><div className="uq-faq">{t.faqs.map(f=><article key={f.question}><h3>{f.question}</h3><p>{f.answer}</p></article>)}</div></section>
 <section className="uq-ask"><p className="uq-kicker">ASK UTTAR</p><h2>{slug==='overthinking-in-hindi'?'आपका सवाल अलग हो सकता है':'Your situation may be different'}</h2><p>Explore your own question through UTTAR's guided Gita experience. The response is a perspective for reflection, not a guaranteed answer or replacement for human support.</p><Link className="uq-cta" href="/gita">Ask your question →</Link></section>
 <section className="uq-section"><h2>{slug==='overthinking-in-hindi'?'और सवाल':'Related questions'}</h2><div className="uq-grid">{related.map(r=><article className="uq-card" key={r.slug}><h3><Link href={`/questions/${r.slug}`}>{r.title}</Link></h3><p>{r.answer[0]}</p><Link className="uq-arrow" href={`/questions/${r.slug}`}>Explore answer →</Link></article>)}</div></section>
 <footer className="uq-footer"><Link href="/questions">All questions</Link><Link href="/guidance">More guidance</Link><Link href="/gita/library">Original Gita verses</Link></footer>
 <p className="uq-note">These pages provide general education and editorial spiritual reflection. If your situation involves violence, threats, urgent safety needs or severe distress, seek trusted local or professional assistance. No personal future outcome is promised.</p>
 </div></main>;
}
