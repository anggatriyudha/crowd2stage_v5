'use client'

import { useState } from 'react'
import Link from 'next/link'

// Mock admin data
const adminStats = {
  totalUsers: 15847,
  totalDeposits: 2847500,
  activeEvents: 23,
  completedEvents: 156,
  totalRevenue: 18500000
}

const recentActivity = [
  {
    id: 1,
    type: 'deposit',
    user: 'Sarah Kim',
    event: 'K-pop Concert Jakarta',
    amount: 100,
    timestamp: '2 minutes ago'
  },
  {
    id: 2,
    type: 'threshold_reached',
    event: 'Tech Conference Singapore',
    participants: 1200,
    timestamp: '15 minutes ago'
  },
  {
    id: 3,
    type: 'organizer_proposal',
    organizer: 'MegaEvents Asia',
    event: 'Music Festival Bangkok',
    timestamp: '1 hour ago'
  }
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="container">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline">← Back to Home</Link>
        </div>
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Crowd2Stage Admin Dashboard</h1>
            <p className="text-gray-600">Monitor platform performance and manage crowd-to-stage operations</p>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg">
            <div className="text-sm">Platform Revenue</div>
            <div className="text-2xl font-bold">${(adminStats.totalRevenue / 1000000).toFixed(1)}M</div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-blue-600">{adminStats.totalUsers.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Users</div>
            <div className="text-xs text-green-600 mt-1">↗ +12% this month</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-green-600">${(adminStats.totalDeposits / 1000000).toFixed(1)}M</div>
            <div className="text-sm text-gray-600">Total Deposits</div>
            <div className="text-xs text-green-600 mt-1">↗ +8% this month</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-orange-600">{adminStats.activeEvents}</div>
            <div className="text-sm text-gray-600">Active Events</div>
            <div className="text-xs text-blue-600 mt-1">→ Stable</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-purple-600">{adminStats.completedEvents}</div>
            <div className="text-sm text-gray-600">Completed Events</div>
            <div className="text-xs text-green-600 mt-1">↗ +15% this month</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl font-bold text-red-600">94.2%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
            <div className="text-xs text-green-600 mt-1">↗ +2.1% this month</div>
          </div>
        </div>

        <div className="mb-6">
          <nav className="flex space-x-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'overview' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 shadow'
              }`}
            >
              📊 Overview
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'events' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 shadow'
              }`}
            >
              🎪 Event Management
            </button>
            <button
              onClick={() => setActiveTab('finances')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'finances' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 shadow'
              }`}
            >
              💰 Financial Overview
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'users' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 shadow'
              }`}
            >
              👥 User Management
            </button>
          </nav>
        </div>

        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">🔥 Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      {activity.type === 'deposit' && (
                        <div>
                          <div className="font-medium">{activity.user} paid ${activity.amount}</div>
                          <div className="text-sm text-gray-600">{activity.event}</div>
                        </div>
                      )}
                      {activity.type === 'threshold_reached' && (
                        <div>
                          <div className="font-medium text-green-600">🎯 Threshold Reached!</div>
                          <div className="text-sm text-gray-600">{activity.event} - {activity.participants} participants</div>
                        </div>
                      )}
                      {activity.type === 'organizer_proposal' && (
                        <div>
                          <div className="font-medium">📋 New Proposal</div>
                          <div className="text-sm text-gray-600">{activity.organizer} → {activity.event}</div>
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">{activity.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">📈 Growth Metrics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>User Growth</span>
                    <span className="text-green-600">+12%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Deposit Volume</span>
                    <span className="text-blue-600">+8%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '68%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Event Success Rate</span>
                    <span className="text-purple-600">94.2%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{width: '94%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">🎪 Event Management</h3>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold">K-pop Concert Jakarta</h4>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Ready to Execute</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4 text-sm">
                  <div>Date: Feb 14, 2026</div>
                  <div>Participants: 847/1000</div>
                  <div>Deposits: $84,700</div>
                  <div>Organizer: MegaEvents Asia</div>
                </div>
                <div className="mt-3 flex space-x-2">
                  <button className="btn btn-primary text-sm">Approve Execution</button>
                  <button className="btn btn-secondary text-sm">View Details</button>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold">Tech Conference Singapore</h4>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">In Progress</span>
                </div>
                <div className="grid md:grid-cols-4 gap-4 text-sm">
                  <div>Date: Mar 20, 2026</div>
                  <div>Participants: 1200/800</div>
                  <div>Deposits: $90,000</div>
                  <div>Organizer: TechEvents SG</div>
                </div>
                <div className="mt-3 flex space-x-2">
                  <button className="btn btn-primary text-sm">Monitor Progress</button>
                  <button className="btn btn-secondary text-sm">Contact Organizer</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'finances' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">💰 Revenue Breakdown</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Platform Fees (5%)</span>
                  <span className="font-semibold">$925,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Deposit Interest</span>
                  <span className="font-semibold">$142,375</span>
                </div>
                <div className="flex justify-between">
                  <span>Premium Features</span>
                  <span className="font-semibold">$85,000</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Revenue</span>
                  <span className="text-green-600">$1,152,375</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">📊 Deposit Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Active Deposits</span>
                  <span className="font-semibold text-blue-600">$2,847,500</span>
                </div>
                <div className="flex justify-between">
                  <span>Refunded Deposits</span>
                  <span className="font-semibold text-red-600">$45,200</span>
                </div>
                <div className="flex justify-between">
                  <span>Completed Events</span>
                  <span className="font-semibold text-green-600">$15,650,000</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Processed</span>
                  <span>$18,542,700</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">👥 User Statistics</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">12,847</div>
                <div className="text-sm text-gray-600">Active Customers</div>
                <div className="text-xs text-green-600 mt-1">↗ +15% this month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">2,156</div>
                <div className="text-sm text-gray-600">Event Organizers</div>
                <div className="text-xs text-green-600 mt-1">↗ +8% this month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">844</div>
                <div className="text-sm text-gray-600">Premium Users</div>
                <div className="text-xs text-green-600 mt-1">↗ +22% this month</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}