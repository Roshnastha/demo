'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NewsCard } from '@/components/NewsCard';
import { newsData } from '@/data/news';
import { useState } from 'react';
import FloatingAddButton from '../components/FloatingAddButton';
import { useRouter } from 'next/navigation';

export default function PublisherDashboard() {
  const [news, setNews] = useState(Object.values(newsData));
  const router = useRouter();

  const handleEdit = (id: number) => router.push(`/publisher/news/edit/${id}`);
  const handleDelete = (id: number) => setNews(news.filter(n => n.id !== id));

  return (
    <ProtectedRoute allowedRoles={['publisher']}>
      <Header />
      <div className="container">
        <h2>Publisher Dashboard</h2>
        {news.map(n => (
          <NewsCard
            key={n.id}
            id={n.id}
            title={n.title}
            category={n.category}
            author={n.author}
            publishedAt={n.publishedAt}
            image={n.image}
            isPublisher
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
      <FloatingAddButton />
      <Footer />
    </ProtectedRoute>
  );
}
