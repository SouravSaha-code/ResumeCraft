import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import TemplateRenderer from "../components/templates/TemplateRenderer";

const STORAGE_KEY = "resumecraft_resume_data";
const SELECTED_TEMPLATE_KEY = "selectedTemplate";

const defaultData = {
  templateId: 1,

  personal: {
    name: "Your Name",
    title: "Professional Title",
    email: "your@email.com",
    phone: "+91 98765 43210",
    location: "Kolkata, India",
    linkedin: "linkedin.com/in/yourname",
    website: "",
    photo: "",
  },

  summary:
    "A motivated professional with strong communication, problem-solving and technical skills. Passionate about learning and creating meaningful solutions.",

  education: [
    {
      degree: "Bachelor of Technology",
      school: "Your University",
      year: "2022 - 2026",
      description: "Computer Science and Business Systems",
    },
  ],

  experience: [
    {
      position: "Software Developer Intern",
      company: "Company Name",
      duration: "2025 - Present",
      description:
        "Worked on web applications, developed new features and collaborated with the development team.",
    },
  ],

  skills: ["JavaScript", "React", "Python", "SQL", "Git"],

  languages: ["English", "Hindi", "Bengali"],

  projects: [
    {
      name: "ResumeCraft",
      description:
        "An AI-powered resume builder that helps users create professional resumes.",
    },
  ],

  certifications: [
    {
      name: "Certification Name",
      issuer: "Issuing Organization",
      year: "2025",
    },
  ],
};

// ======================================================
// LOAD SAVED DATA
// ======================================================

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return defaultData;
    }

    const parsed = JSON.parse(saved);

    return {
      ...defaultData,
      ...parsed,

      personal: {
        ...defaultData.personal,
        ...(parsed.personal || {}),
      },

      education: Array.isArray(parsed.education)
        ? parsed.education
        : defaultData.education,

      experience: Array.isArray(parsed.experience)
        ? parsed.experience
        : defaultData.experience,

      skills: Array.isArray(parsed.skills)
        ? parsed.skills
        : defaultData.skills,

      languages: Array.isArray(parsed.languages)
        ? parsed.languages
        : defaultData.languages,

      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : defaultData.projects,

      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : defaultData.certifications,
    };
  } catch (error) {
    console.error("Error loading resume:", error);
    return defaultData;
  }
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ResumeBuilder() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [data, setData] = useState(loadData);

  const [activeSection, setActiveSection] =
    useState("personal");

  const [savedMessage, setSavedMessage] =
    useState("Saved automatically");

  // ====================================================
  // AI SUMMARY STATES
  // ====================================================

  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState("");

  // ====================================================
  // AI IMPROVEMENT STATES
  // ====================================================

  const [improveLoading, setImproveLoading] =
    useState(false);

  const [improveMessage, setImproveMessage] =
    useState("");

  const [improvementResult, setImprovementResult] =
    useState(null);

  const fileInputRef = useRef(null);

  // ====================================================
  // GET TEMPLATE FROM URL / LOCAL STORAGE
  // ====================================================

  useEffect(() => {
    const urlTemplate = searchParams.get("template");

    const storedTemplate =
      localStorage.getItem(SELECTED_TEMPLATE_KEY);

    let templateId = Number(urlTemplate);

    if (
      !templateId ||
      templateId < 1 ||
      templateId > 30
    ) {
      templateId = Number(storedTemplate);
    }

    if (
      !templateId ||
      templateId < 1 ||
      templateId > 30
    ) {
      templateId = Number(data.templateId) || 1;
    }

    setData((previous) => ({
      ...previous,
      templateId,
    }));

    if (String(templateId) !== urlTemplate) {
      setSearchParams(
        {
          template: String(templateId),
        },
        {
          replace: true,
        }
      );
    }
  }, []);

  // ====================================================
  // AUTO SAVE
  // ====================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );

      if (data.templateId) {
        localStorage.setItem(
          SELECTED_TEMPLATE_KEY,
          String(data.templateId)
        );
      }

      setSavedMessage("Saved automatically");

      const timer = setTimeout(() => {
        setSavedMessage("");
      }, 1500);

      return () => clearTimeout(timer);
    } catch (error) {
      console.error("Could not save resume:", error);
      setSavedMessage("Save failed");
    }
  }, [data]);

  // ====================================================
  // CHANGE TEMPLATE
  // ====================================================

  const changeTemplate = (templateId) => {
    const id = Number(templateId);

    if (id < 1 || id > 30) {
      return;
    }

    setData((previous) => ({
      ...previous,
      templateId: id,
    }));

    localStorage.setItem(
      SELECTED_TEMPLATE_KEY,
      String(id)
    );

    setSearchParams({
      template: String(id),
    });
  };

  // ====================================================
  // PERSONAL
  // ====================================================

  const updatePersonal = (field, value) => {
    setData((previous) => ({
      ...previous,

      personal: {
        ...previous.personal,
        [field]: value,
      },
    }));
  };

  // ====================================================
  // PHOTO UPLOAD
  // ====================================================

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image smaller than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updatePersonal("photo", reader.result);
    };

    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    updatePersonal("photo", "");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ====================================================
  // AI RESUME SUMMARY
  // ====================================================

  const generateAISummary = async () => {
    if (aiLoading) {
      return;
    }

    setAiLoading(true);
    setAiMessage("");

    try {
      const educationText = data.education
        .filter(
          (item) =>
            item.degree ||
            item.school ||
            item.description
        )
        .map((item) =>
          [
            item.degree,
            item.school,
            item.year,
            item.description,
          ]
            .filter(Boolean)
            .join(" ")
        )
        .join("; ");

      const skillsText = data.skills
        .filter(Boolean)
        .join(", ");

      const experienceText = data.experience
        .filter(
          (item) =>
            item.position ||
            item.company ||
            item.description
        )
        .map((item) =>
          [
            item.position,
            item.company,
            item.duration,
            item.description,
          ]
            .filter(Boolean)
            .join(" ")
        )
        .join("; ");

      if (
        !educationText &&
        !skillsText &&
        !experienceText
      ) {
        setAiMessage(
          "Please add education, skills, or experience first."
        );

        setAiLoading(false);
        return;
      }

      const response = await fetch(
        "http://127.0.0.1:5000/api/ai/summary",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name:
              data.personal.name?.trim() ||
              "Candidate",

            education: educationText,

            skills: skillsText,

            experience: experienceText,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
            "Unable to generate summary."
        );
      }

      if (!result.summary) {
        throw new Error(
          "AI server returned an empty summary."
        );
      }

      setData((previous) => ({
        ...previous,
        summary: result.summary,
      }));

      setAiMessage(
        result.ai_generated
          ? "AI summary generated successfully!"
          : "Summary generated successfully!"
      );
    } catch (error) {
      console.error(
        "AI SUMMARY ERROR:",
        error
      );

      setAiMessage(
        "Cannot connect to AI server. Make sure Flask is running on port 5000."
      );
    } finally {
      setAiLoading(false);
    }
  };

  // ====================================================
  // IMPROVE MY RESUME
  // ====================================================

  const improveResume = async () => {
    if (improveLoading) {
      return;
    }

    setImproveLoading(true);
    setImproveMessage("");
    setImprovementResult(null);

    try {
      if (!data.personal?.name?.trim()) {
        setImproveMessage(
          "Please enter your name first."
        );

        setImproveLoading(false);
        return;
      }

      if (
        !data.summary &&
        !data.education?.length &&
        !data.experience?.length &&
        !data.skills?.length &&
        !data.projects?.length
      ) {
        setImproveMessage(
          "Please add some resume information first."
        );

        setImproveLoading(false);
        return;
      }

      const response = await fetch(
        "http://127.0.0.1:5000/api/ai/improve",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            personal: data.personal,

            summary: data.summary,

            education: data.education,

            experience: data.experience,

            skills: data.skills,

            projects: data.projects,

            certifications:
              data.certifications,

            languages: data.languages,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
            "Unable to improve resume."
        );
      }

      setImprovementResult(result);

      setImproveMessage(
        result.provider === "openai"
          ? "AI resume analysis completed successfully!"
          : "Resume analysis completed successfully!"
      );

    } catch (error) {
      console.error(
        "AI IMPROVEMENT ERROR:",
        error
      );

      setImproveMessage(
        "Cannot connect to AI server. Make sure Flask is running on port 5000."
      );
    } finally {
      setImproveLoading(false);
    }
  };

  // ====================================================
  // EDUCATION
  // ====================================================

  const updateEducation = (
    index,
    field,
    value
  ) => {
    setData((previous) => {
      const updated = [
        ...previous.education,
      ];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...previous,
        education: updated,
      };
    });
  };

  const addEducation = () => {
    setData((previous) => ({
      ...previous,

      education: [
        ...previous.education,

        {
          degree: "",
          school: "",
          year: "",
          description: "",
        },
      ],
    }));
  };

  const removeEducation = (index) => {
    setData((previous) => ({
      ...previous,

      education:
        previous.education.filter(
          (_, i) => i !== index
        ),
    }));
  };

  // ====================================================
  // EXPERIENCE
  // ====================================================

  const updateExperience = (
    index,
    field,
    value
  ) => {
    setData((previous) => {
      const updated = [
        ...previous.experience,
      ];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...previous,
        experience: updated,
      };
    });
  };

  const addExperience = () => {
    setData((previous) => ({
      ...previous,

      experience: [
        ...previous.experience,

        {
          position: "",
          company: "",
          duration: "",
          description: "",
        },
      ],
    }));
  };

  const removeExperience = (index) => {
    setData((previous) => ({
      ...previous,

      experience:
        previous.experience.filter(
          (_, i) => i !== index
        ),
    }));
  };

  // ====================================================
  // SKILLS
  // ====================================================

  const updateSkill = (
    index,
    value
  ) => {
    setData((previous) => {
      const updated = [
        ...previous.skills,
      ];

      updated[index] = value;

      return {
        ...previous,
        skills: updated,
      };
    });
  };

  const addSkill = () => {
    setData((previous) => ({
      ...previous,

      skills: [
        ...previous.skills,
        "",
      ],
    }));
  };

  const removeSkill = (index) => {
    setData((previous) => ({
      ...previous,

      skills:
        previous.skills.filter(
          (_, i) => i !== index
        ),
    }));
  };

  // ====================================================
  // LANGUAGES
  // ====================================================

  const updateLanguage = (
    index,
    value
  ) => {
    setData((previous) => {
      const updated = [
        ...previous.languages,
      ];

      updated[index] = value;

      return {
        ...previous,
        languages: updated,
      };
    });
  };

  const addLanguage = () => {
    setData((previous) => ({
      ...previous,

      languages: [
        ...previous.languages,
        "",
      ],
    }));
  };

  const removeLanguage = (index) => {
    setData((previous) => ({
      ...previous,

      languages:
        previous.languages.filter(
          (_, i) => i !== index
        ),
    }));
  };

  // ====================================================
  // PROJECTS
  // ====================================================

  const updateProject = (
    index,
    field,
    value
  ) => {
    setData((previous) => {
      const updated = [
        ...previous.projects,
      ];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...previous,
        projects: updated,
      };
    });
  };

  const addProject = () => {
    setData((previous) => ({
      ...previous,

      projects: [
        ...previous.projects,

        {
          name: "",
          description: "",
        },
      ],
    }));
  };

  const removeProject = (index) => {
    setData((previous) => ({
      ...previous,

      projects:
        previous.projects.filter(
          (_, i) => i !== index
        ),
    }));
  };

  // ====================================================
  // CERTIFICATIONS
  // ====================================================

  const updateCertification = (
    index,
    field,
    value
  ) => {
    setData((previous) => {
      const updated = [
        ...previous.certifications,
      ];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...previous,
        certifications: updated,
      };
    });
  };

  const addCertification = () => {
    setData((previous) => ({
      ...previous,

      certifications: [
        ...previous.certifications,

        {
          name: "",
          issuer: "",
          year: "",
        },
      ],
    }));
  };

  const removeCertification = (
    index
  ) => {
    setData((previous) => ({
      ...previous,

      certifications:
        previous.certifications.filter(
          (_, i) => i !== index
        ),
    }));
  };

  // ====================================================
  // RESET
  // ====================================================

  const resetResume = () => {
    const confirmed =
      window.confirm(
        "Are you sure you want to clear your resume?"
      );

    if (!confirmed) {
      return;
    }

    localStorage.removeItem(
      STORAGE_KEY
    );

    setData({
      ...defaultData,

      personal: {
        ...defaultData.personal,
      },

      education: [
        ...defaultData.education,
      ],

      experience: [
        ...defaultData.experience,
      ],

      skills: [
        ...defaultData.skills,
      ],

      languages: [
        ...defaultData.languages,
      ],

      projects: [
        ...defaultData.projects,
      ],

      certifications: [
        ...defaultData.certifications,
      ],

      templateId: 1,
    });

    setAiMessage("");
    setImproveMessage("");
    setImprovementResult(null);

    localStorage.setItem(
      SELECTED_TEMPLATE_KEY,
      "1"
    );

    setSearchParams({
      template: "1",
    });
  };

  // ====================================================
  // DOWNLOAD / PRINT PDF
  // ====================================================

  const downloadPDF = () => {
    window.print();
  };

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ==================================================
          TOP BAR
      ================================================== */}

      <div className="no-print sticky top-0 z-50 bg-slate-900 border-b border-slate-700">

        <div className="max-w-7xl mx-auto px-6 py-4">

          <div className="flex flex-wrap gap-4 justify-between items-center">

            <div>

              <h1 className="text-2xl font-bold">
                ResumeCraft
              </h1>

              <p className="text-sm text-gray-400">
                Build your professional resume
              </p>

            </div>

            <div className="flex flex-wrap items-center gap-3">

              <div className="text-sm text-gray-400">

                Template:

                <span className="ml-2 text-purple-400 font-bold">
                  #{data.templateId}
                </span>

              </div>

              <button
                onClick={resetResume}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
              >
                Clear
              </button>

              <button
                onClick={downloadPDF}
                className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 font-semibold transition"
              >
                📄 Download PDF
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* ==================================================
          MAIN
      ================================================== */}

      <div className="max-w-7xl mx-auto p-6">

        <div className="grid lg:grid-cols-[430px_1fr] gap-8">

          {/* ==================================================
              LEFT EDITOR
          ================================================== */}

          <div className="no-print">

            <div className="bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden">

              {/* TABS */}

              <div className="grid grid-cols-3 border-b border-slate-700">

                {[
                  ["personal", "Personal"],
                  ["education", "Education"],
                  ["experience", "Experience"],
                  ["skills", "Skills"],
                  ["projects", "Projects"],
                  ["more", "More"],
                ].map(
                  ([key, label]) => (
                    <button
                      key={key}
                      onClick={() =>
                        setActiveSection(key)
                      }
                      className={`p-3 text-sm transition ${
                        activeSection === key
                          ? "bg-purple-600"
                          : "hover:bg-slate-800"
                      }`}
                    >
                      {label}
                    </button>
                  )
                )}

              </div>

              <div className="p-6">

                {/* ==================================================
                    PERSONAL
                ================================================== */}

                {activeSection === "personal" && (

                  <div className="space-y-5">

                    <h2 className="text-xl font-bold">
                      Personal Information
                    </h2>

                    {/* PHOTO */}

                    <div>

                      <label className="block mb-2 text-sm text-gray-300">
                        Profile Photo
                      </label>

                      <div className="flex items-center gap-4">

                        <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-700 border-2 border-purple-500 flex items-center justify-center">

                          {data.personal.photo ? (
                            <img
                              src={
                                data.personal.photo
                              }
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-gray-400 text-xs text-center">
                              No Photo
                            </span>
                          )}

                        </div>

                        <div className="space-y-2">

                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={
                              handlePhotoUpload
                            }
                            className="block text-sm text-gray-300"
                          />

                          {data.personal.photo && (
                            <button
                              onClick={
                                removePhoto
                              }
                              className="text-sm text-red-400 hover:text-red-300"
                            >
                              Remove photo
                            </button>
                          )}

                        </div>

                      </div>

                      <p className="text-xs text-gray-500 mt-2">
                        JPG, PNG or WEBP. Maximum
                        5 MB.
                      </p>

                    </div>

                    <Input
                      label="Full Name"
                      value={
                        data.personal.name
                      }
                      onChange={(value) =>
                        updatePersonal(
                          "name",
                          value
                        )
                      }
                    />

                    <Input
                      label="Professional Title"
                      value={
                        data.personal.title
                      }
                      onChange={(value) =>
                        updatePersonal(
                          "title",
                          value
                        )
                      }
                    />

                    <Input
                      label="Email"
                      value={
                        data.personal.email
                      }
                      onChange={(value) =>
                        updatePersonal(
                          "email",
                          value
                        )
                      }
                    />

                    <Input
                      label="Phone"
                      value={
                        data.personal.phone
                      }
                      onChange={(value) =>
                        updatePersonal(
                          "phone",
                          value
                        )
                      }
                    />

                    <Input
                      label="Location"
                      value={
                        data.personal.location
                      }
                      onChange={(value) =>
                        updatePersonal(
                          "location",
                          value
                        )
                      }
                    />

                    <Input
                      label="LinkedIn"
                      value={
                        data.personal.linkedin
                      }
                      onChange={(value) =>
                        updatePersonal(
                          "linkedin",
                          value
                        )
                      }
                    />

                    <Input
                      label="Website"
                      value={
                        data.personal.website
                      }
                      onChange={(value) =>
                        updatePersonal(
                          "website",
                          value
                        )
                      }
                    />

                    {/* ==================================================
                        AI SUMMARY
                    ================================================== */}

                    <div className="space-y-3">

                      <div className="flex items-center justify-between">

                        <label className="block text-sm text-gray-300">
                          Professional Summary
                        </label>

                        <span className="text-xs text-purple-400">
                          ✨ AI Powered
                        </span>

                      </div>

                      <textarea
                        rows="7"
                        value={
                          data.summary || ""
                        }
                        onChange={(event) =>
                          setData(
                            (previous) => ({
                              ...previous,
                              summary:
                                event.target
                                  .value,
                            })
                          )
                        }
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500 resize-none"
                        placeholder="Write your professional summary or generate one with AI..."
                      />

                      <button
                        type="button"
                        onClick={
                          generateAISummary
                        }
                        disabled={aiLoading}
                        className={`w-full py-3 rounded-lg font-semibold transition ${
                          aiLoading
                            ? "bg-slate-600 cursor-not-allowed"
                            : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500"
                        }`}
                      >

                        {aiLoading ? (
                          <>
                            <span className="inline-block animate-spin mr-2">
                              ⟳
                            </span>
                            Generating...
                          </>
                        ) : (
                          <>
                            ✨ Generate with AI
                          </>
                        )}

                      </button>

                      {aiMessage && (
                        <div
                          className={`text-sm rounded-lg px-3 py-2 ${
                            aiMessage.includes(
                              "successfully"
                            )
                              ? "bg-green-900/40 text-green-400 border border-green-700"
                              : "bg-red-900/40 text-red-400 border border-red-700"
                          }`}
                        >
                          {aiMessage}
                        </div>
                      )}

                      <p className="text-xs text-gray-500">
                        AI uses your education, skills
                        and experience to create a
                        professional summary.
                      </p>

                    </div>

                  </div>

                )}

                {/* ==================================================
                    EDUCATION
                ================================================== */}

                {activeSection === "education" && (

                  <div className="space-y-5">

                    <div className="flex justify-between items-center">

                      <h2 className="text-xl font-bold">
                        Education
                      </h2>

                      <button
                        onClick={
                          addEducation
                        }
                        className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg"
                      >
                        + Add
                      </button>

                    </div>

                    {data.education.map(
                      (item, index) => (

                        <div
                          key={index}
                          className="p-4 bg-slate-800 rounded-xl space-y-3"
                        >

                          <Input
                            label="Degree"
                            value={
                              item.degree
                            }
                            onChange={(
                              value
                            ) =>
                              updateEducation(
                                index,
                                "degree",
                                value
                              )
                            }
                          />

                          <Input
                            label="School / University"
                            value={
                              item.school
                            }
                            onChange={(
                              value
                            ) =>
                              updateEducation(
                                index,
                                "school",
                                value
                              )
                            }
                          />

                          <Input
                            label="Year"
                            value={
                              item.year
                            }
                            onChange={(
                              value
                            ) =>
                              updateEducation(
                                index,
                                "year",
                                value
                              )
                            }
                          />

                          <Textarea
                            label="Description"
                            value={
                              item.description
                            }
                            onChange={(
                              value
                            ) =>
                              updateEducation(
                                index,
                                "description",
                                value
                              )
                            }
                          />

                          {data.education.length >
                            1 && (
                            <button
                              onClick={() =>
                                removeEducation(
                                  index
                                )
                              }
                              className="text-red-400 text-sm hover:text-red-300"
                            >
                              Remove
                            </button>
                          )}

                        </div>

                      )
                    )}

                  </div>

                )}

                {/* ==================================================
                    EXPERIENCE
                ================================================== */}

                {activeSection === "experience" && (

                  <div className="space-y-5">

                    <div className="flex justify-between items-center">

                      <h2 className="text-xl font-bold">
                        Work Experience
                      </h2>

                      <button
                        onClick={
                          addExperience
                        }
                        className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg"
                      >
                        + Add
                      </button>

                    </div>

                    {data.experience.map(
                      (item, index) => (

                        <div
                          key={index}
                          className="p-4 bg-slate-800 rounded-xl space-y-3"
                        >

                          <Input
                            label="Position"
                            value={
                              item.position
                            }
                            onChange={(
                              value
                            ) =>
                              updateExperience(
                                index,
                                "position",
                                value
                              )
                            }
                          />

                          <Input
                            label="Company"
                            value={
                              item.company
                            }
                            onChange={(
                              value
                            ) =>
                              updateExperience(
                                index,
                                "company",
                                value
                              )
                            }
                          />

                          <Input
                            label="Duration"
                            value={
                              item.duration
                            }
                            onChange={(
                              value
                            ) =>
                              updateExperience(
                                index,
                                "duration",
                                value
                              )
                            }
                          />

                          <Textarea
                            label="Description"
                            value={
                              item.description
                            }
                            onChange={(
                              value
                            ) =>
                              updateExperience(
                                index,
                                "description",
                                value
                              )
                            }
                          />

                          <button
                            onClick={() =>
                              removeExperience(
                                index
                              )
                            }
                            className="text-red-400 text-sm hover:text-red-300"
                          >
                            Remove
                          </button>

                        </div>

                      )
                    )}

                  </div>

                )}

                {/* ==================================================
                    SKILLS
                ================================================== */}

                {activeSection === "skills" && (

                  <div className="space-y-5">

                    <div className="flex justify-between items-center">

                      <h2 className="text-xl font-bold">
                        Skills
                      </h2>

                      <button
                        onClick={
                          addSkill
                        }
                        className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg"
                      >
                        + Add
                      </button>

                    </div>

                    {data.skills.map(
                      (skill, index) => (

                        <div
                          key={index}
                          className="flex gap-2"
                        >

                          <input
                            value={
                              skill || ""
                            }
                            onChange={(event) =>
                              updateSkill(
                                index,
                                event.target
                                  .value
                              )
                            }
                            className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white outline-none focus:border-purple-500"
                            placeholder="Skill"
                          />

                          <button
                            onClick={() =>
                              removeSkill(
                                index
                              )
                            }
                            className="text-red-400 px-2 hover:text-red-300"
                          >
                            ✕
                          </button>

                        </div>

                      )
                    )}

                  </div>

                )}

                {/* ==================================================
                    PROJECTS
                ================================================== */}

                {activeSection === "projects" && (

                  <div className="space-y-5">

                    <div className="flex justify-between items-center">

                      <h2 className="text-xl font-bold">
                        Projects
                      </h2>

                      <button
                        onClick={
                          addProject
                        }
                        className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg"
                      >
                        + Add
                      </button>

                    </div>

                    {data.projects.map(
                      (item, index) => (

                        <div
                          key={index}
                          className="p-4 bg-slate-800 rounded-xl space-y-3"
                        >

                          <Input
                            label="Project Name"
                            value={
                              item.name
                            }
                            onChange={(
                              value
                            ) =>
                              updateProject(
                                index,
                                "name",
                                value
                              )
                            }
                          />

                          <Textarea
                            label="Project Description"
                            value={
                              item.description
                            }
                            onChange={(
                              value
                            ) =>
                              updateProject(
                                index,
                                "description",
                                value
                              )
                            }
                          />

                          <button
                            onClick={() =>
                              removeProject(
                                index
                              )
                            }
                            className="text-red-400 text-sm hover:text-red-300"
                          >
                            Remove
                          </button>

                        </div>

                      )
                    )}

                  </div>

                )}

                {/* ==================================================
                    MORE
                ================================================== */}

                {activeSection === "more" && (

                  <div className="space-y-8">

                    {/* LANGUAGES */}

                    <div>

                      <div className="flex justify-between mb-4">

                        <h2 className="text-xl font-bold">
                          Languages
                        </h2>

                        <button
                          onClick={
                            addLanguage
                          }
                          className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg"
                        >
                          + Add
                        </button>

                      </div>

                      {data.languages.map(
                        (
                          language,
                          index
                        ) => (

                          <div
                            key={index}
                            className="flex gap-2 mb-2"
                          >

                            <input
                              value={
                                language ||
                                ""
                              }
                              onChange={(
                                event
                              ) =>
                                updateLanguage(
                                  index,
                                  event
                                    .target
                                    .value
                                )
                              }
                              className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white outline-none focus:border-purple-500"
                              placeholder="Language"
                            />

                            <button
                              onClick={() =>
                                removeLanguage(
                                  index
                                )
                              }
                              className="text-red-400 hover:text-red-300"
                            >
                              ✕
                            </button>

                          </div>

                        )
                      )}

                    </div>

                    {/* CERTIFICATIONS */}

                    <div>

                      <div className="flex justify-between mb-4">

                        <h2 className="text-xl font-bold">
                          Certifications
                        </h2>

                        <button
                          onClick={
                            addCertification
                          }
                          className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg"
                        >
                          + Add
                        </button>

                      </div>

                      {data.certifications.map(
                        (
                          item,
                          index
                        ) => (

                          <div
                            key={index}
                            className="p-4 bg-slate-800 rounded-xl space-y-3 mb-4"
                          >

                            <Input
                              label="Certificate"
                              value={
                                item.name
                              }
                              onChange={(
                                value
                              ) =>
                                updateCertification(
                                  index,
                                  "name",
                                  value
                                )
                              }
                            />

                            <Input
                              label="Issuer"
                              value={
                                item.issuer
                              }
                              onChange={(
                                value
                              ) =>
                                updateCertification(
                                  index,
                                  "issuer",
                                  value
                                )
                              }
                            />

                            <Input
                              label="Year"
                              value={
                                item.year
                              }
                              onChange={(
                                value
                              ) =>
                                updateCertification(
                                  index,
                                  "year",
                                  value
                                )
                              }
                            />

                            <button
                              onClick={() =>
                                removeCertification(
                                  index
                                )
                              }
                              className="text-red-400 text-sm hover:text-red-300"
                            >
                              Remove
                            </button>

                          </div>

                        )
                      )}

                    </div>

                  </div>

                )}

              </div>

            </div>

          </div>

          {/* ==================================================
              RIGHT SIDE
          ================================================== */}

          <div>

            {/* HEADER */}

            <div className="no-print mb-4 flex flex-wrap justify-between items-center">

              <div>

                <h2 className="text-xl font-bold">
                  Live Resume Preview
                </h2>

                <p className="text-sm text-gray-400">
                  Template #{data.templateId}
                </p>

              </div>

              <span className="text-green-400 text-sm">
                ● {savedMessage}
              </span>

            </div>

            {/* TEMPLATE SELECTOR */}

            <div className="no-print mb-5 bg-slate-900 border border-slate-700 rounded-xl p-4">

              <div className="flex flex-wrap items-center gap-3">

                <span className="text-sm text-gray-400">
                  Change template:
                </span>

                <select
                  value={data.templateId}
                  onChange={(event) =>
                    changeTemplate(
                      event.target.value
                    )
                  }
                  className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white"
                >

                  {Array.from(
                    { length: 30 },
                    (_, index) => {

                      const id =
                        index + 1;

                      return (
                        <option
                          key={id}
                          value={id}
                        >
                          Template {id}
                        </option>
                      );
                    }
                  )}

                </select>

              </div>

            </div>

            {/* ==================================================
                PDF READY CARD
            ================================================== */}

            <div className="no-print mb-5 bg-purple-900/20 border border-purple-700 rounded-xl p-5">

              <div className="flex items-center gap-4">

                <div className="text-3xl">
                  📄
                </div>

                <div>

                  <h3 className="font-bold text-purple-300">
                    PDF Ready
                  </h3>

                  <p className="text-sm text-gray-400">
                    Your resume will be exported as an A4 PDF using the selected template.
                  </p>

                </div>

              </div>

            </div>

            {/* ==================================================
                IMPROVE MY RESUME
            ================================================== */}

            <div className="no-print mb-6 bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden">

              <div className="p-6">

                <div className="flex flex-wrap justify-between items-center gap-4">

                  <div>

                    <h2 className="text-xl font-bold">
                      ✨ Improve My Resume
                    </h2>

                    <p className="text-sm text-gray-400 mt-1">
                      Get an AI-powered review of your resume,
                      ATS suggestions and actionable improvements.
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={improveResume}
                    disabled={improveLoading}
                    className={`px-6 py-3 rounded-lg font-semibold transition ${
                      improveLoading
                        ? "bg-slate-600 cursor-not-allowed"
                        : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500"
                    }`}
                  >

                    {improveLoading ? (
                      <>
                        <span className="inline-block animate-spin mr-2">
                          ⟳
                        </span>

                        Analyzing...
                      </>
                    ) : (
                      <>
                        ✨ Improve My Resume
                      </>
                    )}

                  </button>

                </div>

                {improveMessage && (

                  <div
                    className={`mt-4 text-sm rounded-lg px-4 py-3 ${
                      improveMessage.includes(
                        "successfully"
                      )
                        ? "bg-green-900/40 text-green-400 border border-green-700"
                        : "bg-red-900/40 text-red-400 border border-red-700"
                    }`}
                  >
                    {improveMessage}
                  </div>

                )}

              </div>

              {/* ==================================================
                  IMPROVEMENT RESULT
              ================================================== */}

              {improvementResult && (

                <div className="border-t border-slate-700 p-6 space-y-6">

                  {/* SCORE */}

                  <div className="flex flex-col sm:flex-row gap-6 items-center">

                    <div className="w-32 h-32 rounded-full border-8 border-purple-500 flex items-center justify-center">

                      <div className="text-center">

                        <div className="text-3xl font-bold">
                          {improvementResult.score}
                        </div>

                        <div className="text-xs text-gray-400">
                          / 100
                        </div>

                      </div>

                    </div>

                    <div className="flex-1">

                      <h3 className="text-lg font-bold">
                        Resume Score
                      </h3>

                      <p className="text-sm text-gray-400 mt-2">
                        {improvementResult.overall_feedback}
                      </p>

                    </div>

                  </div>

                  {/* STRENGTHS */}

                  {Array.isArray(
                    improvementResult.strengths
                  ) &&
                    improvementResult
                      .strengths.length > 0 && (

                      <ImprovementList
                        title="💪 Strengths"
                        items={
                          improvementResult.strengths
                        }
                        type="success"
                      />

                    )}

                  {/* WEAKNESSES */}

                  {Array.isArray(
                    improvementResult.weaknesses
                  ) &&
                    improvementResult
                      .weaknesses.length > 0 && (

                      <ImprovementList
                        title="⚠️ Areas to Improve"
                        items={
                          improvementResult.weaknesses
                        }
                        type="warning"
                      />

                    )}

                  {/* SUMMARY */}

                  {improvementResult.summary_feedback && (

                    <ImprovementText
                      title="📝 Summary Feedback"
                      text={
                        improvementResult.summary_feedback
                      }
                    />

                  )}

                  {/* EXPERIENCE */}

                  {Array.isArray(
                    improvementResult.experience_feedback
                  ) &&
                    improvementResult
                      .experience_feedback.length > 0 && (

                      <ImprovementList
                        title="💼 Experience Feedback"
                        items={
                          improvementResult.experience_feedback
                        }
                      />

                    )}

                  {/* SKILLS */}

                  {Array.isArray(
                    improvementResult.skills_feedback
                  ) &&
                    improvementResult
                      .skills_feedback.length > 0 && (

                      <ImprovementList
                        title="🛠 Skills Feedback"
                        items={
                          improvementResult.skills_feedback
                        }
                      />

                    )}

                  {/* PROJECTS */}

                  {Array.isArray(
                    improvementResult.project_feedback
                  ) &&
                    improvementResult
                      .project_feedback.length > 0 && (

                      <ImprovementList
                        title="🚀 Project Feedback"
                        items={
                          improvementResult.project_feedback
                        }
                      />

                    )}

                  {/* EDUCATION */}

                  {Array.isArray(
                    improvementResult.education_feedback
                  ) &&
                    improvementResult
                      .education_feedback.length > 0 && (

                      <ImprovementList
                        title="🎓 Education Feedback"
                        items={
                          improvementResult.education_feedback
                        }
                      />

                    )}

                  {/* ATS KEYWORDS */}

                  {Array.isArray(
                    improvementResult.ats_keywords
                  ) &&
                    improvementResult
                      .ats_keywords.length > 0 && (

                      <div>

                        <h3 className="font-bold mb-3">
                          🔎 ATS Keywords
                        </h3>

                        <div className="flex flex-wrap gap-2">

                          {improvementResult.ats_keywords.map(
                            (keyword, index) => (

                              <span
                                key={index}
                                className="px-3 py-1 rounded-full bg-purple-900/40 border border-purple-700 text-purple-300 text-sm"
                              >
                                {keyword}
                              </span>

                            )
                          )}

                        </div>

                      </div>

                    )}

                  {/* MISSING SECTIONS */}

                  {Array.isArray(
                    improvementResult.missing_sections
                  ) &&
                    improvementResult
                      .missing_sections.length > 0 && (

                      <ImprovementList
                        title="📌 Missing Sections"
                        items={
                          improvementResult.missing_sections
                        }
                        type="warning"
                      />

                    )}

                  {/* ACTION ITEMS */}

                  {Array.isArray(
                    improvementResult.action_items
                  ) &&
                    improvementResult
                      .action_items.length > 0 && (

                      <ImprovementList
                        title="✅ Action Items"
                        items={
                          improvementResult.action_items
                        }
                        type="success"
                      />

                    )}

                  {/* PROVIDER */}

                  <div className="text-xs text-gray-500 pt-2 border-t border-slate-700">

                    Analysis provider:{" "}

                    <span className="text-purple-400">
                      {improvementResult.provider ||
                        "local"}
                    </span>

                  </div>

                </div>

              )}

            </div>

            {/* ==================================================
                ACTUAL RESUME
            ================================================== */}

            <div
              id="resume-preview"
              className="resume-paper bg-white text-black shadow-2xl"
            >

              <TemplateRenderer
                templateId={Number(
                  data.templateId
                )}
                data={data}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

// ======================================================
// INPUT COMPONENT
// ======================================================

function Input({
  label,
  value,
  onChange,
}) {
  return (
    <div>
      <label className="block text-sm text-gray-300 mb-1">
        {label}
      </label>

      <input
        value={value || ""}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
      />
    </div>
  );
}


// ======================================================
// TEXTAREA COMPONENT
// ======================================================

function Textarea({
  label,
  value,
  onChange,
}) {
  return (
    <div>
      <label className="block text-sm text-gray-300 mb-1">
        {label}
      </label>

      <textarea
        rows="4"
        value={value || ""}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500 resize-none"
      />
    </div>
  );
}

// ======================================================
// IMPROVEMENT LIST
// ======================================================

function ImprovementList({
  title,
  items,
  type = "normal",
}) {
  const boxClass =
    type === "success"
      ? "bg-green-900/20 border-green-800"
      : type === "warning"
      ? "bg-yellow-900/20 border-yellow-800"
      : "bg-slate-800 border-slate-700";

  return (
    <div
      className={`rounded-xl border p-4 ${boxClass}`}
    >

      <h3 className="font-bold mb-3">
        {title}
      </h3>

      <ul className="space-y-2">

        {items.map(
          (item, index) => (

            <li
              key={index}
              className="text-sm text-gray-300 flex gap-2"
            >

              <span className="text-purple-400">
                •
              </span>

              <span>
                {typeof item === "string"
                  ? item
                  : JSON.stringify(item)}
              </span>

            </li>

          )
        )}

      </ul>

    </div>
  );
}

// ======================================================
// IMPROVEMENT TEXT
// ======================================================

function ImprovementText({
  title,
  text,
}) {
  return (
    <div>
      <h3 className="font-bold mb-2">
        {title}
      </h3>

      <p className="text-sm text-gray-300 leading-relaxed">
        {text}
      </p>
    </div>
  );
}