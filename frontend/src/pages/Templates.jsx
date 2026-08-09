import { useState } from "react";
import { useNavigate } from "react-router-dom";

import templates from "../data/templates";
import TemplateRenderer from "../components/templates/TemplateRenderer";

export default function Templates() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("All");

  const sampleData = {
    name: "Sebastian Bennett",
    title: "Software Developer",
    email: "hello@example.com",
    phone: "+91 98765 43210",
    location: "Kolkata, India",
    linkedin: "linkedin.com/in/sebastian",
    website: "sebastian.dev",

    photo: "",

    summary:
      "Results-driven professional with strong communication, analytical and problem-solving skills.",

    education: [
      {
        degree: "Bachelor of Technology",
        school: "ABC University",
        year: "2022 - 2026",
        description:
          "Computer Science and Business Systems",
      },
    ],

    experience: [
      {
        position: "Software Intern",
        company: "ABC Technologies",
        duration: "2025 - Present",
        description:
          "Developed web applications and worked on real-world software projects.",
      },
    ],

    skills: [
      "JavaScript",
      "React",
      "Python",
      "SQL",
      "Git",
      "Communication",
    ],

    languages: [
      "English",
      "Hindi",
      "Bengali",
    ],

    projects: [
      {
        name: "ResumeCraft",
        description:
          "An AI-powered resume builder for creating professional resumes.",
      },
    ],

    certifications: [
      {
        name: "Web Development Certification",
        issuer: "ABC Institute",
        year: "2025",
      },
    ],
  };

  // ---------------------------------------
  // CATEGORIES
  // ---------------------------------------

  const categories = [
    "All",
    ...new Set(
      templates.map((template) => template.category)
    ),
  ];

  // ---------------------------------------
  // FILTER
  // ---------------------------------------

  const filteredTemplates =
    category === "All"
      ? templates
      : templates.filter(
          (template) =>
            template.category === category
        );

  // ---------------------------------------
  // USE TEMPLATE
  // ---------------------------------------

  const useTemplate = (id) => {
    // Save selected template
    localStorage.setItem(
      "selectedTemplate",
      String(id)
    );

    // IMPORTANT:
    // Send the exact template ID to ResumeBuilder
    navigate(`/resume-builder?template=${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* HEADER */}

      <div className="text-center mb-10">

        <h1 className="text-4xl md:text-5xl font-bold">
          Resume Templates
        </h1>

        <p className="text-gray-400 mt-3">
          Choose from 30 professionally designed
          resume layouts.
        </p>

      </div>

      {/* FILTER */}

      <div className="flex flex-wrap justify-center gap-3 mb-10">

        {categories.map((item) => (
          <button
            key={item}
            onClick={() =>
              setCategory(item)
            }
            className={`px-4 py-2 rounded-full transition ${
              category === item
                ? "bg-purple-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {item}
          </button>
        ))}

      </div>

      {/* TEMPLATE GRID */}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

        {filteredTemplates.map(
          (template) => (

            <div
              key={template.id}
              className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-purple-500 transition"
            >

              {/* PREVIEW */}

              <div className="p-3 bg-gray-800">

                <div className="bg-white rounded-lg overflow-hidden h-[500px]">

                  <div
                    className="origin-top-left"
                    style={{
                      width: "210%",
                      transform:
                        "scale(0.475)",
                    }}
                  >

                    <TemplateRenderer
                      templateId={
                        Number(template.id)
                      }
                      data={sampleData}
                      preview={true}
                    />

                  </div>

                </div>

              </div>

              {/* INFORMATION */}

              <div className="p-5">

                <div className="flex justify-between items-start gap-3">

                  <div>

                    <h2 className="text-lg font-bold">
                      {template.name}
                    </h2>

                    <p className="text-gray-400 text-sm mt-1">
                      {template.category}
                    </p>

                  </div>

                  <span className="text-xs bg-purple-600 px-2 py-1 rounded">
                    #{template.id}
                  </span>

                </div>

                {/* USE TEMPLATE */}

                <button
                  onClick={() =>
                    useTemplate(
                      template.id
                    )
                  }
                  className="w-full mt-5 bg-purple-600 hover:bg-purple-700 py-3 rounded-lg font-semibold transition"
                >
                  Use This Template
                </button>

              </div>

            </div>

          )
        )}

      </div>

      {/* EMPTY */}

      {filteredTemplates.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          No templates found.
        </div>
      )}

    </div>
  );
}