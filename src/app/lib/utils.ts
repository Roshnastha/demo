// utils.ts

/**
 * Format a date string into a more readable form
 * Example: "2026-01-01T10:00:00Z" => "Jan 1, 2026"
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Truncate a string to a specific length and add "..." if too long
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Generate a random unique ID (for new posts or temporary usage)
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Filter news by category
 */
import { NewsArticleType } from '@/data/news';
export function filterNewsByCategory(news: NewsArticleType[], category: string): NewsArticleType[] {
  return news.filter(article => article.category.toLowerCase() === category.toLowerCase());
}

/**
 * Search news by keyword in title or excerpt
 */
export function searchNews(news: NewsArticleType[], keyword: string): NewsArticleType[] {
  const lowerKeyword = keyword.toLowerCase();
  return news.filter(article =>
    article.title.toLowerCase().includes(lowerKeyword) ||
    article.excerpt.toLowerCase().includes(lowerKeyword)
  );
}
