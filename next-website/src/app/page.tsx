import Link from 'next/link';
import { getFeaturedPosts } from '../lib/content';
import ArticleCard from '../components/ArticleCard';

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in">
              مرحباً بك في موقعي
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 slide-up">
              مكان لمشاركة أفكاري وتجاربتي معكم
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/blog"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
              >
                تصفح المقالات
              </Link>
              <Link 
                href="/about"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                تعرف علي أكثر
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              المقالات المميزة
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              اكتشف أحدث المقالات والأفكار التي أشاركها معكم
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPosts.map((post, index) => (
              <div 
                key={post.id}
                className={`animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <ArticleCard post={post} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link 
              href="/blog"
              className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              عرض جميع المقالات
              <svg className="mr-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                عني
              </h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                مرحباً، أنا مالك هذا الموقع. أشارك هنا أفكاري وتجربتي في مختلف المواضيع المتعلقة بالتكنولوجيا وإدارة المحتوى والتسويق الرقمي.
              </p>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                هذا الموقع مبني بأحدث التقنيات ويتميز بالأداء السريع والبساطة في الاستخدام. هدفنا هو تقديم محتوى مفيد يساعد في تطوير أعمالكم ومشاريعكم.
              </p>
              <Link 
                href="/about"
                className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                اقرأ المزيد
                <svg className="mr-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white text-center">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">خبراتنا</h3>
                <ul className="text-right space-y-2">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full ml-3"></span>
                    تطوير المواقع الإلكترونية
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full ml-3"></span>
                    إدارة المحتوى الرقمي
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full ml-3"></span>
                    التسويق الرقمي
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full ml-3"></span>
                    استشارات تقنية
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">مقال منجز</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">1000+</div>
              <div className="text-gray-600">زائر شهرياً</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">معدل الرضا</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
