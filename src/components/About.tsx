export default function About() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-2 mb-6">Modern Web Development</h2>
            <p className="text-large mb-6">
              This website demonstrates the power of modern static site generation. 
              Built with Next.js 14's App Router, styled with Tailwind CSS, and deployed 
              on Cloudflare Pages for optimal performance.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Server-side rendering with static generation</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Automatic code splitting and optimization</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Built-in TypeScript support</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                <span className="text-gray-700">SEO and performance optimization</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/about" className="btn-primary">
                Learn More
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View Source
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">99+</div>
                  <div className="text-primary-100">Performance Score</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">0</div>
                  <div className="text-primary-100">Server Issues</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">100%</div>
                  <div className="text-primary-100">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">∞</div>
                  <div className="text-primary-100">Scalability</div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-200 rounded-full opacity-60"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-200 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  )
}