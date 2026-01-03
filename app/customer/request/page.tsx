'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CustomerRequest() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    preferredArtist: '',
    artistType: 'any', // local, international, any
    eventDate: '',
    location: '',
    expectedAttendees: '',
    depositAmount: '',
    description: '',
    priceRange: ''
  })

  const [currentStep, setCurrentStep] = useState(1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Submit to API and process payment
    console.log('Form submitted:', formData)
    alert('Request submitted with deposit! We\'ll notify you when we reach critical mass for your event.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Auto-calculate deposit based on event type and expected attendees
    if (name === 'eventType' || name === 'expectedAttendees') {
      const attendees = name === 'expectedAttendees' ? parseInt(value) : parseInt(formData.expectedAttendees)
      const eventType = name === 'eventType' ? value : formData.eventType
      
      let baseDeposit = 50
      if (eventType === 'concert') baseDeposit = 100
      if (eventType === 'festival') baseDeposit = 150
      if (eventType === 'conference') baseDeposit = 75
      
      const calculatedDeposit = Math.min(baseDeposit + (attendees * 2), 500)
      setFormData(prev => ({
        ...prev,
        depositAmount: calculatedDeposit.toString()
      }))
    }
  }

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  return (
    <main className="min-h-screen p-4 sm:p-8 bg-gray-50">
      <div className="container max-w-4xl">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline font-medium">← Back to Home</Link>
        </div>
        
        <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-900">Request Event + Secure Your Spot</h1>
        <p className="text-gray-700 mb-6 sm:mb-8 text-base sm:text-lg">Join the crowd who wants the same artist - the more fans, the better the show!</p>
        
        {/* Progress Bar */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-2 text-sm sm:text-base">
            <span className={`${currentStep >= 1 ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>
              Event Details
            </span>
            <span className={`${currentStep >= 2 ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>
              Commitment
            </span>
            <span className={`${currentStep >= 3 ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>
              Payment
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card bg-white border border-gray-200">
          {currentStep === 1 && (
            <div>
              <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-gray-900">Step 1: Event Details</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Event Type *</label>
                  <select
                    name="eventType"
                    required
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  >
                    <option value="">Select event type</option>
                    <option value="concert">🎵 Concert (K-pop, Rock, Jazz)</option>
                    <option value="festival">🎪 Festival</option>
                    <option value="conference">🎤 Conference/Seminar</option>
                    <option value="sports">⚽ Sports Event</option>
                    <option value="cultural">🎭 Cultural Event</option>
                    <option value="other">🎯 Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Artist Preference</label>
                  <select
                    name="artistType"
                    value={formData.artistType}
                    onChange={handleChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  >
                    <option value="any">Any Artist</option>
                    <option value="local">🏠 Local Artists Only</option>
                    <option value="international">🌍 International Artists Only</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2 text-gray-800">Preferred Artist (Optional)</label>
                <input
                  type="text"
                  name="preferredArtist"
                  value={formData.preferredArtist}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  placeholder="e.g., Taylor Swift, BTS, Jay Chou, or any specific artist"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave blank if you're open to any artist in your selected category
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Preferred Date *</label>
                  <input
                    type="date"
                    name="eventDate"
                    required
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Expected Attendees</label>
                  <input
                    type="number"
                    name="expectedAttendees"
                    value={formData.expectedAttendees}
                    onChange={handleChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    placeholder="How many people?"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2 text-gray-800">Location/City *</label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  placeholder="e.g., Jakarta, Singapore, Bangkok, Beijing, Shanghai"
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200">
                <h4 className="font-semibold mb-2 text-blue-900">🎯 Artist Matching</h4>
                <p className="text-sm text-blue-800">
                  Our AI will match your request with similar fan preferences and work with international promoters 
                  to bring the best artists to your location based on crowd demand.
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2 text-gray-800">Event Description *</label>
                <textarea
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
                  placeholder="Describe your ideal event - artist preferences, venue type, special requirements..."
                />
              </div>

              <button type="button" onClick={nextStep} className="btn btn-primary w-full">
                Continue to Commitment →
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Step 2: Your Commitment</h2>
              
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <h3 className="font-semibold mb-3">🎯 How Crowd2Stage Works</h3>
                <ul className="space-y-2 text-sm">
                  <li>• We aggregate similar fan requests to create crowd power</li>
                  <li>• Your deposit secures your spot and shows real commitment</li>
                  <li>• When we reach critical mass (usually 100-500 fans), we bring artists to stage</li>
                  <li>• Final ticket price decreases as more fans join the crowd</li>
                  <li>• If we can't deliver, you get a full refund</li>
                </ul>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Price Range You're Comfortable With</label>
                  <select
                    name="priceRange"
                    value={formData.priceRange}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                  >
                    <option value="">Select price range</option>
                    <option value="under-50">Under $50</option>
                    <option value="50-100">$50 - $100</option>
                    <option value="100-200">$100 - $200</option>
                    <option value="200-500">$200 - $500</option>
                    <option value="over-500">Over $500</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Required Deposit</label>
                  <div className="p-3 bg-gray-50 border rounded-lg">
                    <span className="text-2xl font-bold text-green-600">
                      ${formData.depositAmount || '0'}
                    </span>
                    <p className="text-xs text-gray-600 mt-1">
                      Calculated based on event type and expected attendance
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-yellow-800">
                  <strong>Guarantee:</strong> If we can't organize your event within 6 months, 
                  you'll receive a full refund plus 10% compensation.
                </p>
              </div>

              <div className="flex space-x-3">
                <button type="button" onClick={prevStep} className="btn btn-secondary flex-1">
                  ← Back
                </button>
                <button type="button" onClick={nextStep} className="btn btn-primary flex-1">
                  Proceed to Payment →
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Step 3: Secure Your Spot</h2>
              
              <div className="bg-green-50 p-6 rounded-lg mb-6">
                <h3 className="font-semibold mb-3">📋 Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Event Type:</span>
                    <span className="font-medium">{formData.eventType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Artist Preference:</span>
                    <span className="font-medium">
                      {formData.artistType === 'local' ? '🏠 Local Artists' : 
                       formData.artistType === 'international' ? '🌍 International Artists' : 
                       '🎯 Any Artist'}
                    </span>
                  </div>
                  {formData.preferredArtist && (
                    <div className="flex justify-between">
                      <span>Preferred Artist:</span>
                      <span className="font-medium">{formData.preferredArtist}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{formData.eventDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium">{formData.location}</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Deposit Amount:</span>
                    <span className="text-green-600">${formData.depositAmount}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold mb-3">Payment Method</h4>
                <div className="space-y-3">
                  <label className="flex items-center p-3 border rounded-lg cursor-pointer">
                    <input type="radio" name="payment" value="card" className="mr-3" defaultChecked />
                    <span>💳 Credit/Debit Card</span>
                  </label>
                  <label className="flex items-center p-3 border rounded-lg cursor-pointer">
                    <input type="radio" name="payment" value="paypal" className="mr-3" />
                    <span>🅿️ PayPal</span>
                  </label>
                  <label className="flex items-center p-3 border rounded-lg cursor-pointer">
                    <input type="radio" name="payment" value="crypto" className="mr-3" />
                    <span>₿ Cryptocurrency</span>
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-center">
                  <input type="checkbox" required className="mr-2" />
                  <span className="text-sm">
                    I agree to the <a href="#" className="text-blue-600 underline">Terms of Service</a> and 
                    <a href="#" className="text-blue-600 underline"> Refund Policy</a>
                  </span>
                </label>
              </div>

              <div className="flex space-x-3">
                <button type="button" onClick={prevStep} className="btn btn-secondary flex-1">
                  ← Back
                </button>
                <button type="submit" className="btn btn-primary flex-1">
                  Pay ${formData.depositAmount} & Secure Spot 🚀
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </main>
  )
}