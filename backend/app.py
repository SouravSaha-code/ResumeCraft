import os
import json
import re

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token
from werkzeug.security import generate_password_hash, check_password_hash
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
from dotenv import load_dotenv


# ============================================================
# OPTIONAL OPENAI
# ============================================================

try:
    from openai import OpenAI

    OPENAI_AVAILABLE = True

except ImportError:
    OpenAI = None
    OPENAI_AVAILABLE = False


# ============================================================
# LOAD ENVIRONMENT
# ============================================================

load_dotenv()


# ============================================================
# APP CONFIGURATION
# ============================================================

app = Flask(__name__)

CORS(app)


app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///users.db"

app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

app.config["JWT_SECRET_KEY"] = os.getenv(
    "JWT_SECRET_KEY",
    "resume-craft-jwt-secret"
)

app.config["SECRET_KEY"] = os.getenv(
    "SECRET_KEY",
    "resume-craft-reset-secret"
)


# ============================================================
# EXTENSIONS
# ============================================================

db = SQLAlchemy(app)

jwt = JWTManager(app)

serializer = URLSafeTimedSerializer(
    app.config["SECRET_KEY"]
)


# ============================================================
# OPENAI CONFIGURATION
# ============================================================

OPENAI_API_KEY = os.getenv(
    "OPENAI_API_KEY",
    ""
).strip()

OPENAI_MODEL = os.getenv(
    "OPENAI_MODEL",
    "gpt-5-mini"
)


openai_client = None


if OPENAI_AVAILABLE and OPENAI_API_KEY:

    try:

        openai_client = OpenAI(
            api_key=OPENAI_API_KEY
        )

        print("AI Provider: OpenAI READY")

        print(
            f"AI Model: {OPENAI_MODEL}"
        )

    except Exception as e:

        openai_client = None

        print(
            "AI Provider initialization failed:"
        )

        print(str(e))

else:

    print(
        "AI Provider: LOCAL FALLBACK MODE"
    )


# ============================================================
# USER MODEL
# ============================================================

class User(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    name = db.Column(
        db.String(100),
        nullable=False
    )

    email = db.Column(
        db.String(120),
        unique=True,
        nullable=False
    )

    password = db.Column(
        db.String(255),
        nullable=False
    )


# ============================================================
# CREATE DATABASE
# ============================================================

with app.app_context():

    db.create_all()


# ============================================================
# HOME
# ============================================================

@app.route("/", methods=["GET"])
def home():

    return jsonify({

        "message":
            "ResumeCraft backend is running!",

        "status":
            "success",

        "ai":
            "openai"
            if openai_client
            else "local"

    })


# ============================================================
# REGISTER
# ============================================================

@app.route(
    "/api/register",
    methods=["POST"]
)
def register():

    try:

        data = request.get_json()

        if not data:

            return jsonify({
                "message":
                    "Invalid request"
            }), 400


        name = data.get(
            "name",
            ""
        ).strip()


        email = data.get(
            "email",
            ""
        ).strip().lower()


        password = data.get(
            "password",
            ""
        )


        if not name or not email or not password:

            return jsonify({

                "message":
                    "Please fill all fields"

            }), 400


        if len(password) < 6:

            return jsonify({

                "message":
                    "Password must be at least 6 characters"

            }), 400


        existing_user = User.query.filter_by(
            email=email
        ).first()


        if existing_user:

            return jsonify({

                "message":
                    "Email already registered"

            }), 409


        hashed_password = generate_password_hash(
            password
        )


        new_user = User(

            name=name,

            email=email,

            password=hashed_password

        )


        db.session.add(new_user)

        db.session.commit()


        return jsonify({

            "message":
                "Registration successful!"

        }), 201


    except Exception as e:

        db.session.rollback()

        print(
            "REGISTER ERROR:",
            str(e)
        )

        return jsonify({

            "message":
                "Registration failed"

        }), 500


# ============================================================
# LOGIN
# ============================================================

@app.route(
    "/api/login",
    methods=["POST"]
)
def login():

    try:

        data = request.get_json()


        if not data:

            return jsonify({

                "message":
                    "Invalid request"

            }), 400


        email = data.get(
            "email",
            ""
        ).strip().lower()


        password = data.get(
            "password",
            ""
        )


        if not email or not password:

            return jsonify({

                "message":
                    "Please enter email and password"

            }), 400


        user = User.query.filter_by(
            email=email
        ).first()


        if not user:

            return jsonify({

                "message":
                    "Invalid email or password"

            }), 401


        if not check_password_hash(
            user.password,
            password
        ):

            return jsonify({

                "message":
                    "Invalid email or password"

            }), 401


        token = create_access_token(
            identity=str(user.id)
        )


        return jsonify({

            "message":
                "Login successful!",

            "token":
                token,

            "user": {

                "id":
                    user.id,

                "name":
                    user.name,

                "email":
                    user.email

            }

        }), 200


    except Exception as e:

        print(
            "LOGIN ERROR:",
            str(e)
        )

        return jsonify({

            "message":
                "Login failed"

        }), 500


# ============================================================
# FORGOT PASSWORD
# ============================================================

@app.route(
    "/api/forgot-password",
    methods=["POST"]
)
def forgot_password():

    try:

        data = request.get_json()


        if not data:

            return jsonify({

                "message":
                    "Invalid request"

            }), 400


        email = data.get(
            "email",
            ""
        ).strip().lower()


        if not email:

            return jsonify({

                "message":
                    "Please enter your email"

            }), 400


        user = User.query.filter_by(
            email=email
        ).first()


        if not user:

            return jsonify({

                "message":
                    "No account found with this email"

            }), 404


        token = serializer.dumps(

            user.email,

            salt="password-reset"

        )


        reset_link = (

            "http://localhost:5173/"
            f"reset-password/{token}"

        )


        return jsonify({

            "message":
                "Password reset link created",

            "reset_link":
                reset_link

        }), 200


    except Exception as e:

        print(
            "FORGOT PASSWORD ERROR:",
            str(e)
        )

        return jsonify({

            "message":
                "Unable to create reset link"

        }), 500


# ============================================================
# RESET PASSWORD
# ============================================================

@app.route(
    "/api/reset-password/<token>",
    methods=["POST"]
)
def reset_password(token):

    try:

        email = serializer.loads(

            token,

            salt="password-reset",

            max_age=900

        )

    except SignatureExpired:

        return jsonify({

            "message":
                "Reset link has expired"

        }), 400

    except BadSignature:

        return jsonify({

            "message":
                "Invalid reset link"

        }), 400


    try:

        data = request.get_json()


        if not data:

            return jsonify({

                "message":
                    "Invalid request"

            }), 400


        password = data.get(
            "password",
            ""
        )


        if not password:

            return jsonify({

                "message":
                    "Please enter a new password"

            }), 400


        if len(password) < 6:

            return jsonify({

                "message":
                    "Password must be at least 6 characters"

            }), 400


        user = User.query.filter_by(
            email=email
        ).first()


        if not user:

            return jsonify({

                "message":
                    "User not found"

            }), 404


        user.password = generate_password_hash(
            password
        )


        db.session.commit()


        return jsonify({

            "message":
                "Password reset successful!"

        }), 200


    except Exception as e:

        db.session.rollback()

        print(
            "RESET PASSWORD ERROR:",
            str(e)
        )

        return jsonify({

            "message":
                "Password reset failed"

        }), 500


# ============================================================
# AI SUMMARY
# ============================================================

@app.route(
    "/api/ai/summary",
    methods=["POST"]
)
def ai_summary():

    try:

        data = request.get_json()


        if not data:

            return jsonify({

                "message":
                    "Invalid request"

            }), 400


        name = data.get(
            "name",
            "Candidate"
        ).strip()


        education = data.get(
            "education",
            ""
        ).strip()


        skills = data.get(
            "skills",
            ""
        ).strip()


        experience = data.get(
            "experience",
            ""
        ).strip()


        if (
            not education
            and not skills
            and not experience
        ):

            return jsonify({

                "message":
                    "Please provide education, skills, or experience."

            }), 400


        # ====================================================
        # TRY REAL OPENAI
        # ====================================================

        if openai_client:

            try:

                prompt = f"""
Create a professional resume summary.

Candidate name:
{name}

Education:
{education}

Skills:
{skills}

Experience:
{experience}

Requirements:

- Write 3 to 4 sentences.
- Use professional resume language.
- Do not invent qualifications.
- Do not mention that AI was used.
- Keep it concise.
- Focus on skills, education and practical experience.
- Make it suitable for a professional resume.
"""


                response = openai_client.responses.create(

                    model=OPENAI_MODEL,

                    input=prompt

                )


                summary = response.output_text.strip()


                if summary:

                    print(
                        "AI SUMMARY: OpenAI SUCCESS"
                    )


                    return jsonify({

                        "summary":
                            summary,

                        "ai_generated":
                            True,

                        "provider":
                            "openai"

                    }), 200


            except Exception as e:

                print("")
                print(
                    "========================================"
                )

                print(
                    "OPENAI SUMMARY FAILED"
                )

                print(
                    "Using LOCAL FALLBACK instead."
                )

                print(
                    str(e)
                )

                print(
                    "========================================"
                )

                print("")


        # ====================================================
        # LOCAL FALLBACK
        # ====================================================

        summary_parts = []


        if education:

            summary_parts.append(

                f"{name} is a motivated professional "
                f"with a background in {education}."

            )

        else:

            summary_parts.append(

                f"{name} is a motivated and "
                f"career-focused professional."

            )


        if skills:

            summary_parts.append(

                f"Demonstrates strong skills in {skills}."

            )


        if experience:

            summary_parts.append(

                f"Has practical experience in {experience}."

            )


        summary_parts.append(

            "Strongly committed to applying "
            "technical knowledge, problem-solving "
            "abilities, and continuous learning "
            "to contribute effectively in a "
            "professional environment."

        )


        summary = " ".join(
            summary_parts
        )


        print(
            "AI SUMMARY: LOCAL FALLBACK USED"
        )


        return jsonify({

            "summary":
                summary,

            "ai_generated":
                True,

            "provider":
                "local"

        }), 200


    except Exception as e:

        print(
            "AI SUMMARY ERROR:",
            str(e)
        )

        return jsonify({

            "message":
                "Unable to generate resume summary.",

            "error":
                str(e)

        }), 500


# ============================================================
# AI RESUME IMPROVEMENT
# ============================================================

@app.route(
    "/api/ai/improve",
    methods=["POST"]
)
def ai_improve():

    try:

        data = request.get_json()


        if not data:

            return jsonify({

                "message":
                    "Invalid request"

            }), 400


        # ====================================================
        # RECEIVE RESUME
        # ====================================================

        personal = data.get(
            "personal",
            {}
        )


        summary = data.get(
            "summary",
            ""
        )


        education = data.get(
            "education",
            []
        )


        experience = data.get(
            "experience",
            []
        )


        skills = data.get(
            "skills",
            []
        )


        projects = data.get(
            "projects",
            []
        )


        certifications = data.get(
            "certifications",
            []
        )


        languages = data.get(
            "languages",
            []
        )


        # ====================================================
        # VALIDATION
        # ====================================================

        if not personal.get("name"):

            return jsonify({

                "message":
                    "Please enter your name first."

            }), 400


        if (
            not summary
            and not education
            and not experience
            and not skills
            and not projects
        ):

            return jsonify({

                "message":
                    "Please add some resume information first."

            }), 400


        # ====================================================
        # BUILD RESUME TEXT
        # ====================================================

        resume_text = f"""
CANDIDATE

Name:
{personal.get("name", "")}

Professional Title:
{personal.get("title", "")}

Location:
{personal.get("location", "")}

LinkedIn:
{personal.get("linkedin", "")}

Website:
{personal.get("website", "")}


PROFESSIONAL SUMMARY

{summary}


EDUCATION

{json.dumps(
    education,
    ensure_ascii=False,
    indent=2
)}


EXPERIENCE

{json.dumps(
    experience,
    ensure_ascii=False,
    indent=2
)}


SKILLS

{json.dumps(
    skills,
    ensure_ascii=False,
    indent=2
)}


PROJECTS

{json.dumps(
    projects,
    ensure_ascii=False,
    indent=2
)}


CERTIFICATIONS

{json.dumps(
    certifications,
    ensure_ascii=False,
    indent=2
)}


LANGUAGES

{json.dumps(
    languages,
    ensure_ascii=False,
    indent=2
)}
"""


        # ====================================================
        # TRY REAL OPENAI
        # ====================================================

        if openai_client:

            try:

                prompt = f"""
You are an expert professional resume reviewer and ATS
optimization assistant.

Analyze the following resume carefully.

{resume_text}

Return ONLY valid JSON.

Use exactly this structure:

{{
    "score": 0,
    "overall_feedback": "",
    "strengths": [],
    "weaknesses": [],
    "summary_feedback": "",
    "experience_feedback": [],
    "skills_feedback": [],
    "project_feedback": [],
    "education_feedback": [],
    "ats_keywords": [],
    "missing_sections": [],
    "action_items": []
}}

Rules:

1. score must be an integer from 0 to 100.

2. Do not invent experience or qualifications.

3. Do not criticize the person personally.

4. Evaluate professional resume quality.

5. Focus on clarity, relevance, ATS readability,
   measurable achievements, action verbs and structure.

6. Strengths should contain useful positive observations.

7. Weaknesses should identify specific improvement areas.

8. summary_feedback should explain how the summary can improve.

9. experience_feedback should contain specific suggestions.

10. skills_feedback should contain specific suggestions.

11. project_feedback should contain specific suggestions.

12. education_feedback should contain specific suggestions.

13. ats_keywords should suggest relevant keywords based ONLY
    on information already present in the resume.

14. Do not fabricate technologies or job experience.

15. missing_sections should identify useful sections that
    are absent.

16. action_items should be practical and prioritized.

17. Keep the response concise and useful.

18. Return JSON only.
"""


                response = openai_client.responses.create(

                    model=OPENAI_MODEL,

                    input=prompt

                )


                raw_output = response.output_text.strip()


                # =================================================
                # CLEAN JSON RESPONSE
                # =================================================

                raw_output = re.sub(

                    r"^```json\s*",

                    "",

                    raw_output,

                    flags=re.IGNORECASE

                )


                raw_output = re.sub(

                    r"^```\s*",

                    "",

                    raw_output

                )


                raw_output = re.sub(

                    r"\s*```$",

                    "",

                    raw_output

                )


                try:

                    result = json.loads(
                        raw_output
                    )


                except json.JSONDecodeError:

                    print(
                        "OPENAI RETURNED INVALID JSON"
                    )

                    print(
                        raw_output
                    )

                    print(
                        "Using LOCAL FALLBACK instead."
                    )

                    result = None


                if result is not None:

                    # =================================================
                    # SAFE DEFAULTS
                    # =================================================

                    result.setdefault(
                        "score",
                        0
                    )

                    result.setdefault(
                        "overall_feedback",
                        ""
                    )

                    result.setdefault(
                        "strengths",
                        []
                    )

                    result.setdefault(
                        "weaknesses",
                        []
                    )

                    result.setdefault(
                        "summary_feedback",
                        ""
                    )

                    result.setdefault(
                        "experience_feedback",
                        []
                    )

                    result.setdefault(
                        "skills_feedback",
                        []
                    )

                    result.setdefault(
                        "project_feedback",
                        []
                    )

                    result.setdefault(
                        "education_feedback",
                        []
                    )

                    result.setdefault(
                        "ats_keywords",
                        []
                    )

                    result.setdefault(
                        "missing_sections",
                        []
                    )

                    result.setdefault(
                        "action_items",
                        []
                    )


                    try:

                        result["score"] = int(
                            result["score"]
                        )

                    except Exception:

                        result["score"] = 0


                    result["score"] = max(

                        0,

                        min(
                            100,
                            result["score"]
                        )

                    )


                    result["ai_generated"] = True

                    result["provider"] = "openai"


                    print(
                        "AI IMPROVEMENT: OPENAI SUCCESS"
                    )


                    return jsonify(
                        result
                    ), 200


            except Exception as e:

                print("")
                print(
                    "========================================"
                )

                print(
                    "OPENAI RESUME IMPROVEMENT FAILED"
                )

                print(
                    "Using LOCAL FALLBACK instead."
                )

                print(
                    str(e)
                )

                print(
                    "========================================"
                )

                print("")


        # ====================================================
        # LOCAL RESUME REVIEW FALLBACK
        # ====================================================

        result = create_local_resume_review(

            personal=personal,

            summary=summary,

            education=education,

            experience=experience,

            skills=skills,

            projects=projects,

            certifications=certifications,

            languages=languages

        )


        print(
            "AI IMPROVEMENT: LOCAL FALLBACK USED"
        )


        return jsonify(
            result
        ), 200


    except Exception as e:

        print(
            "AI IMPROVEMENT ERROR:",
            str(e)
        )

        return jsonify({

            "message":
                "Unable to analyze resume.",

            "error":
                str(e)

        }), 500


# ============================================================
# LOCAL RESUME REVIEW
# ============================================================

def create_local_resume_review(

    personal,

    summary,

    education,

    experience,

    skills,

    projects,

    certifications,

    languages

):

    score = 50


    strengths = []

    weaknesses = []

    action_items = []

    missing_sections = []

    ats_keywords = []

    experience_feedback = []

    skills_feedback = []

    project_feedback = []

    education_feedback = []


    # ========================================================
    # PERSONAL INFORMATION
    # ========================================================

    if personal.get("name"):

        score += 5

        strengths.append(
            "Candidate name is clearly provided."
        )

    else:

        weaknesses.append(
            "Candidate name is missing."
        )


    if personal.get("email"):

        score += 5

        strengths.append(
            "Contact email is provided."
        )

    else:

        weaknesses.append(
            "Add a professional email address."
        )

        action_items.append(
            "Add your professional email address."
        )


    if personal.get("phone"):

        score += 3

    else:

        action_items.append(
            "Add a phone number."
        )


    if personal.get("linkedin"):

        score += 3

        strengths.append(
            "LinkedIn profile is provided."
        )

    else:

        action_items.append(
            "Add a LinkedIn profile if available."
        )


    if personal.get("title"):

        score += 2

        strengths.append(
            "Professional title is provided."
        )

    else:

        action_items.append(
            "Add a clear professional title."
        )


    # ========================================================
    # SUMMARY
    # ========================================================

    if summary and len(
        summary.strip()
    ) >= 80:

        score += 8

        strengths.append(
            "The resume contains a reasonably developed professional summary."
        )

        summary_feedback = (

            "Keep the summary concise and focus on "
            "your strongest skills, specialization, "
            "and the type of role you want."

        )

    elif summary:

        score += 4

        weaknesses.append(
            "The professional summary is relatively short."
        )

        summary_feedback = (

            "Expand the summary slightly and make "
            "it more specific to your target role."

        )

        action_items.append(
            "Improve the professional summary."
        )

    else:

        summary_feedback = (

            "Add a concise professional summary "
            "highlighting your strongest skills."

        )

        weaknesses.append(
            "Professional summary is missing."
        )

        action_items.append(
            "Add a professional summary."
        )


    # ========================================================
    # EDUCATION
    # ========================================================

    if education:

        score += 5

        strengths.append(
            "Education information is included."
        )

        education_feedback.append(

            "Keep degree, institution and dates "
            "clearly formatted."

        )

    else:

        missing_sections.append(
            "Education"
        )

        education_feedback.append(

            "Add your highest relevant educational qualification."

        )


    # ========================================================
    # EXPERIENCE
    # ========================================================

    if experience:

        score += 8

        strengths.append(
            "Work or internship experience is included."
        )


        for item in experience:

            if not isinstance(
                item,
                dict
            ):

                continue


            description = item.get(
                "description",
                ""
            )


            if description:

                if len(
                    description
                ) < 80:

                    experience_feedback.append(

                        "Expand experience descriptions "
                        "with responsibilities and outcomes."

                    )

                else:

                    experience_feedback.append(

                        "Use action verbs and measurable "
                        "results where possible."

                    )

            else:

                experience_feedback.append(

                    "Add a description for each experience entry."

                )


    else:

        weaknesses.append(

            "No work experience or internship is listed."

        )

        experience_feedback.append(

            "If you have internships, freelance work, "
            "academic work or relevant practical experience, "
            "add them."

        )


    # ========================================================
    # SKILLS
    # ========================================================

    if skills:

        score += 7

        strengths.append(
            "A dedicated skills section is present."
        )

        skills_feedback.append(

            "Group skills logically, for example "
            "Programming, Frameworks, Databases and Tools."

        )


        for skill in skills:

            if skill and str(
                skill
            ).strip():

                ats_keywords.append(
                    str(skill).strip()
                )


    else:

        weaknesses.append(
            "Skills section is missing."
        )

        skills_feedback.append(

            "Add relevant technical and professional skills."

        )

        action_items.append(
            "Add a skills section."
        )


    # ========================================================
    # PROJECTS
    # ========================================================

    if projects:

        score += 5

        strengths.append(
            "Projects are included."
        )


        for project in projects:

            if not isinstance(
                project,
                dict
            ):

                continue


            description = project.get(
                "description",
                ""
            )


            if description:

                project_feedback.append(

                    "Explain the technology used, "
                    "your contribution and the outcome."

                )

            else:

                project_feedback.append(

                    "Add a meaningful description for each project."

                )


    else:

        missing_sections.append(
            "Projects"
        )

        project_feedback.append(

            "Add 2–3 relevant projects, especially "
            "for technical or entry-level roles."

        )


    # ========================================================
    # CERTIFICATIONS
    # ========================================================

    if certifications:

        score += 2

        strengths.append(
            "Certifications are included."
        )


    # ========================================================
    # LANGUAGES
    # ========================================================

    if languages:

        score += 1


    # ========================================================
    # ATS KEYWORDS
    # ========================================================

    common_keywords = [

        "JavaScript",
        "React",
        "Python",
        "SQL",
        "Git",
        "GitHub",
        "HTML",
        "CSS",
        "API",
        "REST",
        "Database",
        "Problem Solving",
        "Flask",
        "Django",
        "Node.js",
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Java",
        "C++",
        "C",
        "Machine Learning",
        "Deep Learning",
        "TensorFlow",
        "AWS",
        "Docker"

    ]


    existing_text = (

        data_to_lowercase(
            personal
        )

        + " "

        + str(summary).lower()

        + " "

        + data_to_lowercase(
            education
        )

        + " "

        + data_to_lowercase(
            experience
        )

        + " "

        + data_to_lowercase(
            skills
        )

        + " "

        + data_to_lowercase(
            projects
        )

        + " "

        + data_to_lowercase(
            certifications
        )

    )


    for keyword in common_keywords:

        if keyword.lower() in existing_text:

            if keyword not in ats_keywords:

                ats_keywords.append(
                    keyword
                )


    # ========================================================
    # REMOVE DUPLICATE KEYWORDS
    # ========================================================

    ats_keywords = list(
        dict.fromkeys(
            ats_keywords
        )
    )


    # ========================================================
    # FINAL SCORE
    # ========================================================

    score = max(

        0,

        min(
            100,
            score
        )

    )


    # ========================================================
    # DEFAULT FEEDBACK
    # ========================================================

    if not weaknesses:

        weaknesses.append(

            "No major structural weaknesses detected."

        )


    if not action_items:

        action_items.append(

            "Review every section and tailor the resume "
            "to the specific job description."

        )


    if not experience_feedback:

        experience_feedback.append(

            "Use concise bullet points and measurable outcomes."

        )


    if not skills_feedback:

        skills_feedback.append(

            "Keep skills relevant to the target position."

        )


    if not project_feedback:

        project_feedback.append(

            "Highlight your role, technology and measurable outcome."

        )


    if not education_feedback:

        education_feedback.append(

            "Keep education information concise and easy to scan."

        )


    # ========================================================
    # RETURN REPORT
    # ========================================================

    return {

        "score":
            score,

        "overall_feedback": (

            "The resume has a useful foundation. "
            "Improve specificity, measurable achievements, "
            "ATS-friendly keywords and role relevance."

        ),

        "strengths":
            strengths,

        "weaknesses":
            weaknesses,

        "summary_feedback":
            summary_feedback,

        "experience_feedback":
            experience_feedback,

        "skills_feedback":
            skills_feedback,

        "project_feedback":
            project_feedback,

        "education_feedback":
            education_feedback,

        "ats_keywords":
            ats_keywords,

        "missing_sections":
            missing_sections,

        "action_items":
            action_items,

        "ai_generated":
            True,

        "provider":
            "local"

    }


# ============================================================
# HELPER
# ============================================================

def data_to_lowercase(data):

    try:

        return json.dumps(

            data,

            ensure_ascii=False

        ).lower()

    except Exception:

        return str(
            data
        ).lower()


# ============================================================
# RUN SERVER
# ============================================================

if __name__ == "__main__":

    print("")

    print(
        "========================================"
    )

    print(
        "          ResumeCraft Backend"
    )

    print(
        "========================================"
    )

    print(
        "Server: http://127.0.0.1:5000"
    )


    if openai_client:

        print(
            "AI Resume Generator: OPENAI READY"
        )

        print(
            f"AI Model: {OPENAI_MODEL}"
        )

        print(
            "Fallback: LOCAL ENABLED"
        )

    else:

        print(
            "AI Resume Generator: LOCAL FALLBACK"
        )


    print(
        "AI Resume Improvement: READY"
    )

    print(
        "========================================"
    )

    print("")


    app.run(

        debug=True,

        host="127.0.0.1",

        port=5000

    )