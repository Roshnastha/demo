'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NewsCard } from '@/components/NewsCard';
import { newsData } from '@/data/news';

export default function UserDashboard() {
  return (
    <ProtectedRoute allowedRoles={['user']}>
      <Header />
      <div className="container">
        <h2>User Dashboard</h2>
        {Object.values(newsData).map(news => (
          <NewsCard
            key={news.id}
            id={news.id}
            title={news.title}
            category={news.category}
            author={news.author}
            publishedAt={news.publishedAt}
            image={news.image}
          />
        ))}
      </div>
      <Footer />
    </ProtectedRoute>
  );
}
