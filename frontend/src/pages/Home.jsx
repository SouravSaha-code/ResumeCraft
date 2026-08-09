import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import FeatureCard from "../components/home/FeatureCard";
import Stats from "../components/home/Stats";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* =========================
          NAVBAR
      ========================= */}
      <Navbar />


      {/* =========================
          1. HERO SECTION
      ========================= */}
      <Hero />


      {/* =========================
          2. READY TO BUILD SECTION
      ========================= */}
      <section className="max-w-6xl mx-auto px-6 py-24">

        <div className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/30 p-10 md:p-16 text-center">

          {/* Background Glow */}
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />

          <div className="relative z-10">

            <p className="text-purple-400 font-semibold uppercase tracking-wider text-sm mb-4">
              Ready to Build Your Resume?
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Turn your experience into a
              <span className="text-purple-400">
                {" "}professional resume.
              </span>
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto mt-5 text-lg leading-relaxed">
              Create an ATS-friendly resume with AI assistance,
              professional templates, live preview and easy PDF export.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">

              <a
                href="/templates"
                className="px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 transition font-semibold shadow-lg shadow-purple-600/20"
              >
                Start Building →
              </a>

              <a
                href="/login"
                className="px-8 py-4 rounded-xl border border-slate-600 hover:border-purple-500 hover:bg-slate-900 transition font-semibold"
              >
                Login
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          3. FEATURES SECTION
      ========================= */}
      <section className="max-w-6xl mx-auto px-6 py-24">

        <div className="text-center mb-14">

          <p className="text-purple-400 font-semibold uppercase tracking-wider text-sm mb-3">
            Everything You Need
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Powerful Resume Features
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5 text-lg">
            Everything you need to create a professional,
            ATS-friendly resume and stand out from the competition.
          </p>

        </div>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          <FeatureCard
            title="ATS Friendly"
            description="Create resumes designed to work effectively with Applicant Tracking Systems."
          />

          <FeatureCard
            title="AI Powered"
            description="Generate professional summaries and receive intelligent suggestions to improve your resume."
          />

          <FeatureCard
            title="Live Preview"
            description="See your resume update instantly while you enter and edit your information."
          />

          <FeatureCard
            title="Professional Templates"
            description="Choose from multiple clean and professional resume templates."
          />

          <FeatureCard
            title="Easy Editing"
            description="Add education, experience, skills, projects and certifications with ease."
          />

          <FeatureCard
            title="PDF Export"
            description="Download your finished resume as a clean, professional A4 PDF."
          />

        </div>

      </section>


      {/* =========================
          4. AI SECTION
      ========================= */}
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-950/50 via-slate-900 to-slate-950 p-10 md:p-16">

          {/* Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
              ✨ AI Powered Resume Builder
            </div>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Make your resume
              <span className="text-purple-400">
                {" "}stronger with AI
              </span>
            </h2>

            <p className="text-gray-400 text-lg mt-5 max-w-2xl leading-relaxed">
              Get professional suggestions, improve your resume content,
              identify weak areas and make your resume more ATS-friendly.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          5. STATS SECTION
      ========================= */}
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <div className="text-center mb-12">

          <p className="text-purple-400 font-semibold uppercase tracking-wider text-sm mb-3">
            ResumeCraft By The Numbers
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Trusted by Resume Builders
          </h2>

        </div>

        <Stats />

      </section>


      {/* =========================
          6. FOOTER
      ========================= */}
      <footer className="border-t border-slate-800">

        <div className="max-w-6xl mx-auto px-6 py-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <div className="font-bold text-xl">
              ResumeCraft
              <span className="ml-1">🚀</span>
            </div>

            <p className="text-sm text-gray-500">
              Build better resumes. Build better opportunities.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}