'use client'

import { useState } from 'react'
import Link from 'next/link'

// Mock events data
const events = [
  {
    id: 1,
    title: 'K-pop Valentine Concert',
    type: 'Concert',
    date: '2026-02-14',
    location: 'Jakarta, Indonesia',
    currentParticipants: 847,
    targetParticipants: 1000,
    depositAmount: 100,
    estimatedPrice: 150,
    status: 'active',
    image: '🎤',
    description: 'Valentine\'s Day K-pop concert featuring top artists',
    organizer: 'MegaEvents Asia',
    tags: ['K-pop', 'Concert', 'Valentine']
  },
  {
    id: 2,
    title: 'AI & Blockchain Summit',
    type: 'Conference',
    date: '2026-03-20',
    location: 'Singapore',
    currentParticipants: 1200,
    targetParticipants: 800,
    depositAmount: 75,
    estimatedPrice: 300,
    status: 'ready',
    image: '🤖',
    description: 'Leading tech conference on AI and blockchain innovations',
    organizer: 'TechEvents Singapore',
    tags: ['Tech', 'AI', 'Blockchain']
  },
  {
    id: 3,
    title: 'Southeast Asia Music Festival',
    type: 'Festival',
    date: '2026-04-15',
    location: 'Bangkok, Thailand',
    currentParticipants: 234,
    targetParticipants: 2000,
    depositAmount: 150,
    estimatedPrice: 200,
    status: 'building',
    image: '🎪',
    description: 'Multi-day music festival with international and local artists',
    organizer: 'Festival Productions Thailand',
    tags: ['Music', 'Festival', 'Multi-day']
  },
  {
    id: 4,
    title: 'Startup Pitch Competition',
    type: 'Competition',
    date: '2026-05-10',
    location: 'Manila, Philippines',
    currentParticipants: 156,
    targetParticipants: 500,
    depositAmount: 50,
    estimatedPrice: 120,
    status: 'building',
    image: '🚀',
    description: 'Regional startup competition with $100K prize pool',
    organizer: 'Startup Hub Manila',
    tags: ['Startup', 'Competition', 'Business']
  }
]

export default function BrowseEvents() {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-green-100 text-green-800'
      case 'active': return 'bg-blue-100 text-blue-800'
      case 'building': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready': return '🚀 Ready to Book'
      case 'active': return '📈 Almost Ready'
      case 'building': return '🔨 Building Interest'
      default: return status
    }
  }

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true
    if (filter === 'ready') return event.status === 'ready'
    if (filter === 'active') return event.status === 'active'
    if (filter === 'building') return event.status === 'building'
    return event.type.toLowerCase() === filter
  })

  return (
    <main className="min-h-screen p-8">
      <div className="container">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline">← Back to Home</Link>
        </div>
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Browse Events</h1>
            <p className="text-gray-600">Join events that are building momentum or ready to book</p>
          </div>
          <Link href="/customer/request" className="btn btn-primary">
            + Request New Event
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Filter:</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="p-2 border rounded-lg"
            >
              <option value="all">All Events</option>
              <option value="ready">Ready to Book</option>
              <option value="active">Almost Ready</option>
              <option value="building">Building Interest</option>
              <option value="concert">Concerts</option>
              <option value="conference">Conferences</option>
              <option value="festival">Festivals</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="p-2 border rounded-lg"
            >
              <option value="date">Date</option>
              <option value="participants">Participants</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(event => (
            <div key={event.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="text-4xl">{event.image}</div>
                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(event.status)}`}>
                  {getStatusText(event.status)}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-600 mb-4">{event.description}</p>
              
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span>📅 Date:</span>
                  <span className="font-medium">{event.date}</span>
                </div>
                <div className="flex justify-between">
                  <span>📍 Location:</span>
                  <span className="font-medium">{event.location}</span>
                </div>
                <div className="flex justify-between">
                  <span>👥 Participants:</span>
                  <span className="font-medium">{event.currentParticipants}/{event.targetParticipants}</span>
                </div>
                <div className="flex justify-between">
                  <span>💰 Deposit:</span>
                  <span className="font-medium text-green-600">${event.depositAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span>🎫 Est. Price:</span>
                  <span className="font-medium">${event.estimatedPrice}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span>Progress to Target</span>
                  <span>{Math.round((event.currentParticipants / event.targetParticipants) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${Math.min((event.currentParticipants / event.targetParticipants) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {event.tags.map(tag => (
                  <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex space-x-2">
                {event.status === 'ready' ? (
                  <button className="btn btn-primary flex-1">
                    Book Now - ${event.depositAmount}
                  </button>
                ) : (
                  <button className="btn btn-primary flex-1">
                    Join - ${event.depositAmount}
                  </button>
                )}
                <button className="btn btn-secondary">
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No events found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or request a new event
            </p>
            <Link href="/customer/request" className="btn btn-primary">
              Request New Event
            </Link>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl text-center">
          <h3 className="text-2xl font-semibold mb-4">Don't see what you're looking for?</h3>
          <p className="text-gray-700 mb-6">
            Request your ideal event and we'll aggregate demand to make it happen!
          </p>
          <Link href="/customer/request" className="btn btn-primary">
            Request Custom Event
          </Link>
        </div>
      </div>
    </main>
  )
}