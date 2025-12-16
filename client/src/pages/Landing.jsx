import { Link } from "react-router-dom";

function Landing() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-[#f3efe9] text-gray-900 px-6">
      
      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto flex justify-between items-center py-6">
        <h1 className="text-xl font-semibold tracking-tight">
          Civic<span className="text-emerald-600">Fix</span>
        </h1>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center mt-10">
        
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-6">
            Transparent <br /> Civic Issue Management
          </h2>

          <p className="text-gray-600 max-w-md mb-8">
            CivicFix enables citizens to report public issues like potholes,
            garbage, and streetlight failures with full transparency and
            accountability.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4 flex-wrap">

            {/* NOT LOGGED IN */}
            {!user && (
              <>
                <Link
                  to="/register"
                  className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700"
                >
                  Report Issues
                </Link>
                <Link
                  to="/login"
                  className="border border-gray-400 px-6 py-3 rounded-lg font-medium hover:bg-gray-100"
                >
                  Login
                </Link>
              </>
            )}

            {/* CITIZEN */}
            {user?.role === "citizen" && (
              <>
                <Link
                  to="/report"
                  className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700"
                >
                  Report an Issue
                </Link>
                <Link
                  to="/citizen"
                  className="border border-gray-400 px-6 py-3 rounded-lg font-medium hover:bg-gray-100"
                >
                  My Reports
                </Link>
              </>
            )}

            {/* AUTHORITY */}
            {user?.role === "authority" && (
              <Link
                to="/authority"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
              >
                Authority Dashboard
              </Link>
            )}

            {/* ADMIN */}
            {user?.role === "admin" && (
              <>
                <Link
                  to="/admin"
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700"
                >
                  Admin Dashboard
                </Link>
                <Link
                  to="/analytics"
                  className="border border-purple-400 px-6 py-3 rounded-lg font-medium hover:bg-purple-100"
                >
                  Analytics
                </Link>
              </>
            )}
          </div>
        </div>

        {/* RIGHT FEATURE CARDS */}
        <div className="grid gap-6">
          
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-semibold mb-2">Issue Tracking</h3>
            <p className="text-gray-500 text-sm">
              Track reported issues with real-time status updates and location data.
            </p>
          </div>

          <div className="bg-neutral-900 text-white rounded-2xl shadow-md p-6">
            <h3 className="font-semibold mb-2">Authority Actions</h3>
            <p className="text-gray-300 text-sm">
              Authorities can verify, assign, and resolve issues efficiently.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-semibold mb-2">Admin Analytics</h3>
            <p className="text-gray-500 text-sm">
              City-wide analytics, issue trends, and performance insights.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Landing;
