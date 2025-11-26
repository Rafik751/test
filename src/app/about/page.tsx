import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | My Static Site',
  description: 'Learn more about our mission and story',
}

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h1 className="heading-1 text-center mb-8">About Us</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-large mb-6">
              Welcome to our modern static website! This site is built with Next.js, 
              styled with Tailwind CSS, and deployed on Cloudflare Pages for optimal 
              performance and reliability.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="card">
                <h3 className="heading-3 mb-4">Our Mission</h3>
                <p className="text-gray-600">
                  We believe in creating fast, accessible, and beautiful web experiences 
                  that work great on all devices and respect user privacy.
                </p>
              </div>
              
              <div className="card">
                <h3 className="heading-3 mb-4">Our Technology</h3>
                <p className="text-gray-600">
                  Built with modern web technologies including Next.js, React, TypeScript, 
                  and Tailwind CSS for optimal performance and developer experience.
                </p>
              </div>
            </div>
            
            <div className="mt-12">
              <h3 className="heading-2 mb-6">Why Static Sites?</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Lightning Fast:</strong> Static files load instantly from CDN</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Secure:</strong> No server-side vulnerabilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Scalable:</strong> Handle any amount of traffic</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Cost Effective:</strong> Minimal hosting costs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}