import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-stone-800 mb-4">
          Welcome to <span className="text-amber-600">TaskFlow</span>
        </h1>
        {user ? (
          <>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-8">
              You're logged in as {user.email}. Head to your dashboard to manage
              your projects and tasks.
            </p>
            <Link
              to="/dashboard"
              className="inline-block bg-amber-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-amber-600 transition-colors"
            >
              Go to Dashboard
            </Link>
          </>
        ) : (
          <>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-8">
              Organize your projects, track tasks, and collaborate with your
              team – all in one simple dashboard.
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
          </>
        )}
      </section>

      {/* Rest of the page (features, etc.) – can be shown to everyone */}
      <section className="container mx-auto px-4 py-16">
        {/* ... features ... */}
      </section>
    </div>
  );
};

export default Home;
