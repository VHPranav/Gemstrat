import Image from 'next/image';
import Link from 'next/link';
import styles from './presence.module.css';

// The same five emblems, in the same order, as the gemstrat.com footer
const countries = [
  { code: 'IND', name: 'India', art: 'india', slug: 'india' },
  { code: 'US', name: 'United States', art: 'new-york', slug: 'united-states' },
  { code: 'CN', name: 'Canada', art: 'toronto', slug: 'canada' },
  { code: 'ME', name: 'Middle East', art: 'dubai', slug: 'middle-east' },
  { code: 'AF', name: 'Africa', art: 'nairobi', slug: 'africa' },
];

export default function CountryRow() {
  return <nav className={styles.countries} aria-label="Gemstrat by region" data-nav-light>
    {countries.map(country => <Link key={country.code} href={`/locations/${country.slug}`} prefetch={false} aria-label={country.name}>
      <Image src={`/images/presence/icons/${country.art}.png`} alt="" width={160} height={210} />
      <span>{country.code}</span>
    </Link>)}
  </nav>;
}
