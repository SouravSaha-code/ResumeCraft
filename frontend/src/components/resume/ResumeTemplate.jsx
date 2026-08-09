export default function ResumeTemplate({
  template,
  formData,
  summary,
}) {
  const {
    name,
    email,
    phone,
    education,
    skills,
    experience,
  } = formData;

  const accent = template?.accent || "#2563eb";
  const font = template?.font || "Arial";
  const layout = template?.layout || "classic";

  const Section = ({ title, children }) => (
    <section className="mb-6">
      <h3
        className="font-bold text-sm uppercase tracking-widest mb-2"
        style={{ color: accent }}
      >
        {title}
      </h3>

      <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
        {children}
      </div>
    </section>
  );

  const Contact = () => (
    <div className="text-sm text-gray-600 mt-2">
      {email}
      {email && phone ? " • " : ""}
      {phone}
    </div>
  );

  const MainSections = () => (
    <>
      {summary && (
        <Section title="Professional Summary">
          {summary}
        </Section>
      )}

      <Section title="Education">
        {education || "Your education will appear here."}
      </Section>

      <Section title="Skills">
        {skills || "Your skills will appear here."}
      </Section>

      <Section title="Experience & Projects">
        {experience || "Your experience and projects will appear here."}
      </Section>
    </>
  );


  // =====================================================
  // CLASSIC
  // =====================================================

  if (layout === "classic") {
    return (
      <div
        className="bg-white min-h-[900px] p-10 text-gray-900"
        style={{
          fontFamily: font,
          borderTop: `6px solid ${accent}`,
        }}
      >
        <header className="border-b pb-5 mb-7">
          <h1 className="text-4xl font-bold">
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        <MainSections />
      </div>
    );
  }


  // =====================================================
  // ACADEMIC
  // =====================================================

  if (layout === "academic") {
    return (
      <div
        className="bg-white min-h-[900px] p-10 text-gray-900"
        style={{ fontFamily: font }}
      >
        <header className="text-center border-b-2 pb-6 mb-7">
          <h1 className="text-4xl font-bold">
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        {summary && (
          <Section title="Profile">
            {summary}
          </Section>
        )}

        <Section title="Education">
          {education || "Your education will appear here."}
        </Section>

        <Section title="Research / Projects">
          {experience || "Your projects will appear here."}
        </Section>

        <Section title="Technical Skills">
          {skills || "Your skills will appear here."}
        </Section>
      </div>
    );
  }


  // =====================================================
  // MODERN
  // =====================================================

  if (layout === "modern") {
    return (
      <div
        className="bg-white min-h-[900px] text-gray-900"
        style={{ fontFamily: font }}
      >
        <header
          className="p-10 text-white"
          style={{ backgroundColor: accent }}
        >
          <h1 className="text-4xl font-bold">
            {name || "Your Name"}
          </h1>

          <div className="text-sm mt-2 opacity-90">
            {email}
            {email && phone ? " • " : ""}
            {phone}
          </div>
        </header>

        <main className="p-10">
          <MainSections />
        </main>
      </div>
    );
  }


  // =====================================================
  // TWO COLUMN
  // =====================================================

  if (layout === "two-column") {
    return (
      <div
        className="bg-white min-h-[900px] grid grid-cols-3 text-gray-900"
        style={{ fontFamily: font }}
      >
        <aside
          className="p-7 text-white"
          style={{ backgroundColor: accent }}
        >
          <h1 className="text-3xl font-bold break-words">
            {name || "Your Name"}
          </h1>

          <div className="text-sm mt-4 break-words">
            {email}
          </div>

          <div className="text-sm mt-2">
            {phone}
          </div>

          <div className="mt-10">
            <h3 className="font-bold uppercase text-xs tracking-widest">
              Skills
            </h3>

            <p className="mt-3 text-sm whitespace-pre-line">
              {skills || "Your skills"}
            </p>
          </div>
        </aside>

        <main className="col-span-2 p-8">
          {summary && (
            <Section title="Profile">
              {summary}
            </Section>
          )}

          <Section title="Education">
            {education || "Your education"}
          </Section>

          <Section title="Experience">
            {experience || "Your experience"}
          </Section>
        </main>
      </div>
    );
  }


  // =====================================================
  // SIDEBAR LEFT
  // =====================================================

  if (layout === "sidebar-left") {
    return (
      <div
        className="bg-white min-h-[900px] grid grid-cols-4 text-gray-900"
        style={{ fontFamily: font }}
      >
        <aside
          className="col-span-1 p-6"
          style={{
            backgroundColor: `${accent}15`,
            borderRight: `5px solid ${accent}`,
          }}
        >
          <h1
            className="text-2xl font-bold break-words"
            style={{ color: accent }}
          >
            {name || "Your Name"}
          </h1>

          <div className="text-xs mt-4 break-words">
            {email}
          </div>

          <div className="text-xs mt-2">
            {phone}
          </div>

          <h3
            className="font-bold text-xs uppercase mt-10"
            style={{ color: accent }}
          >
            Skills
          </h3>

          <p className="text-sm mt-3 whitespace-pre-line">
            {skills || "Your skills"}
          </p>
        </aside>

        <main className="col-span-3 p-9">
          <MainSections />
        </main>
      </div>
    );
  }


  // =====================================================
  // SIDEBAR RIGHT
  // =====================================================

  if (layout === "sidebar-right") {
    return (
      <div
        className="bg-white min-h-[900px] grid grid-cols-4 text-gray-900"
        style={{ fontFamily: font }}
      >
        <main className="col-span-3 p-9">
          <h1
            className="text-4xl font-bold mb-2"
            style={{ color: accent }}
          >
            {name || "Your Name"}
          </h1>

          <Contact />

          <div className="mt-8">
            <MainSections />
          </div>
        </main>

        <aside
          className="p-6 text-white"
          style={{ backgroundColor: accent }}
        >
          <h3 className="font-bold uppercase text-xs tracking-widest">
            Contact
          </h3>

          <p className="text-sm mt-4 break-words">
            {email}
          </p>

          <p className="text-sm mt-2">
            {phone}
          </p>

          <h3 className="font-bold uppercase text-xs tracking-widest mt-10">
            Skills
          </h3>

          <p className="text-sm mt-4 whitespace-pre-line">
            {skills || "Your skills"}
          </p>
        </aside>
      </div>
    );
  }


  // =====================================================
  // TIMELINE
  // =====================================================

  if (layout === "timeline") {
    return (
      <div
        className="bg-white min-h-[900px] p-10 text-gray-900"
        style={{ fontFamily: font }}
      >
        <header className="mb-10">
          <h1
            className="text-4xl font-bold"
            style={{ color: accent }}
          >
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        {summary && (
          <Section title="Profile">
            {summary}
          </Section>
        )}

        <div
          className="border-l-4 pl-6"
          style={{ borderColor: accent }}
        >
          <Section title="Education">
            {education || "Your education"}
          </Section>

          <Section title="Experience & Projects">
            {experience || "Your experience"}
          </Section>

          <Section title="Skills">
            {skills || "Your skills"}
          </Section>
        </div>
      </div>
    );
  }


  // =====================================================
  // MINIMAL
  // =====================================================

  if (layout === "minimal") {
    return (
      <div
        className="bg-white min-h-[900px] p-12 text-gray-900"
        style={{ fontFamily: font }}
      >
        <h1 className="text-4xl font-light">
          {name || "Your Name"}
        </h1>

        <Contact />

        <div className="h-px bg-gray-300 my-8" />

        {summary && (
          <section className="mb-7">
            <p className="text-sm leading-relaxed">
              {summary}
            </p>
          </section>
        )}

        <div className="grid grid-cols-2 gap-8">
          <div>
            <Section title="Education">
              {education || "Your education"}
            </Section>

            <Section title="Skills">
              {skills || "Your skills"}
            </Section>
          </div>

          <div>
            <Section title="Experience">
              {experience || "Your experience"}
            </Section>
          </div>
        </div>
      </div>
    );
  }


  // =====================================================
  // COMPACT
  // =====================================================

  if (layout === "compact") {
    return (
      <div
        className="bg-white min-h-[900px] p-7 text-gray-900"
        style={{ fontFamily: font }}
      >
        <div className="flex justify-between items-start border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold">
              {name || "Your Name"}
            </h1>

            <Contact />
          </div>

          <div
            className="w-5 h-5 rounded-full"
            style={{ backgroundColor: accent }}
          />
        </div>

        <div className="mt-6">
          <MainSections />
        </div>
      </div>
    );
  }


  // =====================================================
  // TECH
  // =====================================================

  if (layout === "tech") {
    return (
      <div
        className="bg-white min-h-[900px] p-8 text-gray-900"
        style={{ fontFamily: font }}
      >
        <header
          className="p-6 rounded-lg mb-7"
          style={{
            backgroundColor: `${accent}12`,
            borderLeft: `6px solid ${accent}`,
          }}
        >
          <h1 className="text-3xl font-bold">
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        <MainSections />
      </div>
    );
  }


  // =====================================================
  // TECH DARK
  // =====================================================

  if (layout === "tech-dark") {
    return (
      <div
        className="bg-gray-950 min-h-[900px] p-9 text-white"
        style={{ fontFamily: font }}
      >
        <header className="border-b border-gray-700 pb-6 mb-7">
          <h1
            className="text-4xl font-bold"
            style={{ color: accent }}
          >
            {name || "Your Name"}
          </h1>

          <div className="text-gray-400 text-sm mt-2">
            {email}
            {email && phone ? " • " : ""}
            {phone}
          </div>
        </header>

        <div className="[&_*]:text-gray-300">
          {summary && (
            <Section title="PROFILE">
              {summary}
            </Section>
          )}

          <Section title="EDUCATION">
            {education || "Your education"}
          </Section>

          <Section title="SKILLS">
            {skills || "Your skills"}
          </Section>

          <Section title="EXPERIENCE">
            {experience || "Your experience"}
          </Section>
        </div>
      </div>
    );
  }


  // =====================================================
  // TERMINAL
  // =====================================================

  if (layout === "terminal") {
    return (
      <div
        className="bg-[#111827] min-h-[900px] p-8 text-green-400"
        style={{
          fontFamily:
            "monospace",
        }}
      >
        <div className="border border-green-500 p-6">

          <p className="text-green-500">
            $ whoami
          </p>

          <h1 className="text-3xl font-bold mt-2">
            {name || "Your Name"}
          </h1>

          <p className="mt-2 text-gray-400">
            {email}
            {email && phone ? " | " : ""}
            {phone}
          </p>

          <div className="mt-8">
            <p>$ cat profile.txt</p>

            {summary && (
              <p className="mt-3 text-gray-300">
                {summary}
              </p>
            )}
          </div>

          <div className="mt-7">
            <p>$ cat skills.txt</p>

            <p className="mt-3 text-gray-300 whitespace-pre-line">
              {skills || "Your skills"}
            </p>
          </div>

          <div className="mt-7">
            <p>$ cat experience.txt</p>

            <p className="mt-3 text-gray-300 whitespace-pre-line">
              {experience || "Your experience"}
            </p>
          </div>

          <div className="mt-7">
            <p>$ cat education.txt</p>

            <p className="mt-3 text-gray-300 whitespace-pre-line">
              {education || "Your education"}
            </p>
          </div>

        </div>
      </div>
    );
  }


  // =====================================================
  // EXECUTIVE
  // =====================================================

  if (layout === "executive") {
    return (
      <div
        className="bg-white min-h-[900px] p-12 text-gray-900"
        style={{ fontFamily: font }}
      >
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold uppercase tracking-widest">
            {name || "Your Name"}
          </h1>

          <Contact />

          <div
            className="w-24 h-1 mx-auto mt-5"
            style={{ backgroundColor: accent }}
          />
        </header>

        <MainSections />
      </div>
    );
  }


  // =====================================================
  // CORPORATE
  // =====================================================

  if (layout === "corporate") {
    return (
      <div
        className="bg-white min-h-[900px] p-10 text-gray-900"
        style={{ fontFamily: font }}
      >
        <header
          className="border-b-4 pb-6 mb-8"
          style={{ borderColor: accent }}
        >
          <h1 className="text-3xl font-bold">
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        <MainSections />
      </div>
    );
  }


  // =====================================================
  // FINANCE
  // =====================================================

  if (layout === "finance") {
    return (
      <div
        className="bg-white min-h-[900px] p-10 text-gray-900"
        style={{ fontFamily: font }}
      >
        <header className="border-b pb-5 mb-7">
          <h1 className="text-3xl font-bold">
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        <Section title="Professional Profile">
          {summary || "Your professional profile"}
        </Section>

        <Section title="Professional Experience">
          {experience || "Your experience"}
        </Section>

        <Section title="Education">
          {education || "Your education"}
        </Section>

        <Section title="Core Competencies">
          {skills || "Your skills"}
        </Section>
      </div>
    );
  }


  // =====================================================
  // MODERN SIDEBAR
  // =====================================================

  if (layout === "modern-sidebar") {
    return (
      <div
        className="bg-white min-h-[900px] grid grid-cols-3"
        style={{ fontFamily: font }}
      >
        <aside
          className="p-7 text-white"
          style={{
            backgroundColor: accent,
          }}
        >
          <h1 className="text-3xl font-bold">
            {name || "Your Name"}
          </h1>

          <p className="text-sm mt-5 break-words">
            {email}
          </p>

          <p className="text-sm mt-2">
            {phone}
          </p>

          <h3 className="font-bold mt-12 uppercase text-xs">
            Skills
          </h3>

          <p className="text-sm mt-4 whitespace-pre-line">
            {skills || "Your skills"}
          </p>
        </aside>

        <main className="col-span-2 p-9">
          {summary && (
            <Section title="About">
              {summary}
            </Section>
          )}

          <Section title="Experience">
            {experience || "Your experience"}
          </Section>

          <Section title="Education">
            {education || "Your education"}
          </Section>
        </main>
      </div>
    );
  }


  // =====================================================
  // CREATIVE
  // =====================================================

  if (layout === "creative") {
    return (
      <div
        className="bg-white min-h-[900px] p-10 text-gray-900"
        style={{
          fontFamily: font,
          borderLeft: `14px solid ${accent}`,
        }}
      >
        <h1 className="text-5xl font-black">
          {name || "Your Name"}
        </h1>

        <Contact />

        <div className="grid grid-cols-2 gap-8 mt-10">
          <div>
            {summary && (
              <Section title="About Me">
                {summary}
              </Section>
            )}

            <Section title="Experience">
              {experience || "Your experience"}
            </Section>
          </div>

          <div>
            <Section title="Education">
              {education || "Your education"}
            </Section>

            <Section title="Skills">
              {skills || "Your skills"}
            </Section>
          </div>
        </div>
      </div>
    );
  }


  // =====================================================
  // DESIGNER
  // =====================================================

  if (layout === "designer") {
    return (
      <div
        className="bg-gray-50 min-h-[900px] p-8 text-gray-900"
        style={{ fontFamily: font }}
      >
        <header
          className="p-8 rounded-3xl text-white"
          style={{
            backgroundColor: accent,
          }}
        >
          <p className="text-xs uppercase tracking-[0.3em]">
            Portfolio
          </p>

          <h1 className="text-5xl font-black mt-3">
            {name || "Your Name"}
          </h1>

          <p className="mt-3 text-sm">
            {email}
            {email && phone ? " • " : ""}
            {phone}
          </p>
        </header>

        <div className="grid grid-cols-2 gap-8 mt-8">
          <div>
            <Section title="Profile">
              {summary || "Your profile"}
            </Section>

            <Section title="Projects">
              {experience || "Your projects"}
            </Section>
          </div>

          <div>
            <Section title="Education">
              {education || "Your education"}
            </Section>

            <Section title="Skills">
              {skills || "Your skills"}
            </Section>
          </div>
        </div>
      </div>
    );
  }


  // =====================================================
  // PORTFOLIO
  // =====================================================

  if (layout === "portfolio") {
    return (
      <div
        className="bg-white min-h-[900px] text-gray-900"
        style={{ fontFamily: font }}
      >
        <header className="p-10">
          <p
            className="font-bold uppercase tracking-widest"
            style={{ color: accent }}
          >
            Portfolio / Resume
          </p>

          <h1 className="text-5xl font-bold mt-3">
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        <div
          className="h-2"
          style={{ backgroundColor: accent }}
        />

        <main className="p-10">
          <MainSections />
        </main>
      </div>
    );
  }


  // =====================================================
  // CREATIVE SIDEBAR
  // =====================================================

  if (layout === "creative-sidebar") {
    return (
      <div
        className="bg-white min-h-[900px] grid grid-cols-3"
        style={{ fontFamily: font }}
      >
        <aside className="p-7 bg-gray-100">
          <div
            className="w-20 h-20 rounded-full mb-5"
            style={{
              backgroundColor: accent,
            }}
          />

          <h1 className="text-2xl font-bold">
            {name || "Your Name"}
          </h1>

          <p className="text-xs mt-3 break-words">
            {email}
          </p>

          <p className="text-xs mt-2">
            {phone}
          </p>

          <h3
            className="font-bold text-xs uppercase mt-10"
            style={{ color: accent }}
          >
            Skills
          </h3>

          <p className="text-sm mt-3 whitespace-pre-line">
            {skills || "Your skills"}
          </p>
        </aside>

        <main className="col-span-2 p-9">
          {summary && (
            <Section title="About">
              {summary}
            </Section>
          )}

          <Section title="Experience">
            {experience || "Your experience"}
          </Section>

          <Section title="Education">
            {education || "Your education"}
          </Section>
        </main>
      </div>
    );
  }


  // =====================================================
  // ARTISTIC
  // =====================================================

  if (layout === "artistic") {
    return (
      <div
        className="bg-white min-h-[900px] p-10 text-gray-900"
        style={{
          fontFamily: font,
          background:
            `linear-gradient(135deg, ${accent}12, white 45%)`,
        }}
      >
        <header className="mb-10">
          <p
            className="text-sm italic"
            style={{ color: accent }}
          >
            Creative Professional
          </p>

          <h1 className="text-6xl font-bold mt-3">
            {name || "Your Name"}
          </h1>

          <Contact />
        </header>

        <div className="grid grid-cols-2 gap-10">
          <div>
            <Section title="Story">
              {summary || "Your story"}
            </Section>

            <Section title="Work">
              {experience || "Your work"}
            </Section>
          </div>

          <div>
            <Section title="Education">
              {education || "Your education"}
            </Section>

            <Section title="Expertise">
              {skills || "Your skills"}
            </Section>
          </div>
        </div>
      </div>
    );
  }


  // =====================================================
  // BOLD
  // =====================================================

  if (layout === "bold") {
    return (
      <div
        className="bg-white min-h-[900px] text-gray-900"
        style={{ fontFamily: font }}
      >
        <header
          className="p-10 text-white"
          style={{
            backgroundColor: accent,
          }}
        >
          <h1 className="text-6xl font-black">
            {name || "YOUR NAME"}
          </h1>

          <p className="mt-3">
            {email}
            {email && phone ? " • " : ""}
            {phone}
          </p>
        </header>

        <main className="p-10">
          <div className="grid grid-cols-2 gap-10">
            <div>
              {summary && (
                <Section title="PROFILE">
                  {summary}
                </Section>
              )}

              <Section title="EXPERIENCE">
                {experience || "Your experience"}
              </Section>
            </div>

            <div>
              <Section title="EDUCATION">
                {education || "Your education"}
              </Section>

              <Section title="SKILLS">
                {skills || "Your skills"}
              </Section>
            </div>
          </div>
        </main>
      </div>
    );
  }


  // =====================================================
  // FALLBACK
  // =====================================================

  return (
    <div
      className="bg-white min-h-[900px] p-10"
      style={{ fontFamily: font }}
    >
      <h1
        className="text-4xl font-bold"
        style={{ color: accent }}
      >
        {name || "Your Name"}
      </h1>

      <Contact />

      <div className="mt-8">
        <MainSections />
      </div>
    </div>
  );
}