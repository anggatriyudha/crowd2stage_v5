'use client'

import { useState } from 'react'
import Link from 'next/link'

// Mock aggregated demand data
const aggregatedDemand = [
  {
    id: 1,
    eventType: 'K-pop Concert',
    targetDate: '2026-02-14',
    location: 'Jakarta, Indonesia',
    currentCommitments: 847,
    targetCommitments: 1000,
    totalDeposits: 84700,
    avgTicketPrice: 150,
    status: 'active',
    description: 'Valentine\'s Day K-pop concert featuring popular artists',
    demographics: { age: '18-35', gender: '70% female' }
  },
  {
    id: 2,
    eventType: 'Tech Conference',
    targetDate: '2026-03-20',
    location: 'Singapore',
    currentCommitments: 1200,
    targetCommitments: 800,
    totalDeposits: 90000,
    avgTicketPrice: 300,
    status: 'ready_to_execute',
    description: 'AI & Blockchain conference for tech professionals',
    demographics: { age: '25-45', gender: '60% male' }
  },
  {
    id: 3,
    eventType: 'Music Festival',
    targetDate: '2026-04-15',
    location: 'Bangkok, Thailand',
    currentCommitments: 234,
    targetCommitments: 2000,
    totalDeposits: 35100,
    avgTicketPrice: 200,
    status: 'building',
    description: 'Multi-genre music festival with international artists',
    demographics: { age: '20-40', gender: '55% female' }
  }
]

export default function OrganizerDashboard() {
  const [activeTab, setActiveTab] = useState('demand')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready_to_execute': return 'bg-green-100 text-green-800'
      case 'active': return 'bg-blue-100 text-blue-800'
      case 'building': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready_to_execute': return '🚀 Ready to Execute'
      case 'active': return '📈 Active Aggregation'
      case 'building': return '🔨 Building Demand'
      default: return status
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="container">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline">← Back to Home</Link>
        </div>
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Crowd2Stage Organizer Portal</h1>
            <p className="text-gray-600">Access guaranteed crowd demand with committed fans</p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg">
            <div className="text-sm">Total Available Deposits</div>
            <div className="text-2xl font-bold">$209,800</div>
          </div>
        </div>
        
        <div className="mb-6">
          <nav className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => setActiveTab('demand')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'demand' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              📊 Aggregated Demand
            </button>
            <button
              onClick={() => setActiveTab('partnerships')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'partnerships' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              🤝 International Partners
            </button>
            <button
              onClick={() => setActiveTab('merchandise')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'merchandise' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              🛍️ Merchandise Revenue
            </button>
            <button
              onClick={() => setActiveTab('proposals')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'proposals' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              📋 My Proposals
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'analytics' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              📈 Market Analytics
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'profile' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              👤 Profile
            </button>
          </nav>
        </div>

        {activeTab === 'demand' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Aggregated Event Demand</h2>
            <div className="space-y-6">
              {aggregatedDemand.map(demand => (
                <div key={demand.id} className="card border-l-4 border-blue-500">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">{demand.eventType}</h3>
                      <p className="text-gray-600">{demand.location} • {demand.targetDate}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(demand.status)}`}>
                      {getStatusText(demand.status)}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {demand.currentCommitments}
                      </div>
                      <div className="text-sm text-gray-600">Committed Customers</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        ${demand.totalDeposits.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">Total Deposits</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        ${demand.avgTicketPrice}
                      </div>
                      <div className="text-sm text-gray-600">Avg. Ticket Price</div>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        {Math.round((demand.currentCommitments / demand.targetCommitments) * 100)}%
                      </div>
                      <div className="text-sm text-gray-600">Target Progress</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress to Target ({demand.targetCommitments} people)</span>
                      <span>{demand.currentCommitments}/{demand.targetCommitments}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${Math.min((demand.currentCommitments / demand.targetCommitments) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{demand.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      Demographics: {demand.demographics.age}, {demand.demographics.gender}
                    </div>
                    <div className="flex space-x-3">
                      {demand.status === 'ready_to_execute' ? (
                        <button className="btn btn-primary">
                          🚀 Execute Event
                        </button>
                      ) : (
                        <button className="btn btn-secondary">
                          📋 Submit Proposal
                        </button>
                      )}
                      <button className="btn btn-secondary">
                        📊 View Analytics
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Market Analytics</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">🎯 Trending Event Types</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>K-pop Concerts</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                      <span className="text-sm">85%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Tech Conferences</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '72%'}}></div>
                      </div>
                      <span className="text-sm">72%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Music Festivals</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{width: '68%'}}></div>
                      </div>
                      <span className="text-sm">68%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold mb-4">🌏 Popular Locations</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Jakarta, Indonesia</span>
                    <span className="font-semibold">1,247 requests</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Singapore</span>
                    <span className="font-semibold">892 requests</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bangkok, Thailand</span>
                    <span className="font-semibold">634 requests</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Manila, Philippines</span>
                    <span className="font-semibold">521 requests</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold mb-4">💰 Revenue Potential</h3>
                <div className="text-3xl font-bold text-green-600 mb-2">$2.4M</div>
                <p className="text-gray-600 mb-4">Total potential revenue from current aggregated demand</p>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>Ready to Execute:</span>
                    <span className="font-semibold">$360K</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Aggregation:</span>
                    <span className="font-semibold">$1.2M</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Building Demand:</span>
                    <span className="font-semibold">$840K</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold mb-4">📅 Seasonal Trends</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Q1 2026 (Jan-Mar)</span>
                      <span>High Demand</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{width: '90%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Q2 2026 (Apr-Jun)</span>
                      <span>Medium Demand</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{width: '60%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'proposals' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">My Proposals</h2>
            <div className="card">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-xl font-semibold mb-2">No Proposals Yet</h3>
                <p className="text-gray-600 mb-4">
                  Start by submitting proposals for aggregated demand opportunities
                </p>
                <button 
                  onClick={() => setActiveTab('demand')} 
                  className="btn btn-primary"
                >
                  View Available Opportunities
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Organizer Profile</h2>
            <div className="card max-w-2xl">
              <form>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Company Name</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-lg"
                    placeholder="Your event organization company"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Event Specialties</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Concerts', 'Festivals', 'Conferences', 'Sports Events', 'Cultural Events', 'Corporate Events'].map(specialty => (
                      <label key={specialty} className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        {specialty}
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Service Regions</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-lg"
                    placeholder="e.g., Southeast Asia, Indonesia, Singapore"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Minimum Event Size</label>
                  <select className="w-full p-3 border rounded-lg">
                    <option>100-500 people</option>
                    <option>500-1000 people</option>
                    <option>1000-5000 people</option>
                    <option>5000+ people</option>
                  </select>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Company Description</label>
                  <textarea
                    rows={4}
                    className="w-full p-3 border rounded-lg"
                    placeholder="Describe your experience, past events, and capabilities..."
                  />
                </div>
                
                <button type="submit" className="btn btn-primary">
                  Update Profile
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}