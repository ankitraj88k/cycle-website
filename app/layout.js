import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource-variable/inter';
import './style.css';
import { store } from './store';

export const metadata = {
  title: 'Shivam Cycle Store | New Cycles in Aurai, Muzaffarpur',
  description: store.description,
  openGraph: { title: store.name, description: store.description, type: 'website' },
};

export default function RootLayout({ children }) {
  const business = {
    '@context': 'https://schema.org', '@type': 'BikeStore',
    name: store.name, description: store.description,
    address: { '@type': 'PostalAddress', ...store.address },
    ...(store.phone ? { telephone: store.phone } : {}),
  };
  return <html lang="en-IN"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} />
    {children}
  </body></html>;
}
