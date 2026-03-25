import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const features = [
  {
    title: 'Index Network',
    description:
      'Facilitates rich functionality: state-proofs, search, publishing, mempool querying, AI, media transcoding, config storage. Index providers are standardized so users can switch any time.',
  },
  {
    title: 'Enshittification-proof',
    description:
      'Unlike Web 2.0 that is deteriorating before our eyes, no one is in charge of Acuity. It can be extended by anyone in any way they want. APIs are permanent.',
  },
  {
    title: 'IPFS',
    description:
      'Content is published via IPFS and pinned by index providers. IPFS hashes of content revisions are emitted to the event log.',
  },
  {
    title: 'Massive Scalability',
    description:
      'Native content chains built on Polkadot with minimal state provides highest transaction throughput possible.',
  },
  {
    title: 'Real Neutrality',
    description:
      'Anyone can develop their own filter bubble or algorithm.',
  },
  {
    title: 'No Debasement',
    description:
      'To prevent debasement and the associated downward price pressure ACU will only be listed on decentralized exchanges, starting with Hydration.',
  },
];

function Feature({ title, description }: { title: string; description: string }) {
  return (
    <div className={styles.featureItem}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={siteConfig.title}
      description="An on-chain CMS designed to replace the Web. Built with Polkadot."
    >
      <main>
        <section className={styles.heroSection}>
          <div className="container">
            <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
            <p className={styles.heroDefinition}>
              <b>/əˈkjuːɪti/</b>, noun: Acuteness of vision or perception. The
              ability to hear, see, or think accurately and clearly.
            </p>
            <div className={styles.heroLogoContainer}>
              <img
                src="/img/acuity-logo.svg"
                alt="Acuity logo"
                width={200}
                height={200}
                className={styles.acuityLogoSpin}
              />
            </div>
            <p className={styles.heroTagline}>
              Acuity is an on-chain CMS designed to replace the Web.
            </p>
            <p className={styles.heroTagline}>Built with Polkadot.</p>
            <div className={styles.heroButtons}>
              <Link
                className="button button--primary button--lg"
                to="/docs/getting-started/introduction"
              >
                Get Started
              </Link>
              <Link
                className="button button--secondary button--lg"
                href="https://chains.acuity.network/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore Chain
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.featuresSection}>
          <div className="container">
            <div className={styles.featuresGrid}>
              {features.map((feature) => (
                <Feature
                  key={feature.title}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
