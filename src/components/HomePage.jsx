const HomePage = ({ onGetStarted }) => {
  return (
    <>
      <main className="py-8 sm:py-13 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6 sm:mb-8 bg-white/20 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full text-sm sm:text-base">
            ✨ Automated Instagram Growth
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8">
            Grow Your Instagram<br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              On Autopilot
            </span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-blue-50 mb-6 sm:mb-8 max-w-xl sm:max-w-2xl mx-auto px-4 sm:px-0">
            AutoInsta Agent uses AI to find, create, and post engaging content to your
            Instagram daily — completely automatically.
          </p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={onGetStarted}
              className="bg-primary text-white border mt-10 px-6 py-2 rounded-full text-lg hover:bg-gray-900 transition-all"
            >
              Get Started Free →
            </button>
            {/* <button className="bg-white text-gray-800 px-8 py-3 rounded-full text-lg hover:bg-gray-50 transition-all">
              See Demo
            </button> */}
          </div>
        </div>
      </main>

      <div className="mx-auto  flex justify-center mt-4 sm:mt-6">
  <section className="py-6 sm:py-10 max-w-8xl bg-white/10 rounded-xl sm:rounded-3xl mx-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-4">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm">
            <div className="text-primary text-2xl sm:text-3xl mb-3 sm:mb-4">✨</div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2">AI-Powered Content</h3>
            <p className="text-sm sm:text-base text-gray-600">Our AI finds and creates engaging shorts tailored to your interests</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-primary text-3xl mb-4">🕒</div>
            <h3 className="text-xl font-semibold mb-2">Automated Posting</h3>
            <p className="text-gray-600">Set your schedule and let the agent handle daily posts</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-primary text-3xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-2">Growth Analytics</h3>
            <p className="text-gray-600">Track your engagement and watch your audience grow</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm mr-8">
            <div className="text-primary text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Zero Manual Work</h3>
            <p className="text-gray-600">No editing, no searching - completely hands-free</p>
          </div>
        </div>
      </section>


      </div>


      <div className="max-w-7xl mx-auto   text-center">
<h1 className="text-4xl font-bold mb-8  mt-12">
            How It Works<br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-xl text-white/50 ">
Get started in 3 simple steps            </span>
          </h1>


           <section className="py-10 w-full rounded-3xl mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl border border-gray-400 bg-gradient-to-br from-blue-300 to-blue-950 shadow">
            <div className="text-blue-900 text-5xl font-semibold mb-4">01</div>
            <h3 className="text-xl text-white/80 font-semibold mb-2">Tell Us Your Interests</h3>
            <p className="text-gray-300">Complete a quick survey about your content preferences and posting schedule</p>
          </div>
          <div className="p-6 rounded-xl border border-gray-400 bg-gradient-to-br from-gray-300 to-blue-300 shadow">
            <div className="text-blue-900 text-5xl font-semibold mb-4">02</div>
            <h3 className="text-xl text-white/80 font-semibold mb-2">AI Creates Content</h3>
            <p className="text-gray-600">Our AI finds trending videos and creates engaging shorts optimized for your audience</p>
          </div>
          <div className="p-6 rounded-xl border border-gray-400 bg-gradient-to-br from-blue-300 to-blue-950 shadow">
            <div className="text-blue-900 text-5xl font-semibold mb-4">03</div>
            <h3 className="text-xl text-white/80 font-semibold mb-2">Automatic Posting</h3>
            <p className="text-gray-300">Sit back while your personalized content is posted daily to grow your following</p>
          </div>
        </div>
      </section>

      </div>
  
      
    
    </>
  );
};

export default HomePage;