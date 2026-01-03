'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// Mock artist data organized by country/region
const artistDatabase = {
  'China': {
    local: [
      { id: 1, name: 'Jay Chou', genre: 'Mandopop', image: '🎤', popularity: 95, upcomingDemand: 2847, avgTicketPrice: 180 },
      { id: 2, name: 'Faye Wong', genre: 'Mandopop', image: '🎵', popularity: 88, upcomingDemand: 1923, avgTicketPrice: 220 },
      { id: 3, name: 'Eason Chan', genre: 'Cantopop', image: '🎶', popularity: 92, upcomingDemand: 2156, avgTicketPrice: 160 },
      { id: 4, name: 'G.E.M.', genre: 'Mandopop', image: '⭐', popularity: 85, upcomingDemand: 1678, avgTicketPrice: 140 },
      { id: 5, name: 'Joker Xue', genre: 'Mandopop', image: '🎭', popularity: 82, upcomingDemand: 1534, avgTicketPrice: 120 }
    ],
    international: [
      { id: 101, name: 'Taylor Swift', genre: 'Pop', image: '👑', popularity: 98, upcomingDemand: 4567, avgTicketPrice: 350, country: 'USA' },
      { id: 102, name: 'BTS', genre: 'K-pop', image: '💜', popularity: 97, upcomingDemand: 5234, avgTicketPrice: 280, country: 'South Korea' },
      { id: 103, name: 'Ed Sheeran', genre: 'Pop', image: '🎸', popularity: 94, upcomingDemand: 3456, avgTicketPrice: 200, country: 'UK' },
      { id: 104, name: 'BLACKPINK', genre: 'K-pop', image: '🖤', popularity: 96, upcomingDemand: 4123, avgTicketPrice: 260, country: 'South Korea' },
      { id: 105, name: 'Coldplay', genre: 'Rock', image: '🌟', popularity: 91, upcomingDemand: 2987, avgTicketPrice: 180, country: 'UK' }
    ]
  },
  'Indonesia': {
    local: [
      { id: 201, name: 'Raisa', genre: 'Pop Indonesia', image: '🎤', popularity: 89, upcomingDemand: 1456, avgTicketPrice: 80 },
      { id: 202, name: 'Tulus', genre: 'Pop Indonesia', image: '🎵', popularity: 85, upcomingDemand: 1234, avgTicketPrice: 70 },
      { id: 203, name: 'Isyana Sarasvati', genre: 'Pop Indonesia', image: '🎶', popularity: 82, upcomingDemand: 1123, avgTicketPrice: 75 },
      { id: 204, name: 'Afgan', genre: 'R&B Indonesia', image: '⭐', popularity: 80, upcomingDemand: 987, avgTicketPrice: 65 },
      { id: 205, name: 'Sheila on 7', genre: 'Rock Indonesia', image: '🎸', popularity: 88, upcomingDemand: 1345, avgTicketPrice: 85 }
    ],
    international: [
      { id: 301, name: 'BTS', genre: 'K-pop', image: '💜', popularity: 97, upcomingDemand: 3456, avgTicketPrice: 200, country: 'South Korea' },
      { id: 302, name: 'BLACKPINK', genre: 'K-pop', image: '🖤', popularity: 96, upcomingDemand: 2987, avgTicketPrice: 180, country: 'South Korea' },
      { id: 303, name: 'Ed Sheeran', genre: 'Pop', image: '🎸', popularity: 94, upcomingDemand: 2345, avgTicketPrice: 150, country: 'UK' },
      { id: 304, name: 'Bruno Mars', genre: 'Pop', image: '🕺', popularity: 92, upcomingDemand: 2156, avgTicketPrice: 160, country: 'USA' },
      { id: 305, name: 'Maroon 5', genre: 'Pop Rock', image: '🎤', popularity: 88, upcomingDemand: 1876, avgTicketPrice: 140, country: 'USA' }
    ]
  },
  'Singapore': {
    local: [
      { id: 401, name: 'JJ Lin', genre: 'Mandopop', image: '🎤', popularity: 91, upcomingDemand: 1876, avgTicketPrice: 120 },
      { id: 402, name: 'Stefanie Sun', genre: 'Mandopop', image: '🌟', popularity: 89, upcomingDemand: 1654, avgTicketPrice: 110 },
      { id: 403, name: 'Tanya Chua', genre: 'Mandopop', image: '🎵', popularity: 85, upcomingDemand: 1234, avgTicketPrice: 100 },
      { id: 404, name: 'Kit Chan', genre: 'Mandopop', image: '⭐', popularity: 82, upcomingDemand: 987, avgTicketPrice: 95 },
      { id: 405, name: 'Dick Lee', genre: 'Pop', image: '🎶', popularity: 78, upcomingDemand: 876, avgTicketPrice: 85 }
    ],
    international: [
      { id: 501, name: 'Taylor Swift', genre: 'Pop', image: '👑', popularity: 98, upcomingDemand: 3456, avgTicketPrice: 280, country: 'USA' },
      { id: 502, name: 'BTS', genre: 'K-pop', image: '💜', popularity: 97, upcomingDemand: 4123, avgTicketPrice: 220, country: 'South Korea' },
      { id: 503, name: 'Jay Chou', genre: 'Mandopop', image: '🎤', popularity: 95, upcomingDemand: 2987, avgTicketPrice: 150, country: 'China' },
      { id: 504, name: 'BLACKPINK', genre: 'K-pop', image: '🖤', popularity: 96, upcomingDemand: 3234, avgTicketPrice: 200, country: 'South Korea' },
      { id: 505, name: 'Ed Sheeran', genre: 'Pop', image: '🎸', popularity: 94, upcomingDemand: 2456, avgTicketPrice: 180, country: 'UK' }
    ]
  }
}

const countries = ['China', 'Indonesia', 'Singapore', 'Thailand', 'Philippines', 'Malaysia']

export default function ArtistsPage() {
  const [selectedCountry, setSelectedCountry] = useState('China')
  const [activeTab, setActiveTab] = useState('local')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('popularity')

  // Auto-detect user location (mock implementation)
  useEffect(() => {
    // In real implementation, use geolocation API or IP detection
    const detectedCountry = 'China' // Mock detection
    setSelectedCountry(detectedCountry)
  }, [])

  const getCurrentArtists = () => {
    const countryData = artistDatabase[selectedCountry as keyof typeof artistDatabase]
    if (!countryData) return []
    
    const artists = activeTab === 'local' ? countryData.local : countryData.international
    
    let filtered = artists.filter(artist => 
      artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artist.genre.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Sort artists
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.popularity - a.popularity
        case 'demand':
          return b.upcomingDemand - a.upcomingDemand
        case 'price':
          return a.avgTicketPrice - b.avgTicketPrice
        case 'name':
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    return filtered
  }

  const requestArtistEvent = (artist: any) => {
    // In real implementation, this would pre-fill the request form
    alert(`Requesting event for ${artist.name}! You'll be redirected to the request form.`)
  }

  return (
    <main className="min-h-screen p-4 sm:p-8 bg-gray-50">
      <div className="container">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline font-medium">← Back to Home</Link>
        </div>
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Artist Directory</h1>
            <p className="text-gray-600">Discover local and international artists for your next event</p>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg text-center">
            <div className="text-sm">Total Artists</div>
            <div className="text-xl font-bold">2,500+</div>
          </div>
        </div>

        {/* Location & Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-800">Your Location</label>
              <select 
                value={selectedCountry} 
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500"
              >
                {countries.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-800">Search Artists</label>
              <input
                type="text"
                placeholder="Artist name or genre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-800">Sort By</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500"
              >
                <option value="popularity">Popularity</option>
                <option value="demand">Current Demand</option>
                <option value="price">Ticket Price</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
            <div className="flex items-end">
              <Link href="/customer/request" className="btn btn-primary w-full">
                🎯 Request Custom Event
              </Link>
            </div>
          </div>
        </div>

        {/* Local vs International Tabs */}
        <div className="mb-6">
          <nav className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => setActiveTab('local')}
              className={`px-6 py-3 rounded-lg font-medium ${
                activeTab === 'local' 
                  ? 'bg-blue-500 text-white shadow-lg' 
                  : 'bg-white text-gray-700 shadow border hover:bg-gray-50'
              }`}
            >
              🏠 Local Artists ({selectedCountry})
            </button>
            <button
              onClick={() => setActiveTab('international')}
              className={`px-6 py-3 rounded-lg font-medium ${
                activeTab === 'international' 
                  ? 'bg-blue-500 text-white shadow-lg' 
                  : 'bg-white text-gray-700 shadow border hover:bg-gray-50'
              }`}
            >
              🌍 International Artists
            </button>
          </nav>
        </div>

        {/* Artist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {getCurrentArtists().map(artist => (
            <div key={artist.id} className="card hover:shadow-lg transition-all duration-300 border border-gray-200">
              <div className="text-center mb-4">
                <div className="text-6xl mb-3">{artist.image}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{artist.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{artist.genre}</p>
                {activeTab === 'international' && 'country' in artist && (
                  <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                    {artist.country}
                  </span>
                )}
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Popularity</span>
                  <div className="flex items-center">
                    <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
                        style={{ width: `${artist.popularity}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{artist.popularity}%</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Current Demand</span>
                  <span className="text-sm font-medium text-purple-600">
                    {artist.upcomingDemand.toLocaleString()} requests
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg. Ticket Price</span>
                  <span className="text-lg font-bold text-green-600">
                    ${artist.avgTicketPrice}
                  </span>
                </div>
              </div>

              {/* Demand Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span>Aggregation Progress</span>
                  <span>{Math.min(Math.round((artist.upcomingDemand / 5000) * 100), 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                    style={{ width: `${Math.min((artist.upcomingDemand / 5000) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2">
                <button 
                  onClick={() => requestArtistEvent(artist)}
                  className="btn btn-primary w-full"
                >
                  Request Event
                </button>
                <button className="btn btn-secondary w-full">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {getCurrentArtists().length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">No artists found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters
            </p>
            <button 
              onClick={() => setSearchTerm('')}
              className="btn btn-primary"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-xl text-center border border-purple-200">
          <h3 className="text-2xl font-semibold mb-4 text-gray-900">Don't see your favorite artist?</h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Request any artist you want! Our AI will aggregate demand and work with international promoters 
            to bring them to your city when we reach critical mass.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/customer/request" className="btn btn-primary">
              🎯 Request Any Artist
            </Link>
            <Link href="/merchandise" className="btn btn-secondary">
              🛍️ Browse Merchandise
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white rounded-lg shadow">
            <div className="text-2xl font-bold text-blue-600">2,500+</div>
            <div className="text-sm text-gray-600">Total Artists</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow">
            <div className="text-2xl font-bold text-green-600">45+</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow">
            <div className="text-2xl font-bold text-purple-600">15K+</div>
            <div className="text-sm text-gray-600">Active Requests</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow">
            <div className="text-2xl font-bold text-orange-600">98%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>
    </main>
  )
}