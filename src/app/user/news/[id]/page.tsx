'use client';

import { useParams } from 'next/navigation';
import { newsData } from '@/data/news';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function NewsArticle() {
  const params = useParams();
  const id = Number(params.id);
  const article = newsData[id];

  if (!article) return (
    <div>
      <Header />
      <h2>Article not found</h2>
      <Footer />
    </div>
  );

  return (
    <div className="container">
      <Header />
      <h2>{article.title}</h2>
      <img src={article.image} alt={article.title} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
      <p>{article.content}</p>
      <p>Author: {article.author}</p>
      <p>Category: {article.category}</p>
      <Footer />
    </div>
  );
}
