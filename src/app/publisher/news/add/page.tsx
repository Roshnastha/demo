'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function AddNews() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [image, setImage] = useState('');

  const handleAdd = () => {
    alert('News added (mock)');
    router.push('/publisher/dashboard');
  };

  return (
    <ProtectedRoute allowedRoles={['publisher']}>
      <Header />
      <div className="container">
        <h2>Add News</h2>
        <div style={{ marginBottom: '12px' }}>
          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div style={{ marginBottom: '12px' }}>
          <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        </div>
        <div style={{ marginBottom: '12px' }}>
          <input placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} />
        </div>
        <div style={{ marginBottom: '12px' }}>
          <input placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} />
        </div>
        <button className="btn" onClick={handleAdd}>Add News</button>
      </div>
      <Footer />
    </ProtectedRoute>
  );
}
