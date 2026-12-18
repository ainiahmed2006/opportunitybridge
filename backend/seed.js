require("dotenv").config();
const mongoose = require("mongoose");
const Internship = require("./models/Internship");

// 14 roles, each with 4 skills (most important first)
const roles = [
  { title: "Web Developer Intern", skills: ["HTML", "CSS", "JavaScript", "React"], description: "Build and improve responsive web pages." },
  { title: "Frontend Developer Intern", skills: ["React", "JavaScript", "CSS", "Git"], description: "Create user interfaces for our web products." },
  { title: "Backend Developer Intern", skills: ["Node.js", "Express", "MongoDB", "JavaScript"], description: "Build REST APIs and work with databases." },
  { title: "Full Stack Developer Intern", skills: ["React", "Node.js", "MongoDB", "Express"], description: "Work on both frontend and backend features." },
  { title: "Data Analyst Intern", skills: ["Python", "SQL", "Excel", "Statistics"], description: "Analyse data and build simple reports." },
  { title: "Machine Learning Intern", skills: ["Python", "Machine Learning", "Pandas", "NumPy"], description: "Train and test basic ML models." },
  { title: "Data Science Intern", skills: ["Python", "Pandas", "SQL", "Statistics"], description: "Explore datasets and find useful patterns." },
  { title: "Java Developer Intern", skills: ["Java", "OOP", "SQL", "Spring Boot"], description: "Develop and test backend services in Java." },
  { title: "Python Developer Intern", skills: ["Python", "Flask", "SQL", "Git"], description: "Write Python scripts and small web services." },
  { title: "Android Developer Intern", skills: ["Kotlin", "Android", "Java", "Firebase"], description: "Help build and test our mobile app." },
  { title: "UI/UX Design Intern", skills: ["Figma", "Wireframing", "Prototyping", "HTML"], description: "Design screens and user flows." },
  { title: "Cybersecurity Intern", skills: ["Networking", "Linux", "Python", "Security Basics"], description: "Help find and fix security weaknesses." },
  { title: "DevOps Intern", skills: ["Linux", "Git", "Docker", "AWS"], description: "Assist with deployment and cloud setup." },
  { title: "Software Testing Intern", skills: ["Manual Testing", "Selenium", "Java", "SQL"], description: "Write test cases and report bugs." },
];

const companies = [
  "BlueOrbit Technologies", "Nimbus Labs", "PixelNest Studios", "CodeCraft Solutions",
  "DataBridge Analytics", "Zenith Software", "GreenLeaf Systems", "Quantum Loop",
  "BrightPath Tech", "Silverline Digital",
];

const areas = [
  "Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Electronic City",
  "Marathahalli", "Hebbal", "Bellandur", "JP Nagar",
];

// Build the list: 5 internships for every role = 70 total
const internships = [];

for (let i = 0; i < roles.length; i++) {
  for (let j = 0; j < 5; j++) {
    const company = companies[(i + j * 3) % companies.length];
    const area = areas[(i * 2 + j) % areas.length];
    const stipend = 8000 + ((i + j) % 6) * 2000;

    // Take the first 2, 3 or 4 skills so the listings are not all identical
    const numSkills = 2 + (j % 3);
    const requiredSkills = roles[i].skills.slice(0, numSkills);

    internships.push({
      title: roles[i].title,
      company: company,
      location: area + ", Bangalore",
      description: roles[i].description,
      stipend: String(stipend),
      requiredSkills: requiredSkills,
    });
  }
}

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await Internship.deleteMany({}); // clears old internships so you never get duplicates
  await Internship.insertMany(internships);

  console.log(internships.length + " internships added!");
  await mongoose.disconnect();
}

seed();