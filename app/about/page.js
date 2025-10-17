import React from 'react'

const about = () => {
  return (
    <div className='min-h-screen'>
       <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-blue-400 mb-6">
        About Patriva
      </h1>

      {/* Description */}
      <p className="max-w-2xl text-gray-300 leading-relaxed mb-10">
        Patriva is a modern crowdfunding platform built to help creators,
        innovators, and dreamers bring their visions to life. Whether you're an
        artist, developer, or entrepreneur, Patriva provides a simple and secure
        way for your fans and supporters to contribute to your journey.
      </p>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
        <div className="p-6 rounded-xl bg-slate-900 shadow-lg border border-gray-800 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-blue-400 mb-2">
            Our Mission
          </h2>
          <p className="text-gray-400 text-sm">
            To empower creators with the tools they need to grow their audience,
            monetize their work, and achieve their goals.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 shadow-lg border border-gray-800 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-blue-400 mb-2">
            Why Choose Us
          </h2>
          <p className="text-gray-400 text-sm">
            We focus on simplicity, transparency, and a seamless experience for
            both creators and their supporters.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 shadow-lg border border-gray-800 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-blue-400 mb-2">
            Our Vision
          </h2>
          <p className="text-gray-400 text-sm">
            To create a thriving ecosystem where creators and fans collaborate
            to bring bold ideas to life.
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <p className="mt-12 text-gray-500 text-sm">
        Patriva — Crowdfunding for the creators of tomorrow.
      </p>
    </div>
    </div>
  )
}

export default about
