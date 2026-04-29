import { marked } from 'marked';
import Link from 'next/link';
import { useState } from 'react';
import { getDb } from '../../lib/mongodb';
import styles from '../../styles/Post.module.css';

export async function getServerSideProps({ params }) {
  const db = await getDb();
  const post = await db.collection('posts').findOne({ slug: params.slug });
  if (!post) return { notFound: true };
  return {
    props: {
      title: post.title ?? null,
      challenge: post.challenge ?? null,
      description: post.description ?? null,
      solves: post.solves ?? null,
      content: post.content ?? null,
      html: marked(post.content),
    },
  };
}

export default function Post({ title, challenge, description, solves, content, html }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const match = content.match(/```[\w]*\n?([\s\S]*?)```/);
    const prompt = match ? match[1].trim() : content;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>← back</Link>
      </nav>
      <article className={styles.article}>
        <div className={styles.meta}>
          <span className={styles.tag}>prompt</span>
          <span className={styles.challenge}>{challenge}</span>
        </div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        <div className={styles.solves}>
          <span className={styles.solvesLabel}>What does this solve?</span>
          <span className={styles.solvesText}>{solves}</span>
        </div>
        <div className={styles.body} dangerouslySetInnerHTML={{ __html: html }} />
        <button className={styles.copyBtn} onClick={handleCopy}>
          {copied ? '✓ Copied' : 'Copy Prompt'}
        </button>
      </article>
    </div>
  );
}