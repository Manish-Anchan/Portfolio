import type { Metadata } from 'next';
import '@fontsource/geist-sans/latin-400.css';
import '@fontsource/geist-sans/latin-500.css';
import '@fontsource/geist-sans/latin-600.css';
import '@fontsource/geist-mono/latin-400.css';
import './style.css';

const site = 'https://maneesh-anchan.vercel.app/';
const title = 'Maneesh Anchan B | AI Engineering Portfolio';
const description = 'Explore my AI agents, document search and speech projects through interactive architecture diagrams, case studies and retrieval benchmarks.';
const image = new URL('portfolio-card.png', site).href;

export const metadata: Metadata = {
  title: 'Maneesh Anchan B · AI Engineer',
  description,
  openGraph: {
    type: 'website', url: site, title, description,
    images: [{url: image, width: 1200, height: 630, type: 'image/png',
      alt: 'Maneesh Anchan B, AI Engineer. An agent uses tools and search to produce an answer.'}],
  },
  twitter: {card: 'summary_large_image', title, description, images: [image]},
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="light" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:`try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.remove('light')}catch{}`}}/></head>
    <body>{children}</body></html>;
}
