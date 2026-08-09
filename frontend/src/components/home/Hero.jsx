import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6 py-20">

      <div className="max-w-6xl mx-auto text-center">

        {/* Main Heading */}

        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
          Build Your
          <span className="text-purple-500">
            {" "}Perfect Resume
          </span>
          <br />
          With AI
        </h1>


        {/* Description */}

        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mt-6">
          Create professional, ATS-friendly resumes in minutes.
          Get AI-powered suggestions, live preview, and
          downloadable PDF resumes.
        </p>


        {/* Buttons */}

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10">

          {/* GET STARTED */}

          <Link
            to="/login"
            className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition"
          >
            Get Started →
          </Link>


          {/* LIVE DEMO */}

          <Link
            to="/resume-builder"
            className="w-full sm:w-auto border border-purple-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-600 transition"
          >
            ▶ Live Demo
          </Link>

        </div>


        {/* Small Feature Text */}

        <div className="flex flex-wrap justify-center gap-6 mt-10 text-gray-400 text-sm">

          <span>
            ✓ ATS Friendly
          </span>

          <span>
            ✓ AI Powered
          </span>

          <span>
            ✓ Live Preview
          </span>

          <span>
            ✓ PDF Download
          </span>

        </div>

      </div>

    </section>
  );
}