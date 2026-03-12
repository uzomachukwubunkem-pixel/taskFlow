// ============================================
// HOME PAGE (Landing Page)
// ============================================
// A public page that introduces the app and encourages signup/login.

import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-stone-50 to-stone-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-stone-800 mb-4">
          Welcome to <span className="text-amber-600">TaskFlow</span>
        </h1>
        <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-8">
          Organize your projects, track tasks, and collaborate with your team –
          all in one simple dashboard.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/signup"
            className="bg-amber-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-amber-600 transition-colors"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="bg-white text-stone-700 px-6 py-3 rounded-lg text-lg border border-stone-300 hover:bg-stone-50 transition-colors"
          >
            Log In
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-stone-800 mb-12">
          Why Choose TaskFlow?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-200 text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-stone-800 mb-2">
              Project Overview
            </h3>
            <p className="text-stone-600">
              See all your projects at a glance with progress bars and key
              metrics.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-200 text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-semibold text-stone-800 mb-2">
              Task Management
            </h3>
            <p className="text-stone-600">
              Create, assign, and track tasks with priority and status labels.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-200 text-center">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-stone-800 mb-2">
              Calendar View
            </h3>
            <p className="text-stone-600">
              Visualize your tasks on a calendar and never miss a deadline.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-amber-500 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to boost your productivity?
          </h2>
          <p className="text-xl text-amber-100 mb-6">
            Join TaskFlow today and start organizing your work.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-amber-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-stone-50 transition-colors"
          >
            Sign Up Now – It's Free
          </Link>
        </div>
      </section>

    
    </div>
  );
};

export default Home;
