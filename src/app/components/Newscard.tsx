'use client';

import { useRouter } from 'next/navigation';

interface NewsCardProps {
  id: number;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  image: string;
  isPublisher?: boolean;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
}

export const NewsCard = ({ id, title, category, author, publishedAt, image, isPublisher, onEdit, onDelete }: NewsCardProps) => {
  const router = useRouter();

  return (
    <div className="card">
      <img src={image} alt={title} onClick={() => router.push(`/news/${id}`)} />
      <div className="card-content">
        <span className="badge">{category}</span>
        <h4>{title}</h4>
        <div className="meta">{author} • {publishedAt}</div>
        {isPublisher && (
          <div>
            <button className="btn" onClick={() => onEdit?.(id)}>Edit</button>
            <button className="btn-destructive" onClick={() => onDelete?.(id)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};
