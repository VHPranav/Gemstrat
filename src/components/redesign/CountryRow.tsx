import Image from 'next/image';
import Link from 'next/link';
import styles from './presence.module.css';

// The same five emblems, in the same order, as the gemstrat.com footer
const countries = [
  { code: 'IND', name: 'India', art: 'india', slug: 'india', anchor: 'mumbai' },
  { code: 'US', name: 'United States', art: 'new-york', slug: 'united-states', anchor: 'new-york' },
  { code: 'CN', name: 'Canada', art: 'toronto', slug: 'canada', anchor: 'toronto' },
  { code: 'ME', name: 'Middle East', art: 'dubai', slug: 'middle-east', anchor: 'dubai' },
  { code: 'AF', name: 'Africa', art: 'nairobi', slug: 'africa', anchor: 'nairobi' },
];

/** compact: a smaller row inside other content (the contact page), each emblem
    opening its region on the Global Presence page */
export default function CountryRow({ compact = false }: { compact?: boolean }) {
  return <nav className={`${styles.countries} ${compact ? styles.countriesCompact : ''}`} aria-label="Gemstrat by region" data-nav-light={compact ? undefined : true}>
    {countries.map(country => <Link key={country.code} href={compact ? `/our-global-presence#${country.anchor}` : `/locations/${country.slug}`} prefetch={false} aria-label={country.name}>
      <Image src={`/images/presence/icons/${country.art}.png`} alt="" width={160} height={210} />
      <span>{country.code}</span>
    </Link>)}
  </nav>;
}
