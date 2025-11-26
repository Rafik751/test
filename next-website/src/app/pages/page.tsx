import Link from 'next/link';
import { getPages } from '../../lib/content';

export default function PagesIndex() {
  const pages = getPages();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              الصفحات
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              تعرف على مزيد من المعلومات حول الموقع والشركة
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pages.map((page, index) => {
            const formatDate = (dateString: string) => {
              const date = new Date(dateString);
              return date.toLocaleDateString('ar-SA', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              });
            };

            return (
              <div
                key={page.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    <Link 
                      href={`/pages/${page.slug}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {page.title}
                    </Link>
                  </h3>
                  <div className="text-gray-400">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {page.content.replace(/[#*]/g, '').substring(0, 150)}...
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>بقلم {page.author}</span>
                  <time dateTime={page.date}>
                    {formatDate(page.date)}
                  </time>
                </div>

                <div className="mt-4">
                  <Link 
                    href={`/pages/${page.slug}`}
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    اقرأ المزيد ←
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {pages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد صفحات</h3>
            <p className="text-gray-600">لم يتم العثور على أي صفحات حالياً.</p>
          </div>
        )}
      </div>
    </div>
  );
}