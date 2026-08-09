import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Dashboard() {

  const navigate = useNavigate();


  // =====================================================
  // USER
  // =====================================================

  const [user, setUser] = useState(null);


  // =====================================================
  // ATS SCORE
  // =====================================================

  const [atsScore, setAtsScore] = useState(null);


  // =====================================================
  // LOAD USER + ATS SCORE
  // =====================================================

  useEffect(() => {

    const savedUser =
      localStorage.getItem("user");


    if (savedUser) {

      try {

        setUser(
          JSON.parse(savedUser)
        );

      } catch {

        setUser(null);

      }

    }


    const savedATS =
      localStorage.getItem("atsScore");


    if (savedATS) {

      setAtsScore(
        Number(savedATS)
      );

    }

  }, []);


  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");

  };


  // =====================================================
  // CHECK RESUME
  // =====================================================

  const hasResume =
    !!localStorage.getItem(
      "resumeData"
    );


  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="min-h-screen bg-gray-950 text-white">


      {/* =================================================
          HEADER
      ================================================= */}

      <header className="border-b border-gray-800 bg-gray-900">

        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div>

            <h1 className="text-2xl font-bold">
              ResumeCraft
            </h1>

            <p className="text-gray-400 text-sm">
              AI-powered resume builder
            </p>

          </div>


          <button
            onClick={handleLogout}
            className="border border-red-500 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
          >
            Logout
          </button>

        </div>

      </header>


      {/* =================================================
          MAIN
      ================================================= */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* =================================================
            WELCOME
        ================================================= */}

        <div className="mb-10">

          <p className="text-purple-400 font-medium">
            Dashboard
          </p>


          <h2 className="text-4xl font-bold mt-2">

            Welcome
            {user?.name
              ? `, ${user.name}`
              : ""} 👋

          </h2>


          <p className="text-gray-400 mt-3">
            Create, improve and download your professional resume.
          </p>

        </div>


        {/* =================================================
            MAIN ACTION
        ================================================= */}

        <div className="bg-gradient-to-r from-purple-700 to-indigo-700 rounded-2xl p-8 mb-10">

          <p className="text-purple-200 font-medium">
            Ready to build your career?
          </p>


          <h3 className="text-3xl font-bold mt-2">
            Create your professional resume
          </h3>


          <p className="text-purple-100 mt-3 max-w-2xl">
            Use our AI-powered builder to create an
            ATS-friendly resume and download it as a PDF.
          </p>


          <Link
            to="/resume-builder"
            className="inline-block mt-6 bg-white text-purple-700 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            {hasResume
              ? "Continue Editing →"
              : "Create Resume →"}
          </Link>

        </div>


        {/* =================================================
            FEATURE CARDS
        ================================================= */}

        <div className="grid md:grid-cols-3 gap-6">


          {/* RESUME BUILDER */}

          <Link
            to="/resume-builder"
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-purple-500 hover:-translate-y-1 transition"
          >

            <div className="text-4xl mb-4">
              📄
            </div>


            <h3 className="text-xl font-bold">
              Resume Builder
            </h3>


            <p className="text-gray-400 mt-2">
              Build a professional resume with live preview.
            </p>


            <div className="text-purple-400 mt-5 font-semibold">
              Start Building →
            </div>

          </Link>


          {/* AI SUMMARY */}

          <Link
            to="/resume-builder"
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-purple-500 hover:-translate-y-1 transition"
          >

            <div className="text-4xl mb-4">
              ✨
            </div>


            <h3 className="text-xl font-bold">
              AI Summary
            </h3>


            <p className="text-gray-400 mt-2">
              Generate a professional career summary using AI.
            </p>


            <div className="text-purple-400 mt-5 font-semibold">
              Try AI →
            </div>

          </Link>


          {/* ATS */}

          <Link
            to="/resume-builder"
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 hover:-translate-y-1 transition"
          >

            <div className="text-4xl mb-4">
              📊
            </div>


            <h3 className="text-xl font-bold">
              ATS Analyzer
            </h3>


            <p className="text-gray-400 mt-2">
              Check how well your resume is optimized for ATS.
            </p>


            <div className="text-blue-400 mt-5 font-semibold">
              Analyze Resume →
            </div>

          </Link>

        </div>


        {/* =================================================
            RESUME STATUS
        ================================================= */}

        <div className="mt-10 bg-gray-900 border border-gray-800 rounded-xl p-6">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <div>

              <h3 className="text-xl font-bold">
                Your Resume
              </h3>


              {hasResume ? (

                <p className="text-green-400 mt-2">
                  ✓ Resume data saved
                </p>

              ) : (

                <p className="text-gray-400 mt-2">
                  You haven't created a resume yet.
                </p>

              )}

            </div>


            <Link
              to="/resume-builder"
              className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold text-center"
            >
              {hasResume
                ? "Continue Editing"
                : "Create Resume"}
            </Link>

          </div>

        </div>


        {/* =================================================
            STATS
        ================================================= */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">


          {/* RESUME */}

          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">

            <p className="text-gray-400 text-sm">
              Resume
            </p>


            <p className="text-2xl font-bold mt-2">

              {hasResume
                ? "1"
                : "0"}

            </p>

          </div>


          {/* AI */}

          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">

            <p className="text-gray-400 text-sm">
              AI Tools
            </p>


            <p className="text-2xl font-bold mt-2">
              1
            </p>

          </div>


          {/* PDF */}

          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">

            <p className="text-gray-400 text-sm">
              PDF Export
            </p>


            <p className="text-2xl font-bold mt-2">
              ✓
            </p>

          </div>


          {/* ATS */}

          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">

            <p className="text-gray-400 text-sm">
              ATS Score
            </p>


            <p className="text-2xl font-bold mt-2 text-blue-400">

              {atsScore !== null
                ? `${atsScore}/100`
                : "Not analyzed"}

            </p>

          </div>

        </div>


        {/* =================================================
            ATS INFORMATION
        ================================================= */}

        {atsScore !== null && (

          <div className="mt-8 bg-gray-900 border border-gray-800 rounded-xl p-6">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

              <div>

                <h3 className="text-xl font-bold">
                  Latest ATS Score
                </h3>


                <p className="text-gray-400 mt-2">
                  Your most recent resume analysis score.
                </p>

              </div>


              <div className="text-4xl font-bold text-blue-400">
                {atsScore}/100
              </div>

            </div>


            <div className="w-full bg-gray-700 rounded-full h-3 mt-6">

              <div
                className="bg-blue-500 h-3 rounded-full"
                style={{
                  width: `${atsScore}%`,
                }}
              />

            </div>


            <Link
              to="/resume-builder"
              className="inline-block mt-5 text-blue-400 hover:underline"
            >
              Improve your score →
            </Link>

          </div>

        )}

      </main>

    </div>

  );
}