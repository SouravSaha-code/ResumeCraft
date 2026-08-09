import React from "react";

/*
=========================================================
RESUMECRAFT TEMPLATE RENDERER
30 TEMPLATE IDs
30 DIFFERENT STRUCTURES
=========================================================
*/

export default function TemplateRenderer({
  templateId = 1,
  data = {},
  preview = false,
}) {
  const id = Number(templateId);

  const resume = normalizeData(data);

  switch (id) {
    case 1:
      return <Layout01 data={resume} preview={preview} />;

    case 2:
      return <Layout02 data={resume} preview={preview} />;

    case 3:
      return <Layout03 data={resume} preview={preview} />;

    case 4:
      return <Layout04 data={resume} preview={preview} />;

    case 5:
      return <Layout05 data={resume} preview={preview} />;

    case 6:
      return <Layout06 data={resume} preview={preview} />;

    case 7:
      return <Layout07 data={resume} preview={preview} />;

    case 8:
      return <Layout08 data={resume} preview={preview} />;

    case 9:
      return <Layout09 data={resume} preview={preview} />;

    case 10:
      return <Layout10 data={resume} preview={preview} />;

    case 11:
      return <Layout11 data={resume} preview={preview} />;

    case 12:
      return <Layout12 data={resume} preview={preview} />;

    case 13:
      return <Layout13 data={resume} preview={preview} />;

    case 14:
      return <Layout14 data={resume} preview={preview} />;

    case 15:
      return <Layout15 data={resume} preview={preview} />;

    case 16:
      return <Layout16 data={resume} preview={preview} />;

    case 17:
      return <Layout17 data={resume} preview={preview} />;

    case 18:
      return <Layout18 data={resume} preview={preview} />;

    case 19:
      return <Layout19 data={resume} preview={preview} />;

    case 20:
      return <Layout20 data={resume} preview={preview} />;

    case 21:
      return <Layout21 data={resume} preview={preview} />;

    case 22:
      return <Layout22 data={resume} preview={preview} />;

    case 23:
      return <Layout23 data={resume} preview={preview} />;

    case 24:
      return <Layout24 data={resume} preview={preview} />;

    case 25:
      return <Layout25 data={resume} preview={preview} />;

    case 26:
      return <Layout26 data={resume} preview={preview} />;

    case 27:
      return <Layout27 data={resume} preview={preview} />;

    case 28:
      return <Layout28 data={resume} preview={preview} />;

    case 29:
      return <Layout29 data={resume} preview={preview} />;

    case 30:
      return <Layout30 data={resume} preview={preview} />;

    default:
      return <Layout01 data={resume} preview={preview} />;
  }
}

/* =====================================================
DATA NORMALIZATION
===================================================== */

function normalizeData(data) {
  const personal = data.personal || {};

  return {
    name: personal.name || data.name || "Your Name",

    title:
      personal.title ||
      data.title ||
      "Professional Title",

    email:
      personal.email ||
      data.email ||
      "hello@example.com",

    phone:
      personal.phone ||
      data.phone ||
      "+91 98765 43210",

    location:
      personal.location ||
      data.location ||
      "Kolkata, India",

    linkedin:
      personal.linkedin ||
      data.linkedin ||
      "",

    website:
      personal.website ||
      data.website ||
      "",

    photo:
      personal.photo ||
      data.photo ||
      "",

    summary:
      data.summary ||
      "Results-driven professional with strong communication, analytical and problem-solving skills.",

    education: Array.isArray(data.education)
      ? data.education
      : parseEducation(data.education),

    experience: Array.isArray(data.experience)
      ? data.experience
      : parseExperience(data.experience),

    skills: Array.isArray(data.skills)
      ? data.skills
      : parseLines(data.skills),

    languages: Array.isArray(data.languages)
      ? data.languages
      : parseLines(data.languages),

    projects: Array.isArray(data.projects)
      ? data.projects
      : [],

    certifications: Array.isArray(data.certifications)
      ? data.certifications
      : [],
  };
}

function parseLines(value) {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value;
  }

  return String(value)
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
}

function parseEducation(value) {
  if (!value) return [];

  const lines = String(value)
    .split("\n")
    .filter(Boolean);

  return [
    {
      degree: lines[0] || "Bachelor of Technology",
      school: lines[1] || "University",
      year: lines[2] || "2022 - 2026",
      description: lines.slice(3).join(" "),
    },
  ];
}

function parseExperience(value) {
  if (!value) return [];

  const lines = String(value)
    .split("\n")
    .filter(Boolean);

  return [
    {
      position: lines[0] || "Software Developer",
      company: lines[0]?.split("—")[1] || "Company",
      duration: lines[1] || "2025 - Present",
      description: lines.slice(2).join(" "),
    },
  ];
}

/* =====================================================
COMMON
===================================================== */

function Page({ children, className = "" }) {
  return (
    <div
      className={`resume-page bg-white text-gray-900 min-h-[1050px] w-full overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

function Contact({ data, center = false }) {
  return (
    <div
      className={`flex flex-wrap gap-3 text-xs text-gray-600 ${
        center ? "justify-center" : ""
      }`}
    >
      {data.email && <span>✉ {data.email}</span>}
      {data.phone && <span>☎ {data.phone}</span>}
      {data.location && <span>📍 {data.location}</span>}
      {data.linkedin && <span>in {data.linkedin}</span>}
      {data.website && <span>🌐 {data.website}</span>}
    </div>
  );
}

function SectionTitle({ children, dark = false }) {
  return (
    <h2
      className={`text-sm font-bold uppercase tracking-[0.18em] mb-3 pb-1 border-b ${
        dark
          ? "text-white border-white/30"
          : "text-gray-900 border-gray-300"
      }`}
    >
      {children}
    </h2>
  );
}

function Summary({ data }) {
  if (!data.summary) return null;

  return (
    <section className="mb-6">
      <SectionTitle>Profile</SectionTitle>
      <p className="text-xs leading-5 text-gray-700">
        {data.summary}
      </p>
    </section>
  );
}

function Education({ data }) {
  if (!data.education?.length) return null;

  return (
    <section className="mb-6">
      <SectionTitle>Education</SectionTitle>

      {data.education.map((item, index) => (
        <div key={index} className="mb-4">
          <div className="flex justify-between gap-3">
            <strong className="text-xs">
              {item.degree}
            </strong>

            <span className="text-[10px] text-gray-500">
              {item.year}
            </span>
          </div>

          <div className="text-xs font-medium text-gray-700">
            {item.school}
          </div>

          {item.description && (
            <p className="text-[11px] text-gray-600 mt-1 leading-4">
              {item.description}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}

function Experience({ data }) {
  if (!data.experience?.length) return null;

  return (
    <section className="mb-6">
      <SectionTitle>Experience</SectionTitle>

      {data.experience.map((item, index) => (
        <div key={index} className="mb-5">
          <div className="flex justify-between gap-3">
            <strong className="text-xs">
              {item.position}
            </strong>

            <span className="text-[10px] text-gray-500">
              {item.duration}
            </span>
          </div>

          <div className="text-xs font-semibold text-gray-700">
            {item.company}
          </div>

          {item.description && (
            <p className="text-[11px] text-gray-600 mt-1 leading-4">
              {item.description}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}

function Skills({ data, pills = false }) {
  if (!data.skills?.length) return null;

  return (
    <section className="mb-6">
      <SectionTitle>Skills</SectionTitle>

      <div
        className={
          pills
            ? "flex flex-wrap gap-1"
            : "grid grid-cols-2 gap-x-3 gap-y-1"
        }
      >
        {data.skills.filter(Boolean).map((skill, index) => (
          <span
            key={index}
            className={
              pills
                ? "text-[10px] bg-gray-100 border border-gray-300 rounded-full px-2 py-1"
                : "text-[11px]"
            }
          >
            {pills ? skill : `• ${skill}`}
          </span>
        ))}
      </div>
    </section>
  );
}

function Languages({ data }) {
  if (!data.languages?.length) return null;

  return (
    <section className="mb-6">
      <SectionTitle>Languages</SectionTitle>

      {data.languages.filter(Boolean).map((language, index) => (
        <div
          key={index}
          className="text-[11px] mb-1"
        >
          • {language}
        </div>
      ))}
    </section>
  );
}

function Projects({ data }) {
  if (!data.projects?.length) return null;

  return (
    <section className="mb-6">
      <SectionTitle>Projects</SectionTitle>

      {data.projects.map((project, index) => (
        <div key={index} className="mb-4">
          <strong className="text-xs">
            {project.name}
          </strong>

          <p className="text-[11px] leading-4 text-gray-600 mt-1">
            {project.description}
          </p>
        </div>
      ))}
    </section>
  );
}

function Certifications({ data }) {
  if (!data.certifications?.length) return null;

  return (
    <section className="mb-6">
      <SectionTitle>Certifications</SectionTitle>

      {data.certifications.map((item, index) => (
        <div key={index} className="mb-3">
          <strong className="text-xs">
            {item.name}
          </strong>

          <p className="text-[10px] text-gray-600">
            {item.issuer}
            {item.year ? ` • ${item.year}` : ""}
          </p>
        </div>
      ))}
    </section>
  );
}

/* =====================================================
01 CLASSIC
===================================================== */

function Layout01({ data }) {
  return (
    <Page className="p-10">
      <header className="text-center border-b-2 border-gray-900 pb-5 mb-6">
        {data.photo && (
          <img
            src={data.photo}
            className="w-24 h-24 rounded-full object-cover mx-auto mb-3"
            alt=""
          />
        )}

        <h1 className="text-3xl font-black uppercase">
          {data.name}
        </h1>

        <p className="text-sm text-gray-600 mt-1">
          {data.title}
        </p>

        <div className="mt-3">
          <Contact data={data} center />
        </div>
      </header>

      <Summary data={data} />
      <Education data={data} />
      <Experience data={data} />
      <Projects data={data} />
      <Skills data={data} />
      <Languages data={data} />
    </Page>
  );
}

/* =====================================================
02 MODERN TWO COLUMN
===================================================== */

function Layout02({ data }) {
  return (
    <Page>
      <header className="bg-slate-900 text-white p-8">
        <div className="flex items-center gap-5">
          {data.photo && (
            <img
              src={data.photo}
              className="w-24 h-24 rounded-xl object-cover"
              alt=""
            />
          )}

          <div>
            <h1 className="text-3xl font-black">
              {data.name}
            </h1>

            <p className="text-yellow-400">
              {data.title}
            </p>

            <div className="mt-3">
              <Contact data={data} />
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-[35%_65%]">
        <aside className="bg-slate-800 text-white p-6 min-h-[900px]">
          <Skills data={data} />
          <Languages data={data} />
          <Certifications data={data} />
        </aside>

        <main className="p-7">
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>
      </div>
    </Page>
  );
}

/* =====================================================
03 PHOTO CARD
===================================================== */

function Layout03({ data }) {
  return (
    <Page className="p-8 bg-gray-50">
      <div className="bg-white rounded-3xl p-8 shadow-sm">
        <div className="text-center">
          {data.photo ? (
            <img
              src={data.photo}
              className="w-32 h-32 rounded-full object-cover mx-auto border-8 border-yellow-400"
              alt=""
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-yellow-100 mx-auto" />
          )}

          <h1 className="text-3xl font-black mt-4">
            {data.name}
          </h1>

          <span className="inline-block bg-yellow-400 px-5 py-2 mt-2 font-bold text-sm">
            {data.title}
          </span>

          <div className="mt-4">
            <Contact data={data} center />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-8">
          <div>
            <Education data={data} />
            <Experience data={data} />
          </div>

          <div>
            <Summary data={data} />
            <Projects data={data} />
            <Skills data={data} pills />
          </div>
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
04 LEFT SIDEBAR
===================================================== */

function Layout04({ data }) {
  return (
    <Page className="grid grid-cols-[32%_68%]">
      <aside className="bg-[#183b43] text-white p-6">
        {data.photo && (
          <img
            src={data.photo}
            className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-white"
            alt=""
          />
        )}

        <h1 className="text-2xl font-bold text-center mt-4">
          {data.name}
        </h1>

        <p className="text-center text-sm text-gray-300">
          {data.title}
        </p>

        <div className="mt-6">
          <h3 className="text-xs font-bold uppercase tracking-widest mb-3">
            Contact
          </h3>

          <div className="text-[10px] space-y-2">
            <div>{data.email}</div>
            <div>{data.phone}</div>
            <div>{data.location}</div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-xs font-bold uppercase tracking-widest mb-3">
            Skills
          </h3>

          {data.skills.map((skill, index) => (
            <div key={index} className="text-[10px] mb-2">
              • {skill}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <h3 className="text-xs font-bold uppercase tracking-widest mb-3">
            Languages
          </h3>

          {data.languages.map((language, index) => (
            <div key={index} className="text-[10px] mb-2">
              • {language}
            </div>
          ))}
        </div>
      </aside>

      <main className="p-8">
        <Summary data={data} />
        <Experience data={data} />
        <Education data={data} />
        <Projects data={data} />
        <Certifications data={data} />
      </main>
    </Page>
  );
}

/* =====================================================
05 EXECUTIVE
===================================================== */

function Layout05({ data }) {
  return (
    <Page className="p-10">
      <header className="border-l-8 border-purple-700 pl-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black">
              {data.name}
            </h1>

            <p className="text-purple-700 text-lg">
              {data.title}
            </p>
          </div>

          {data.photo && (
            <img
              src={data.photo}
              className="w-24 h-24 rounded-full object-cover"
              alt=""
            />
          )}
        </div>
      </header>

      <div className="mt-4 mb-7">
        <Contact data={data} />
      </div>

      <Summary data={data} />
      <Experience data={data} />
      <Education data={data} />

      <div className="grid grid-cols-2 gap-8">
        <Skills data={data} />
        <Languages data={data} />
      </div>

      <Projects data={data} />
    </Page>
  );
}

/* =====================================================
06 CENTERED MINIMAL
===================================================== */

function Layout06({ data }) {
  return (
    <Page className="p-12">
      <header className="text-center mb-10">
        <h1 className="text-5xl font-light tracking-tight">
          {data.name}
        </h1>

        <div className="text-sm uppercase tracking-[0.3em] mt-3">
          {data.title}
        </div>

        <div className="h-px bg-gray-900 w-24 mx-auto my-5" />

        <Contact data={data} center />
      </header>

      <div className="max-w-3xl mx-auto">
        <Summary data={data} />
        <Experience data={data} />
        <Education data={data} />

        <div className="grid grid-cols-2 gap-10">
          <Skills data={data} />
          <Languages data={data} />
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
07 TIMELINE
===================================================== */

function Layout07({ data }) {
  return (
    <Page className="p-9">
      <header className="flex gap-5 items-center border-b pb-6 mb-7">
        {data.photo && (
          <img
            src={data.photo}
            className="w-24 h-24 rounded-full object-cover"
            alt=""
          />
        )}

        <div>
          <h1 className="text-3xl font-black">
            {data.name}
          </h1>

          <p className="text-blue-600 font-semibold">
            {data.title}
          </p>

          <div className="mt-2">
            <Contact data={data} />
          </div>
        </div>
      </header>

      <Summary data={data} />

      <section className="mb-7">
        <SectionTitle>Career Timeline</SectionTitle>

        {data.experience.map((item, index) => (
          <div
            key={index}
            className="relative pl-7 border-l-2 border-blue-500 pb-6"
          >
            <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-blue-500" />

            <div className="text-[10px] text-blue-600 font-bold">
              {item.duration}
            </div>

            <strong className="text-xs">
              {item.position}
            </strong>

            <div className="text-xs">
              {item.company}
            </div>

            <p className="text-[11px] text-gray-600 mt-1">
              {item.description}
            </p>
          </div>
        ))}
      </section>

      <Education data={data} />
      <Skills data={data} />
    </Page>
  );
}

/* =====================================================
08 TOP PHOTO BANNER
===================================================== */

function Layout08({ data }) {
  return (
    <Page>
      <div className="relative bg-indigo-900 text-white p-8">
        <div className="absolute right-8 top-8">
          {data.photo && (
            <img
              src={data.photo}
              className="w-28 h-28 rounded-full object-cover border-4 border-white"
              alt=""
            />
          )}
        </div>

        <div className="pr-36">
          <h1 className="text-4xl font-black">
            {data.name}
          </h1>

          <p className="text-indigo-200 mt-1">
            {data.title}
          </p>

          <div className="mt-5">
            <Contact data={data} />
          </div>
        </div>
      </div>

      <div className="p-8">
        <Summary data={data} />

        <div className="grid grid-cols-[60%_40%] gap-8">
          <div>
            <Experience data={data} />
            <Projects data={data} />
          </div>

          <div>
            <Education data={data} />
            <Skills data={data} pills />
            <Languages data={data} />
          </div>
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
09 BOXED SECTIONS
===================================================== */

function Layout09({ data }) {
  return (
    <Page className="p-8">
      <header className="text-center mb-7">
        <h1 className="text-4xl font-black">
          {data.name}
        </h1>

        <p className="text-orange-600 font-bold mt-1">
          {data.title}
        </p>

        <div className="mt-3">
          <Contact data={data} center />
        </div>
      </header>

      <div className="grid grid-cols-2 gap-5">
        <div className="border-2 border-gray-900 p-5">
          <Summary data={data} />
        </div>

        <div className="border-2 border-gray-900 p-5">
          <Skills data={data} pills />
        </div>

        <div className="border-2 border-gray-900 p-5">
          <Experience data={data} />
        </div>

        <div className="border-2 border-gray-900 p-5">
          <Education data={data} />
        </div>

        <div className="border-2 border-gray-900 p-5">
          <Projects data={data} />
        </div>

        <div className="border-2 border-gray-900 p-5">
          <Languages data={data} />
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
10 SPLIT HEADER
===================================================== */

function Layout10({ data }) {
  return (
    <Page className="p-9">
      <header className="grid grid-cols-2 mb-8">
        <div className="bg-black text-white p-7">
          <h1 className="text-3xl font-black">
            {data.name}
          </h1>

          <p className="text-gray-300 mt-2">
            {data.title}
          </p>
        </div>

        <div className="bg-gray-100 p-7 flex items-center">
          <Contact data={data} />
        </div>
      </header>

      <div className="grid grid-cols-[65%_35%] gap-8">
        <main>
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>

        <aside>
          {data.photo && (
            <img
              src={data.photo}
              className="w-full aspect-square object-cover mb-7"
              alt=""
            />
          )}

          <Skills data={data} pills />
          <Languages data={data} />
        </aside>
      </div>
    </Page>
  );
}

/* =====================================================
11 LEFT ACCENT
===================================================== */

function Layout11({ data }) {
  return (
    <Page className="p-10 border-t-[14px] border-green-600">
      <h1 className="text-4xl font-black">
        {data.name}
      </h1>

      <p className="text-green-700 font-bold">
        {data.title}
      </p>

      <div className="my-4">
        <Contact data={data} />
      </div>

      <div className="grid grid-cols-3 gap-8 mt-8">
        <aside>
          {data.photo && (
            <img
              src={data.photo}
              className="w-full aspect-square object-cover rounded-lg mb-6"
              alt=""
            />
          )}

          <Skills data={data} />
          <Languages data={data} />
        </aside>

        <main className="col-span-2">
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>
      </div>
    </Page>
  );
}

/* =====================================================
12 CORPORATE
===================================================== */

function Layout12({ data }) {
  return (
    <Page className="p-10">
      <header className="border-b-4 border-blue-700 pb-5">
        <h1 className="text-3xl font-black uppercase">
          {data.name}
        </h1>

        <div className="flex justify-between mt-2">
          <p className="text-blue-700 font-semibold">
            {data.title}
          </p>

          <Contact data={data} />
        </div>
      </header>

      <div className="grid grid-cols-[30%_70%] gap-8 mt-8">
        <aside className="bg-blue-50 p-5">
          <Skills data={data} />
          <Languages data={data} />
          <Certifications data={data} />
        </aside>

        <main>
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>
      </div>
    </Page>
  );
}

/* =====================================================
13 CREATIVE
===================================================== */

function Layout13({ data }) {
  return (
    <Page className="p-8">
      <header className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-3xl p-8">
        <div className="flex items-center gap-6">
          {data.photo && (
            <img
              src={data.photo}
              className="w-28 h-28 rounded-2xl object-cover"
              alt=""
            />
          )}

          <div>
            <h1 className="text-4xl font-black">
              {data.name}
            </h1>

            <p className="text-purple-200">
              {data.title}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-5">
        <Contact data={data} />
      </div>

      <div className="grid grid-cols-2 gap-8 mt-8">
        <div>
          <Summary data={data} />
          <Projects data={data} />
          <Education data={data} />
        </div>

        <div>
          <Experience data={data} />
          <Skills data={data} pills />
          <Languages data={data} />
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
14 PHOTO SIDEBAR
===================================================== */

function Layout14({ data }) {
  return (
    <Page className="grid grid-cols-[38%_62%]">
      <aside className="bg-gray-100 p-7">
        {data.photo && (
          <img
            src={data.photo}
            className="w-full aspect-square rounded-2xl object-cover"
            alt=""
          />
        )}

        <h1 className="text-2xl font-black mt-5">
          {data.name}
        </h1>

        <p className="text-red-600 font-bold">
          {data.title}
        </p>

        <div className="mt-6">
          <Skills data={data} pills />
        </div>

        <Languages data={data} />
      </aside>

      <main className="p-8">
        <Contact data={data} />
        <div className="mt-7">
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </div>
      </main>
    </Page>
  );
}

/* =====================================================
15 ACADEMIC
===================================================== */

function Layout15({ data }) {
  return (
    <Page className="p-10 font-serif">
      <header className="text-center">
        <h1 className="text-4xl font-bold">
          {data.name}
        </h1>

        <p className="italic mt-2">
          {data.title}
        </p>

        <div className="mt-3">
          <Contact data={data} center />
        </div>
      </header>

      <hr className="my-7 border-gray-900" />

      <Summary data={data} />
      <Education data={data} />
      <Experience data={data} />
      <Projects data={data} />
      <Skills data={data} />
      <Certifications data={data} />
    </Page>
  );
}

/* =====================================================
16 BOLD HEADER
===================================================== */

function Layout16({ data }) {
  return (
    <Page>
      <header className="bg-black text-white p-10">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
          Resume
        </p>

        <h1 className="text-5xl font-black mt-3">
          {data.name}
        </h1>

        <p className="text-xl text-gray-300 mt-2">
          {data.title}
        </p>

        <div className="mt-5">
          <Contact data={data} />
        </div>
      </header>

      <div className="p-10">
        <Summary data={data} />
        <div className="grid grid-cols-2 gap-10">
          <Experience data={data} />
          <Education data={data} />
        </div>

        <Projects data={data} />

        <div className="grid grid-cols-2 gap-10">
          <Skills data={data} pills />
          <Languages data={data} />
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
17 ORANGE PROFESSIONAL
===================================================== */

function Layout17({ data }) {
  return (
    <Page className="p-8">
      <header className="flex justify-between border-b-8 border-orange-500 pb-6">
        <div>
          <h1 className="text-3xl font-black">
            {data.name}
          </h1>

          <p className="text-orange-600 font-bold">
            {data.title}
          </p>
        </div>

        {data.photo && (
          <img
            src={data.photo}
            className="w-20 h-20 rounded-full object-cover"
            alt=""
          />
        )}
      </header>

      <div className="my-5">
        <Contact data={data} />
      </div>

      <Summary data={data} />
      <Experience data={data} />

      <div className="grid grid-cols-2 gap-8">
        <Education data={data} />
        <Skills data={data} pills />
      </div>

      <Projects data={data} />
    </Page>
  );
}

/* =====================================================
18 DARK MODERN
===================================================== */

function Layout18({ data }) {
  return (
    <Page className="bg-slate-950 text-white">
      <header className="p-10 border-b border-white/20">
        <h1 className="text-4xl font-black">
          {data.name}
        </h1>

        <p className="text-cyan-400">
          {data.title}
        </p>

        <div className="mt-4">
          <Contact data={data} />
        </div>
      </header>

      <div className="p-10 grid grid-cols-[35%_65%] gap-8">
        <aside>
          {data.photo && (
            <img
              src={data.photo}
              className="w-32 h-32 rounded-full object-cover mb-7"
              alt=""
            />
          )}

          <Skills data={data} />
          <Languages data={data} />
        </aside>

        <main>
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>
      </div>
    </Page>
  );
}

/* =====================================================
19 CONSULTANT
===================================================== */

function Layout19({ data }) {
  return (
    <Page className="p-9">
      <header className="text-center">
        <div className="inline-block border-4 border-gray-900 px-8 py-4">
          <h1 className="text-3xl font-black">
            {data.name}
          </h1>

          <p className="text-sm uppercase tracking-widest mt-1">
            {data.title}
          </p>
        </div>

        <div className="mt-4">
          <Contact data={data} center />
        </div>
      </header>

      <div className="mt-8 grid grid-cols-3 gap-8">
        <aside>
          <Skills data={data} pills />
          <Languages data={data} />
        </aside>

        <main className="col-span-2">
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>
      </div>
    </Page>
  );
}

/* =====================================================
20 DESIGNER
===================================================== */

function Layout20({ data }) {
  return (
    <Page className="p-8 bg-stone-50">
      <div className="grid grid-cols-2 gap-8">
        <div>
          {data.photo && (
            <img
              src={data.photo}
              className="w-full aspect-[4/5] object-cover rounded-3xl"
              alt=""
            />
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="uppercase tracking-[0.3em] text-sm">
            Portfolio Resume
          </p>

          <h1 className="text-5xl font-black mt-4">
            {data.name}
          </h1>

          <p className="text-xl mt-2">
            {data.title}
          </p>

          <div className="mt-6">
            <Contact data={data} />
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-8">
        <Summary data={data} />
        <Skills data={data} pills />
        <Experience data={data} />
        <Projects data={data} />
        <Education data={data} />
        <Languages data={data} />
      </div>
    </Page>
  );
}

/* =====================================================
21 COMPACT
===================================================== */

function Layout21({ data }) {
  return (
    <Page className="p-7">
      <header className="flex justify-between">
        <div>
          <h1 className="text-2xl font-black">
            {data.name}
          </h1>

          <p className="text-blue-600">
            {data.title}
          </p>
        </div>

        <Contact data={data} />
      </header>

      <hr className="my-5" />

      <div className="grid grid-cols-[28%_72%] gap-6">
        <aside>
          <Skills data={data} />
          <Languages data={data} />
          <Certifications data={data} />
        </aside>

        <main>
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>
      </div>
    </Page>
  );
}

/* =====================================================
22 PHOTO TOP
===================================================== */

function Layout22({ data }) {
  return (
    <Page className="p-9">
      <div className="text-center">
        {data.photo && (
          <img
            src={data.photo}
            className="w-36 h-36 rounded-full object-cover mx-auto border-8 border-gray-900"
            alt=""
          />
        )}

        <h1 className="text-4xl font-black mt-5">
          {data.name}
        </h1>

        <p className="text-gray-500">
          {data.title}
        </p>

        <div className="mt-4">
          <Contact data={data} center />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10 mt-10">
        <Experience data={data} />
        <Education data={data} />
        <Projects data={data} />
        <Skills data={data} pills />
      </div>
    </Page>
  );
}

/* =====================================================
23 RED ACCENT
===================================================== */

function Layout23({ data }) {
  return (
    <Page className="p-9 border-l-[18px] border-red-600">
      <h1 className="text-4xl font-black">
        {data.name}
      </h1>

      <p className="text-red-600 font-bold text-lg">
        {data.title}
      </p>

      <div className="mt-3">
        <Contact data={data} />
      </div>

      <div className="mt-8">
        <Summary data={data} />
        <Experience data={data} />
        <Education data={data} />

        <div className="grid grid-cols-2 gap-8">
          <Skills data={data} />
          <Languages data={data} />
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
24 GOLD EXECUTIVE
===================================================== */

function Layout24({ data }) {
  return (
    <Page className="p-8">
      <header className="bg-[#183b43] text-white p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black">
              {data.name}
            </h1>

            <p className="text-yellow-400">
              {data.title}
            </p>
          </div>

          {data.photo && (
            <img
              src={data.photo}
              className="w-24 h-24 rounded-full object-cover border-4 border-yellow-400"
              alt=""
            />
          )}
        </div>
      </header>

      <div className="p-7">
        <Contact data={data} />

        <div className="grid grid-cols-[32%_68%] gap-8 mt-7">
          <aside>
            <Skills data={data} pills />
            <Languages data={data} />
          </aside>

          <main>
            <Summary data={data} />
            <Experience data={data} />
            <Education data={data} />
            <Projects data={data} />
          </main>
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
25 STARTUP
===================================================== */

function Layout25({ data }) {
  return (
    <Page className="p-9">
      <header>
        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
          OPEN TO OPPORTUNITIES
        </span>

        <h1 className="text-4xl font-black mt-4">
          {data.name}
        </h1>

        <p className="text-green-600 font-bold">
          {data.title}
        </p>

        <div className="mt-4">
          <Contact data={data} />
        </div>
      </header>

      <div className="grid grid-cols-2 gap-8 mt-8">
        <Summary data={data} />
        <Skills data={data} pills />
        <Experience data={data} />
        <Projects data={data} />
        <Education data={data} />
        <Languages data={data} />
      </div>
    </Page>
  );
}

/* =====================================================
26 FORMAL
===================================================== */

function Layout26({ data }) {
  return (
    <Page className="p-12 font-serif">
      <header className="border-b-4 border-black pb-6">
        <h1 className="text-4xl font-bold">
          {data.name}
        </h1>

        <p className="text-lg">
          {data.title}
        </p>

        <div className="mt-3">
          <Contact data={data} />
        </div>
      </header>

      <div className="mt-7">
        <Summary data={data} />
        <Experience data={data} />
        <Education data={data} />
        <Projects data={data} />

        <div className="grid grid-cols-2 gap-8">
          <Skills data={data} />
          <Certifications data={data} />
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
27 PROFILE CARD
===================================================== */

function Layout27({ data }) {
  return (
    <Page className="p-8 bg-gray-100">
      <div className="bg-white rounded-2xl overflow-hidden">
        <header className="bg-gray-900 text-white p-8 text-center">
          {data.photo && (
            <img
              src={data.photo}
              className="w-24 h-24 rounded-full object-cover mx-auto"
              alt=""
            />
          )}

          <h1 className="text-3xl font-black mt-4">
            {data.name}
          </h1>

          <p className="text-gray-300">
            {data.title}
          </p>

          <div className="mt-4">
            <Contact data={data} center />
          </div>
        </header>

        <div className="p-8 grid grid-cols-2 gap-8">
          <Summary data={data} />
          <Skills data={data} pills />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
          <Languages data={data} />
        </div>
      </div>
    </Page>
  );
}

/* =====================================================
28 MINIMAL SIDEBAR
===================================================== */

function Layout28({ data }) {
  return (
    <Page className="grid grid-cols-[25%_75%]">
      <aside className="p-6 border-r-2 border-gray-900">
        <div className="writing-mode-vertical">
          <h1 className="text-2xl font-black">
            {data.name}
          </h1>
        </div>

        <div className="mt-10">
          <Skills data={data} />
          <Languages data={data} />
        </div>
      </aside>

      <main className="p-9">
        <h1 className="text-4xl font-black">
          {data.name}
        </h1>

        <p className="text-gray-500">
          {data.title}
        </p>

        <div className="my-4">
          <Contact data={data} />
        </div>

        <Summary data={data} />
        <Experience data={data} />
        <Education data={data} />
        <Projects data={data} />
      </main>
    </Page>
  );
}

/* =====================================================
29 PORTFOLIO
===================================================== */

function Layout29({ data }) {
  return (
    <Page className="p-8">
      <header className="grid grid-cols-[55%_45%] bg-yellow-50 p-8">
        <div className="flex flex-col justify-center">
          <span className="text-sm font-bold uppercase tracking-widest">
            Personal Resume
          </span>

          <h1 className="text-4xl font-black mt-4">
            {data.name}
          </h1>

          <p className="text-lg">
            {data.title}
          </p>

          <div className="mt-5">
            <Contact data={data} />
          </div>
        </div>

        <div>
          {data.photo && (
            <img
              src={data.photo}
              className="w-full aspect-square object-cover rounded-2xl"
              alt=""
            />
          )}
        </div>
      </header>

      <div className="p-7 grid grid-cols-2 gap-8">
        <Summary data={data} />
        <Skills data={data} pills />
        <Experience data={data} />
        <Education data={data} />
        <Projects data={data} />
        <Languages data={data} />
      </div>
    </Page>
  );
}

/* =====================================================
30 PREMIUM
===================================================== */

function Layout30({ data }) {
  return (
    <Page className="p-10">
      <header className="flex justify-between items-start border-b-2 border-black pb-7">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] mb-3">
            Curriculum Vitae
          </div>

          <h1 className="text-5xl font-black">
            {data.name}
          </h1>

          <p className="text-lg mt-2">
            {data.title}
          </p>

          <div className="mt-4">
            <Contact data={data} />
          </div>
        </div>

        {data.photo && (
          <img
            src={data.photo}
            className="w-32 h-32 object-cover rounded-xl"
            alt=""
          />
        )}
      </header>

      <div className="grid grid-cols-[65%_35%] gap-10 mt-8">
        <main>
          <Summary data={data} />
          <Experience data={data} />
          <Education data={data} />
          <Projects data={data} />
        </main>

        <aside className="border-l pl-7">
          <Skills data={data} pills />
          <Languages data={data} />
          <Certifications data={data} />
        </aside>
      </div>
    </Page>
  );
}