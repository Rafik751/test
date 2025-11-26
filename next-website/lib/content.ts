import fs from 'fs';
import path from 'path';

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  image?: string;
  published: boolean;
}

export interface Page {
  id: number;
  title: string;
  slug: string;
  content: string;
  author: string;
  date: string;
  published: boolean;
}

export interface ContentData {
  posts: Post[];
  pages: Page[];
}

export function getContentData(): ContentData {
  try {
    const filePath = path.join(process.cwd(), 'data', 'content.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data: ContentData = JSON.parse(fileContents);
    return data;
  } catch (error) {
    console.error('Error reading content data:', error);
    return { posts: [], pages: [] };
  }
}

export function getPosts(): Post[] {
  const data = getContentData();
  return data.posts.filter(post => post.published);
}

export function getPostBySlug(slug: string): Post | null {
  const data = getContentData();
  return data.posts.find(post => post.slug === slug && post.published) || null;
}

export function getPages(): Page[] {
  const data = getContentData();
  return data.pages.filter(page => page.published);
}

export function getPageBySlug(slug: string): Page | null {
  const data = getContentData();
  return data.pages.find(page => page.slug === slug && page.published) || null;
}

export function getFeaturedPosts(count: number = 3): Post[] {
  return getPosts().slice(0, count);
}

export function getPostsByCategory(category: string): Post[] {
  return getPosts().filter(post => 
    post.category.toLowerCase() === category.toLowerCase()
  );
}

export function searchPosts(query: string): Post[] {
  const posts = getPosts();
  const searchTerm = query.toLowerCase();
  
  return posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm) ||
    post.excerpt.toLowerCase().includes(searchTerm) ||
    post.content.toLowerCase().includes(searchTerm) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
}