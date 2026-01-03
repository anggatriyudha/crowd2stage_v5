'use client'

import { useState } from 'react'
import Link from 'next/link'

// Mock merchandise data
const merchandiseCategories = [
  {
    id: 1,
    name: 'K-pop Concert Merch',
    event: 'K-pop Valentine Concert Jakarta',
    items: [
      { id: 1, name: 'Official Concert T-Shirt', price: 35, image: '👕', preOrders: 234 },
      { id: 2, name: 'Light Stick', price: 45, image: '🔦', preOrders: 189 },
      { id: 3, name: 'Photo Card Set', price: 25, image: '📸', preOrders: 156 },
      { id: 4, name: 'Concert Hoodie', price: 65, image: '🧥', preOrders: 98 }
    ]
  },
  {
    id: 2,
    name: 'Tech Conference Merch',
    event: 'AI & Blockchain Summit Singapore',
    items: [
      { id: 5, name: 'Tech Summit Laptop Bag', price: 55, image: '💼', preOrders: 87 },
      { id: 6, name: 'AI Conference Mug', price: 20, image: '☕', preOrders: 145 },
      { id: 7, name: 'Blockchain T-Shirt', price: 30, image: '👕', preOrders: 76 },
      { id: 8, name: 'Tech Sticker Pack', price: 15, image: '🏷️', preOrders: 203 }
    ]
  }
]

const featuredPartners = [
  {
    id: 1,
    name: 'Live Nation Asia',
    logo: '🎪',
    specialties: ['International Tours', 'Stadium Concerts', 'Festival Production'],
    experience: '25+ years',
    recentEvents: ['BTS World Tour', 'Coldplay Asia Tour', 'Ultra Music Festival']
  },
  {
    id: 2,
    name: 'AEG Presents Asia',
    logo: '🎵',
    specialties: ['Artist Management', 'Venue Operations', 'Brand Partnerships'],
    experience: '20+ years',
    recentEvents: ['Taylor Swift Eras Tour', 'Ed Sheeran Asia Tour', 'Coachella']
  },
  {
    id: 3,
    name: 'IME Singapore',
    logo: '🌟',
    specialties: ['K-pop Concerts', 'Asian Artists', 'Cultural Events'],
    experience: '15+ years',
    recentEvents: ['BLACKPINK World Tour', 'IU Concert', 'NewJeans Fan Meeting']
  }
]

export default function MerchandisePage() {
  const [activeTab, setActiveTab] = useState('merchandise')
  const [cart, setCart] = useState<{[key: number]: number}>({})

  const addToCart = (itemId: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }))
  }

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0)
  }

  return (
    <main className="min-h-screen p-4 sm:p-8 bg-gray-50">
      <div className="container">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline font-medium">← Back to Home</Link>
        </div>
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Crowd2Stage Marketplace</h1>
            <p className="text-gray-600">Merchandise & International Promoter Network</p>
          </div>
          {getTotalItems() > 0 && (
            <div className="bg-blue-500 text-white px-4 py-2 rounded-lg">
              🛒 Cart ({getTotalItems()})
            </div>
          )}
        </div>

        <div className="mb-6">
          <nav className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => setActiveTab('merchandise')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'merchandise' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 shadow border'
              }`}
            >
              🛍️ Event Merchandise
            </button>
            <button
              onClick={() => setActiveTab('partners')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'partners' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 shadow border'
              }`}
            >
              🤝 Promoter Partners
            </button>
            <button
              onClick={() => setActiveTab('revenue')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'revenue' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 shadow border'
              }`}
            >
              💰 Revenue Streams
            </button>
          </nav>
        </div>

        {activeTab === 'merchandise' && (
          <div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl mb-8 border border-purple-200">
              <h2 className="text-xl font-semibold mb-3 text-gray-900">🎯 Pre-Order Merchandise</h2>
              <p className="text-gray-700 mb-4">
                Secure exclusive event merchandise before the event! Pre-orders help us gauge demand and offer better pricing.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-600">1,247</div>
                  <div className="text-sm text-gray-600">Total Pre-Orders</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">$45,680</div>
                  <div className="text-sm text-gray-600">Merchandise Revenue</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">15-30%</div>
                  <div className="text-sm text-gray-600">Savings vs Venue</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">48hrs</div>
                  <div className="text-sm text-gray-600">Delivery After Event</div>
                </div>
              </div>
            </div>

            {merchandiseCategories.map(category => (
              <div key={category.id} className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
                  <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    {category.event}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.items.map(item => (
                    <div key={item.id} className="card hover:shadow-lg transition-all">
                      <div className="text-center mb-4">
                        <div className="text-6xl mb-3">{item.image}</div>
                        <h4 className="font-semibold text-gray-900 mb-2">{item.name}</h4>
                        <div className="text-2xl font-bold text-blue-600 mb-2">${item.price}</div>
                        <div className="text-sm text-gray-600 mb-4">
                          {item.preOrders} pre-orders
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Pre-order Progress</span>
                          <span>{Math.min(Math.round((item.preOrders / 200) * 100), 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                            style={{ width: `${Math.min((item.preOrders / 200) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => addToCart(item.id)}
                        className="btn btn-primary w-full"
                      >
                        Pre-Order Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'partners' && (
          <div>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl mb-8 border border-blue-200">
              <h2 className="text-xl font-semibold mb-3 text-gray-900">🌍 International Promoter Network</h2>
              <p className="text-gray-700 mb-4">
                ASU partners with world-class promoters to bring international and local artists to your city based on aggregated demand.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">12+</div>
                  <div className="text-sm text-gray-600">Global Partners</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">500+</div>
                  <div className="text-sm text-gray-600">Artists Network</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">25+</div>
                  <div className="text-sm text-gray-600">Countries Covered</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredPartners.map(partner => (
                <div key={partner.id} className="card border-l-4 border-blue-500">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="text-4xl mr-4">{partner.logo}</div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{partner.name}</h3>
                        <p className="text-gray-600">{partner.experience} in the industry</p>
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      Active Partner
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-gray-900">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {partner.specialties.map(specialty => (
                        <span key={specialty} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-gray-900">Recent Major Events:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {partner.recentEvents.map(event => (
                        <li key={event} className="flex items-center">
                          <span className="mr-2">🎤</span>
                          {event}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button className="btn btn-primary flex-1">
                      Request Partnership
                    </button>
                    <button className="btn btn-secondary">
                      View Portfolio
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-yellow-50 p-6 rounded-xl border border-yellow-200">
              <h3 className="text-lg font-semibold mb-3 text-gray-900">🤝 How Partnerships Work</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">For Customers:</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Access to A-list international artists</li>
                    <li>• Professional production quality</li>
                    <li>• Guaranteed event execution</li>
                    <li>• Exclusive meet & greet opportunities</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">For Promoters:</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Guaranteed audience with deposits</li>
                    <li>• Market demand data and insights</li>
                    <li>• Reduced marketing costs</li>
                    <li>• Revenue sharing opportunities</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'revenue' && (
          <div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl mb-8 border border-green-200">
              <h2 className="text-xl font-semibold mb-3 text-gray-900">💰 Enhanced Revenue Streams</h2>
              <p className="text-gray-700">
                ASU generates revenue from multiple sources, creating a robust and scalable business model.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="card">
                <h3 className="text-lg font-semibold mb-4 text-gray-900">🎫 Primary Revenue Streams</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">Event Ticket Sales</div>
                      <div className="text-sm text-gray-600">5-10% platform fee</div>
                    </div>
                    <div className="text-xl font-bold text-blue-600">$2.1M</div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">Merchandise Sales</div>
                      <div className="text-sm text-gray-600">15-25% commission</div>
                    </div>
                    <div className="text-xl font-bold text-purple-600">$680K</div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">Deposit Interest</div>
                      <div className="text-sm text-gray-600">3-5% APY on held deposits</div>
                    </div>
                    <div className="text-xl font-bold text-green-600">$420K</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold mb-4 text-gray-900">🤝 Partnership Revenue</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">Promoter Partnerships</div>
                      <div className="text-sm text-gray-600">Revenue sharing deals</div>
                    </div>
                    <div className="text-xl font-bold text-orange-600">$850K</div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">Brand Sponsorships</div>
                      <div className="text-sm text-gray-600">Event and platform sponsors</div>
                    </div>
                    <div className="text-xl font-bold text-pink-600">$320K</div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">Data Licensing</div>
                      <div className="text-sm text-gray-600">Market insights to industry</div>
                    </div>
                    <div className="text-xl font-bold text-indigo-600">$180K</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-r from-blue-500 to-purple-500 text-white">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Total Annual Revenue Projection</h3>
                <div className="text-5xl font-bold mb-4">$4.55M</div>
                <p className="text-blue-100 mb-4">
                  Diversified revenue streams reduce risk and increase scalability
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-xl font-bold">46%</div>
                    <div className="text-sm text-blue-100">Ticket Sales</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold">19%</div>
                    <div className="text-sm text-blue-100">Partnerships</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold">15%</div>
                    <div className="text-sm text-blue-100">Merchandise</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold">20%</div>
                    <div className="text-sm text-blue-100">Other Revenue</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}