import React from 'react'
import Link from 'next/link'
import { ArrowRight, Clock, User } from 'lucide-react'

const FeaturedNews = () => {
  const newsItems = [
    {
      id: 1,
      title: 'Breakthrough Research in Renewable Energy',
      excerpt: 'University researchers develop revolutionary solar panel technology that increases efficiency by 40%.',
      author: 'Dr. Sarah Johnson',
      date: '2025-10-28',
      readTime: '3 min read',
      category: 'Research',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80'
    },
    {
      id: 2,
      title: 'New Medical Center Opens',
      excerpt: 'State-of-the-art medical facility provides advanced healthcare services to students and community.',
      author: 'University Communications',
      date: '2025-10-25',
      readTime: '2 min read',
      category: 'Campus',
      image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&q=80'
    },
    {
      id: 3,
      title: 'Student Innovation Award Winner',
      excerpt: 'Computer Science student wins national competition for AI-powered accessibility app.',
      author: 'Academic Affairs',
      date: '2025-10-22',
      readTime: '4 min read',
      category: 'Students',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80'
    }
  ]

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
        <Link
          href="/news"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
        >
          View All News
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-6">
        {newsItems.map((item, index) => (
          <article
            key={item.id}
            className={`group card-shadow bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 transition-all duration-300 ${
              index === 0 ? 'lg:flex' : ''
            }`}
          >
            {/* Image */}
            <div className={`${index === 0 ? 'lg:w-1/2' : 'w-full'} h-48 ${index === 0 ? 'lg:h-auto' : ''} bg-gray-200`}>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className={`p-6 ${index === 0 ? 'lg:w-1/2' : ''}`}>
              <div className="flex items-center space-x-2 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  {item.category}
                </span>
                <span className="text-sm text-gray-500">•</span>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-1" />
                  {item.readTime}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                <Link href={`/news/${item.id}`}>
                  {item.title}
                </Link>
              </h3>

              <p className="text-gray-600 mb-4 leading-relaxed">
                {item.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500">
                  <User className="h-4 w-4 mr-1" />
                  <span>{item.author}</span>
                </div>
                <time className="text-sm text-gray-500">
                  {formatDate(item.date)}
                </time>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter Signup */}
      <div className="mt-8 bg-primary-50 rounded-xl p-6 border border-primary-100">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-primary-900 mb-2">
            Stay Updated
          </h3>
          <p className="text-primary-700 mb-4">
            Subscribe to our newsletter for the latest university news and updates.
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-primary-200 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button className="px-6 py-2 bg-primary-600 text-white font-medium rounded-r-lg hover:bg-primary-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeaturedNews
