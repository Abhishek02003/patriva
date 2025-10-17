import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col items-center pt-28 min-h-screen gap-16 px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center gap-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Buy Me a <span className="text-blue-400">Chai ☕</span>
        </h1>
        <p className="max-w-xl text-gray-300 text-lg">
          A modern crowdfunding platform for creators.  
          Get funded by your fans and followers to bring your ideas to life.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-4">
          <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-lg shadow-blue-600/40 transition-all">
            Start Here
          </button>
          <Link href={"/about"}><button className="px-6 py-3 rounded-lg border border-gray-500 hover:bg-gray-800 transition-all">
            Read More
          </button></Link>
        </div>
      </section>

      {/* Divider */}
      <div className="h-0.5 w-2/3 bg-gradient-to-r from-transparent via-gray-500 to-transparent"></div>

      {/* Features Section */}
      <section className="flex flex-col items-center gap-12">
        <h2 className="text-2xl md:text-3xl font-semibold">Why Choose Patriva?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-blue-500/20 transition-all">
            <span className="text-4xl">🤝</span>
            <h3 className="mt-3 text-lg font-semibold">Fans Want to Help</h3>
            <p className="text-gray-400 text-sm mt-2">
              Your fans are ready to support your creative journey.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-blue-500/20 transition-all">
            <span className="text-4xl">💰</span>
            <h3 className="mt-3 text-lg font-semibold">Fans Want to Contribute</h3>
            <p className="text-gray-400 text-sm mt-2">
              Receive financial contributions directly from your audience.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-blue-500/20 transition-all">
            <span className="text-4xl">🤩</span>
            <h3 className="mt-3 text-lg font-semibold">Fans Want to Collaborate</h3>
            <p className="text-gray-400 text-sm mt-2">
              Collaborate with your fans on exciting projects and ideas.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
