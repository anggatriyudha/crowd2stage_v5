import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen p-4 sm:p-8">
      <div className="container">
        <header className="text-center mb-8 sm:mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 gradient-text">
            Crowd2Stage
          </h1>
          <p className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800">From Crowd Demand to Live Stage</p>
          <p className="text-lg sm:text-xl text-gray-700 px-4">
            AI-powered platform that turns crowd requests into live performances through demand aggregation
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto mb-8 sm:mb-12">
          <div className="card mobile-shadow">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">🎯 For Fans</h2>
            <p className="text-gray-800 mb-6 text-base sm:text-lg font-medium">
              Request your dream artist and join other fans with similar interests. 
              Pay only a small deposit to secure your spot - we handle the rest!
            </p>
            <ul className="mb-6 space-y-3 text-gray-800">
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">🎵</span> Concert experiences (K-pop, Rock, Jazz)</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">🎪</span> Festival gatherings</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">🎤</span> Conference events</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">🎭</span> Cultural celebrations</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">⚽</span> Sports tournaments</li>
            </ul>
            <div className="bg-green-50 p-4 rounded-lg mb-4 border-2 border-green-200">
              <p className="text-sm text-green-800 font-bold">
                <strong>Smart Pricing:</strong> The more fans join, the lower the cost per person!
              </p>
            </div>
            <Link href="/customer/request" className="btn btn-primary">
              Request Artist + Pay Deposit
            </Link>
          </div>

          <div className="card mobile-shadow">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">🏢 For Event Organizers</h2>
            <p className="text-gray-800 mb-6 text-base sm:text-lg font-medium">
              Access guaranteed fan demand with committed customers. No more guessing - 
              we provide data-driven insights and pre-paid commitments.
            </p>
            <ul className="mb-6 space-y-3 text-gray-800">
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">✅</span> Guaranteed minimum attendance</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">💰</span> Pre-collected deposits</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">📊</span> Market demand analytics</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">🛡️</span> Risk-free event planning</li>
              <li className="flex items-center font-medium"><span className="mr-3 text-xl">📈</span> Scalable revenue model</li>
            </ul>
            <div className="bg-blue-50 p-4 rounded-lg mb-4 border-2 border-blue-200">
              <p className="text-sm text-blue-800 font-bold">
                <strong>Data-Driven:</strong> Make decisions based on real fan commitment!
              </p>
            </div>
              <li className="flex items-center"><span className="mr-2">🛡️</span> Risk-free event planning</li>
              <li className="flex items-center"><span className="mr-2">📈</span> Scalable revenue model</li>
            </ul>
            <div className="bg-blue-50 p-4 rounded-lg mb-4 border border-blue-200">
              <p className="text-sm text-blue-800 font-semibold">
                <strong>Data-Driven:</strong> Make decisions based on real customer commitment!
              </p>
            </div>
            <Link href="/organizer/dashboard" className="btn btn-secondary">
              Organizer Portal
            </Link>
          </div>
        </div>

        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8 text-gray-900">How Crowd2Stage Creates Value</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            <div className="text-center p-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-2xl font-bold shadow-lg">
                1
              </div>
              <h4 className="font-semibold mb-2 text-gray-900 text-sm sm:text-base">Crowd Requests</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Fans request their favorite artists for specific dates and locations
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-2xl font-bold shadow-lg">
                2
              </div>
              <h4 className="font-semibold mb-2 text-gray-900 text-sm sm:text-base">Secure Commitment</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Deposit system ensures real fan commitment and reduces no-shows
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-2xl font-bold shadow-lg">
                3
              </div>
              <h4 className="font-semibold mb-2 text-gray-900 text-sm sm:text-base">Reach Critical Mass</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                When enough fans commit, we bring artists to the stage
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-2xl font-bold shadow-lg">
                4
              </div>
              <h4 className="font-semibold mb-2 text-gray-900 text-sm sm:text-base">Live on Stage</h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Artists perform live with guaranteed audience and revenue
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 sm:p-8 rounded-xl text-center border border-blue-100 mobile-shadow">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-900">🚀 Powered by AI & Data</h3>
          <p className="text-gray-700 max-w-4xl mx-auto text-base sm:text-lg leading-relaxed mb-6">
            Our AI analyzes fan demand patterns, predicts optimal pricing, and matches crowds with 
            the perfect artists. We turn fan wishes into live stage experiences through smart aggregation.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/events/browse" className="btn btn-primary">
              Browse Events
            </Link>
            <Link href="/artists" className="btn btn-secondary">
              🎤 Artist Directory
            </Link>
            <Link href="/merchandise" className="btn btn-secondary">
              🛍️ Merchandise
            </Link>
            <Link href="/customer/request" className="btn btn-primary">
              🎯 Request Event
            </Link>
          </div>
        </div>

        {/* New Revenue Streams Section */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-900">💰 Multiple Revenue Streams</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="card text-center hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">🎫</div>
              <h4 className="font-semibold mb-2 text-gray-900">Event Tickets</h4>
              <p className="text-sm text-gray-600">5-10% platform fee on all ticket sales</p>
            </div>
            <div className="card text-center hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">🛍️</div>
              <h4 className="font-semibold mb-2 text-gray-900">Merchandise</h4>
              <p className="text-sm text-gray-600">15-25% commission on exclusive event merch</p>
            </div>
            <div className="card text-center hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="font-semibold mb-2 text-gray-900">Promoter Partners</h4>
              <p className="text-sm text-gray-600">Revenue sharing with international promoters</p>
            </div>
            <div className="card text-center hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">📊</div>
              <h4 className="font-semibold mb-2 text-gray-900">Data Insights</h4>
              <p className="text-sm text-gray-600">Market intelligence licensing to industry</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}