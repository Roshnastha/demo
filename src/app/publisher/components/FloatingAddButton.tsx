'use client';

import { useRouter } from 'next/navigation';

export default function FloatingAddButton() {
  const router = useRouter();
  return (
    <div className="floating-add-btn" onClick={() => router.push('/publisher/news/add')}>
      +
    </div>
  );
}
