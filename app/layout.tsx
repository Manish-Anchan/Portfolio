import type { Metadata } from 'next';
import '@fontsource/geist-sans/latin-400.css';
import '@fontsource/geist-sans/latin-500.css';
import '@fontsource/geist-sans/latin-600.css';
import '@fontsource/geist-mono/latin-400.css';
import './style.css';

export const metadata: Metadata = {
  title: 'Maneesh Anchan B · AI Engineer',
  description: 'Selected work in speech synthesis, retrieval and agent tools by Maneesh Anchan B, an AI engineer in Mangaluru, India.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
