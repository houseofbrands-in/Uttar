import type {Metadata} from 'next';
import {Wave3Renderer} from '../../../lib/seo-wave3-renderer';
import {getWave3Page} from '../../../lib/seo-wave3-content';
const page=getWave3Page('ram-shalaka-hindi')!;
export const metadata:Metadata={title:page.title,description:page.desc,alternates:{canonical:'/ram-shalaka/prashnavali-hindi'},openGraph:{type:'article',title:page.title,description:page.desc,url:'/ram-shalaka/prashnavali-hindi',locale:page.lang==='hi'?'hi_IN':'en_IN',images:['/krishna.webp']}};
export default function SEOPage(){return <Wave3Renderer page={page}/>;}
