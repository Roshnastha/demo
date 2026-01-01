'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { newsData } from '@/data/news';

export default function EditNewsPage() {
  const params = useParams();
  const router = useRouter();
  const articleId = params.id as string;

  const article = newsData[articleId as keyof typeof newsData];

  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setExcerpt(article.excerpt);
      setContent(article.content);
      setCategory(article.category);
      setTags(article.tags.join(', '));
      setImage(article.image);
    }
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-bold">Article not found.</p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedPost = {
      ...article,
      title,
      excerpt,
      content,
      category,
      tags: tags.split(',').map(tag => tag.trim()),
      image,
    };

    console.log('Updated Post:', updatedPost);
    alert('Post updated successfully! (Check console log)');

    // Redirect to publisher dashboard
    router.push('/publisher/dashboard');
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <h1 className="text-3xl font-bold mb-6">Edit Post</h1>
      <p className="text-muted-foreground mb-8">Update the details of your news post below.</p>

      <Card className="max-w-3xl mx-auto">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Enter news title"
                required
              />
            </div>

            <div>
              <Label htmlFor="excerpt">Excerpt</Label>
              <Textarea
                id="excerpt"
                value={excerpt}
                onChange={e => setExcerpt(e.target.value)}
                placeholder="Enter short excerpt"
                required
              />
            </div>

            <div>
              <Label htmlFor="content">Content (HTML allowed)</Label>
              <Textarea
                id="content"
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Enter full news content"
                rows={10}
                required
              />
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={category}
                onChange={e => setCategory(e.target.value)}
                placeholder="e.g., Technology, Politics"
                required
              />
            </div>

            <div>
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input
                id="tags"
                value={tags}
                onChange={e => setTags(e.target.value)}
                placeholder="e.g., AI, Healthcare"
              />
            </div>

            <div>
              <Label htmlFor="image">Image URL</Label>
              <Input
                id="image"
                value={image}
                onChange={e => setImage(e.target.value)}
                placeholder="Enter image URL"
              />
            </div>

            <Button type="submit" className="mt-4">
              Update Post
            </Button>
          </form>
        </Ca
