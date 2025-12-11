export default function CollegeResumeTemplate() {
  // ----- STATIC DATA -----
  const data = {
    name: "Narendra Raghuwanshi",
    address: "XYZ/3, ABC Lane, Indore (M.P.) 452001",
    phone: "+91 888-888-8888",
    email: "narendra@example.com",
    github: "github.com/narendra",
    linkedin: "linkedin.com/in/narendra",

    careerObjective:
      "To secure a career in frontend development where I can apply my skills and contribute to organizational goals.",

    professionalQualification:
      "Pursuing B.Tech. from AITR Indore (2022–26) with specialization in IT (Average 00.00%)",

    sscSchool: "St. Joseph CBSE School",
    sscPercent: "90",
    sscYear: "2019",

    hscSchool: "St. Joseph CBSE School",
    hscPercent: "85",
    hscYear: "2021",

    technicalSkills: ["C/C++", "Java", "Data Structures", "Python", "React.js"],

    training: {
      org: "ABC Organization",
      description: "Completed industrial training in web development.",
      role: "Frontend Intern",
      duration: "4 weeks",
    },

    internship: {
      org: "XYZ Pvt. Ltd.",
      description: "Worked on UI development and API integration.",
      role: "React Developer Intern",
      duration: "2 months",
    },

    majorProject: {
      title: "AI Resume Builder",
      description:
        "Developed a web-based platform to generate resumes using predefined templates.",
      role: "Frontend Developer",
      duration: "13 weeks",
    },

    minorProject: {
      title: "Health & Care",
      description: "Web app to manage patient records and appointments.",
      role: "Frontend Developer",
      duration: "10 weeks",
    },

    activities: ["Participated in coding competitions", "College tech fest volunteer"],

    rewards: ["Won 1st prize in hackathon", "Certificate of Excellence in Java"],

    certifications: ["Python Certification - Coursera", "React Bootcamp - Udemy"],

    strengths: ["Hardworking", "Team Player"],

    improvements: ["Time Management", "Public Speaking"],

    hobbies: ["Playing Cricket", "Reading"],

    interests: ["Web Development", "AI & ML"],

    personal: {
      dob: "01/01/2004",
      gender: "Male",
      nationality: "Indian",
      maritalStatus: "Unmarried",
      languages: "Hindi, English",
      motherTongue: "Hindi",
      fatherName: "Mr. ABC Raghuwanshi",
      passport: "Applied For",
      address: "XYZ/3, ABC Lane, Indore (M.P.)",
    },

    references: {
      ref1: "Mr. Atul Bharat – Group Director, Acropolis Group – atul@acropolis.in",
      ref2:
        "HOD, Information Technology, Acropolis Institute of Technology & Research",
    },

    declarationDate: "10/11/2025",
    declarationPlace: "Indore",
  };

  // ----- TEMPLATE UI -----
  return (
    <div className="w-[800px] mx-auto p-10 text-[14px] leading-relaxed text-black bg-white">
      <h1 className="text-3xl font-bold">{data.name}</h1>

      <p>{data.address}</p>
      <p>{data.phone} | {data.email}</p>
      <p className="underline cursor-pointer">
        {data.github} | {data.linkedin}
      </p>

      <h2 className="mt-6 font-bold text-xl">Career Objective:</h2>
      <p>{data.careerObjective}</p>

      <h2 className="mt-6 font-bold text-xl">Academic Record:</h2>
      <p>⮚ {data.professionalQualification}</p>

      <h3 className="font-semibold mt-3">Educational Qualifications:</h3>
      <ul className="list-disc ml-5">
        <li>SSC from {data.sscSchool} with {data.sscPercent}% in {data.sscYear}</li>
        <li>HSC from {data.hscSchool} with {data.hscPercent}% in {data.hscYear}</li>
      </ul>

      <h2 className="mt-6 font-bold text-xl">Technical Skills:</h2>
      <ul className="list-disc ml-5">
        {data.technicalSkills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Training:</h2>
      <p>⮚ Organization: {data.training.org}</p>
      <p>⮚ Description: {data.training.description}</p>
      <p>⮚ Role: {data.training.role} — {data.training.duration}</p>

      <h2 className="mt-6 font-bold text-xl">Internship:</h2>
      <p>⮚ Organization: {data.internship.org}</p>
      <p>⮚ Description: {data.internship.description}</p>
      <p>⮚ Role: {data.internship.role} — {data.internship.duration}</p>

      <h2 className="mt-6 font-bold text-xl">Major Project:</h2>
      <p>⮚ Title: {data.majorProject.title}</p>
      <p>⮚ Description: {data.majorProject.description}</p>
      <p>⮚ Role: {data.majorProject.role} — {data.majorProject.duration}</p>

      <h2 className="mt-6 font-bold text-xl">Minor Project:</h2>
      <p>⮚ Title: {data.minorProject.title}</p>
      <p>⮚ Description: {data.minorProject.description}</p>
      <p>⮚ Role: {data.minorProject.role} — {data.minorProject.duration}</p>

      <h2 className="mt-6 font-bold text-xl">Co-curricular Activities:</h2>
      <ul className="list-disc ml-5">
        {data.activities.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Rewards & Accolades:</h2>
      <ul className="list-disc ml-5">
        {data.rewards.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Certifications:</h2>
      <ul className="list-disc ml-5">
        {data.certifications.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Strengths:</h2>
      <ul className="list-disc ml-5">
        {data.strengths.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Areas of Improvement:</h2>
      <ul className="list-disc ml-5">
        {data.improvements.map((imp, i) => (
          <li key={i}>{imp}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Hobbies:</h2>
      <ul className="list-disc ml-5">
        {data.hobbies.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Areas of Interest:</h2>
      <ul className="list-disc ml-5">
        {data.interests.map((int, i) => (
          <li key={i}>{int}</li>
        ))}
      </ul>

      <h2 className="mt-6 font-bold text-xl">Personal Details:</h2>
      <p>Date of Birth : {data.personal.dob}</p>
      <p>Gender : {data.personal.gender}</p>
      <p>Nationality : {data.personal.nationality}</p>
      <p>Marital Status : {data.personal.maritalStatus}</p>
      <p>Languages Known : {data.personal.languages}</p>
      <p>Mother Tongue : {data.personal.motherTongue}</p>
      <p>Father’s Name : {data.personal.fatherName}</p>
      <p>Passport Details : {data.personal.passport}</p>
      <p>Permanent Address : {data.personal.address}</p>

      <h2 className="mt-6 font-bold text-xl">References:</h2>
      <p>{data.references.ref1}</p>
      <p>{data.references.ref2}</p>

      <h2 className="mt-6 font-bold text-xl">Declaration:</h2>
      <p>
        I hereby declare that the information furnished above is true to the
        best of my knowledge.
      </p>

      <div className="mt-6">
        <p>Date: {data.declarationDate}</p>
        <p>Place: {data.declarationPlace}</p>
        <p className="mt-4 font-bold">{data.name}</p>
      </div>
    </div>
  );
}
