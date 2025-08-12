// src/data/projectsData.js
import imgBlood from '../assets/Capture5.PNG'
import imgTutor from '../assets/image.png'
const projects = [
  {
    id: "blood-donation",
    name: "Blood Donation Platform",
    images: [
      imgBlood,
    ],
    shortDesc: "MERN platform to connect donors and recipients with role-based dashboards.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    description:
      "A full MERN application enabling donors to create donation requests, admins to manage users, and volunteers to coordinate campaigns. Implemented role-based auth, Stripe payments for funding, and an integrated blog for content.",
    liveLink: "cheery-toffee-edc4d2.netlify.app",
    githubClient: "https://github.com/mehedi963/Blood_Donate-Client-Code",
    challenges: [
      "Designing role-based access control and secure routes",
      "Optimizing search/filter for districts & upazilas",
      "Handling large image uploads reliably (imgBB integration)"
    ],
    futurePlans: [
      "Add multi-language support (Bengali/English)",
      "Mobile app with push notifications",
      "Improve matching algorithm for nearby donors"
    ],
    date: "2025-06-10"
  },
  {
    id: "language-tutor",
    name: "Language Tutor Finder",
    images: [imgTutor],
    shortDesc: "Find and book language tutors with filters and booking flow.",
    techStack: ["React", "Express", "MongoDB"],
    description: "Booking flow, payment integration, tutor profiles, and filtered search.",
    liveLink: "https://coffee-store-1e6e7.web.app",
    githubClient: "https://github.com/mehedi963/Tutore-Client-Side-Code",
    challenges: ["Real-time availability handling", "Designing good UX for filters"],
    futurePlans: ["Add ratings & reviews", "Video-call booking"],
    date: "2024-11-05"
  },
  // add more...
];

export default projects;
