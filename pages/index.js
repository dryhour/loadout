import Link from 'next/link';
import { getDb } from '../lib/mongodb';
import styles from '../styles/Home.module.css';

export async function getServerSideProps() {
  const db = await getDb();
  const posts = await db.collection('posts').find({}).sort({ layoutorder: 1 }).toArray();
  return {
    props: {
      posts: posts.map(p => ({
        slug: p.slug,
        title: p.title,
        description: p.description,
        challenge: p.challenge,
      })),
    },
  };
}

export default function Home({ posts }) {
  return (
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <span className={styles.logo}>The Loadout</span>
      </nav>

      <div className={styles.hero}>
        <h1 className={styles.title}>AI Prompts</h1>
        <p className={styles.description}>
          Contains 6 AI tools that solve different problems. Each tool has a unique prompt that can be used to generate content, answer questions, or perform tasks. The prompts are designed to be easy to use and can be customized to fit your needs.
        </p>
      </div>

      <div className={styles.grid}>
        {posts.map((post, i) => (
          <Link href={`/posts/${post.slug}`} key={post.slug} className={`${styles.card} ${i === 0 ? styles.featured : ''}`}>
            <span className={styles.tag}>{i === 0 ? 'top prompt' : 'prompt'}</span>
            <h3>{post.title}</h3>
            <p className={styles.cardDescription}>{post.description}</p>
            <div className={styles.cardFooter}>
              <span className={styles.date}>{post.challenge}</span>
              <span className={styles.readBtn}>View ↗</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}