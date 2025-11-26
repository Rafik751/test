'use client';

import React, { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Page } from '../../../lib/content';

interface PageViewProps {
  params: {
    slug: string;
  };
}

const PageView: React.FC<PageViewProps> = ({ params }) => {
  const [page, setPage] = useState<Page | null>(null);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const response = await fetch('/api/pages');
        const pages: Page[] = await response.json();
        const currentPage = pages.find(p => p.slug === params.slug);
        
        if (!currentPage) {
          notFound();
        }
        
        setPage(currentPage);
      } catch (error) {
        console.error('Error fetching page:', error);
      }
    };

    fetchPage();
  }, [params.slug]);

  if (!page) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الصفحة...</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <ol className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500">
              <li><Link href="/" className="hover:text-blue-600">الرئيسية</Link></li>
              <li><span>/</span></li>
              <li><Link href="/pages" className="hover:text-blue-600">الصفحات</Link></li>
              <li><span>/</span></li>
              <li className="text-gray-900">{page.title}</li>
            </ol>
          </nav>

          {/* Page Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {page.title}
          </h1>

          {/* Page Meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                {page.author.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{page.author}</p>
                <p className="text-sm text-gray-500">
                  تم التحديث في {formatDate(page.date)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-lg shadow-sm p-8">
          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-blue-600 prose-strong:text-gray-900">
            <div 
              className="page-content"
              dangerouslySetInnerHTML={{ 
                __html: page.content
                  .replace(/\n\n/g, '</p><p>')
                  .replace(/^/, '<p>')
                  .replace(/$/, '</p>')
                  .replace(/<p>\s*<\/p>/g, '')
                  .replace(/# (.+)/g, '<h1 class="text-3xl font-bold text-gray-900 mb-6">$1</h1>')
                  .replace(/## (.+)/g, '<h2 class="text-2xl font-bold text-gray-900 mb-4">$1</h2>')
                  .replace(/### (.+)/g, '<h3 class="text-xl font-bold text-gray-900 mb-3">$1</h3>')
                  .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>')
                  .replace(/\*(.+?)\*/g, '<em>$1</em>')
                  .replace(/`(.+?)`/g, '<code class="bg-gray-100 px-2 py-1 rounded text-sm">$1</code>')
                  .replace(/^(-|\*) (.+)/gm, '<li class="mr-6">$2</li>')
                  .replace(/^---$/gm, '<hr class="my-8 border-gray-200">')
                  .replace(/(<li.*?<\/li>)/gs, '<ul class="list-disc list-outside mr-6 mb-4 space-y-1">$1</ul>')
                  .replace(/^\[(.+?)\]\((.+?)\)/gm, '<a href="$2" class="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">$1</a>')
              }}
            />
          </div>
        </article>

        {/* Back to Pages */}
        <div className="text-center mt-12">
          <Link 
            href="/pages"
            className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <svg className="ml-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0L3.586 12l2.707-2.707a1 1 0 011.414 1.414L6.414 11l1.707 1.707a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            العودة للصفحات
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PageView;