// Single source of truth - Extracted from resume
export const portfolioData = {
  personal: {
    preferredName: "Amine",
    name: "Mohamed Amine Bessrour",
    headline: "Software Engineering Student",
    phone: "873-353-0691",
    email: "mbess081@uottawa.ca",
    linkedin: "linkedin.com/in/mohamed-amine-bessrour",
    linkedinUrl: "https://linkedin.com/in/mohamed-amine-bessrour",
    github: "github.com/MohamedAmineBessrour",
    githubUrl: "https://github.com/MohamedAmineBessrour",
    resumePath: "/resume.pdf",
  },

  education: {
    institution: "University of Ottawa",
    degree: "BASc, Software Engineering",
    gpa: "96.1%",
    honors: "Dean's Honour List",
    period: "Sep 2022 – May 2026",
    location: "Ottawa, ON",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Programming Paradigms",
      "Computer Architecture",
      "Databases",
      "Software Architecture & Design",
      "Distributed Systems",
      "Algorithms Design & Analysis",
    ]
    ,
  },

  experience: [
    {
      id: 1,
      title: "Software Automation Engineer",
      type: "Co-op",
      company: "Lumentum",
      period: "Sep 2024 – Present",
      location: "Ottawa, ON",
      bullets: [
        "Scale instrument automation to 10+ optical device families by building a Python framework that abstracts SCPI command models and unifies TCP/UDP communications behind one driver API",
        "Increase test coverage by 30% for SONiC-based optical switches by implementing end-to-end calibration and performance validation suites using C#, Python, and Shell scripting",
        "Cut manual switch onboarding time by 75% via an Ubuntu-based ZTP pipeline using DHCP and HTTP",
      ],
    },
    {
      id: 2,
      title: "Deep Learning & Software Developer",
      type: "Co-op",
      company: "The Ottawa Hospital",
      period: "Jan 2024 – Apr 2024",
      location: "Ottawa, ON",
      bullets: [
        "Built a U-Net segmentation pipeline for prostate radiotherapy dose calculation, reducing planning time by 90%",
        "Achieved optimal memory/accuracy trade-offs by optimizing neural networks via quantization",
        'Co-authored "Automated Plan Generation for Prostate Radiotherapy Using Deep Learning (2024)"',
      ],
      articleUrl: "https://www.phiro.science/article/S2405-6316(24)00111-8/fulltext",
    },
    {
      id: 3,
      title: "Teaching Assistant",
      type: "Contract",
      company: "University of Ottawa",
      period: "Jan 2024 – Apr 2024",
      location: "Ottawa, ON",
      bullets: [
        "Led weekly labs and tutorials for ITI 1521, covering Java and object-oriented programming concepts",
        "Mentored students through coding exercises and provided individualized feedback to strengthen understanding",
      ],
    },
    {
      id: 4,
      title: "Software Developer",
      type: "Contract",
      company: "University of Ottawa",
      period: "Jan 2023 – Dec 2023",
      location: "Ottawa, ON",
      bullets: [
        "Upgraded university websites from Drupal 7 to Drupal 9, improving accessibility and UX for 50k+ users",
        "Developed migration pipelines using PHP, Python, YAML, and Drupal APIs, cutting processing time by 70%",
        "Automated cloud deployments with Bash and REST APIs to streamline QA and production workflows",
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: "Emotion Recognition",
      tech: ["Python", "TensorFlow", "Keras", "OpenCV", "Matplotlib"],
      bullets: [
        "Engineered a convolutional neural network with TensorFlow and Keras (ResNet50), applying transfer learning and fine-tuning to classify eight facial emotions with over 80% validation accuracy",
        "Implemented an OpenCV-based preprocessing pipeline for data cleaning and augmentation (scaling, flipping, rotation) and used Matplotlib to visualize performance metrics and assess model generalization",
      ],
      highlight: "80%+ validation accuracy",
    },
    {
      id: 2,
      title: "AlertUO",
      tech: ["React", "Laravel", "REST APIs", "AWS (EC2, S3)"],
      bullets: [
        "Built a Laravel REST backend for real-time campus safety alerts; deployed on EC2 with S3 storage",
        "Designed a responsive React UI emphasizing component reusability and cross-platform compatibility",
      ],
      highlight: "Low-latency real-time alerts",
    },
    {
      id: 3,
      title: "Car Price Estimation",
      tech: ["Jupyter", "scikit-learn", "NumPy", "Pandas", "Seaborn"],
      bullets: [
        "Created an end-to-end ML pipeline (regression, KNN, clustering) with cross-validation and feature scaling",
        "Performed EDA to visualize distributions, correlations, and model performance",
      ],
      highlight: "End-to-end ML pipeline",
    },
  ],

  skills: {
    languages: [
      "Python",
      "Java",
      "C#",
      "PHP",
      "Go",
      "SQL",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
    ],
    frameworks: [
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "Django",
      "React",
      "Angular",
      "Node.js",
      "Spring Boot",
      ".NET",
      "Laravel",
      "Drupal",
      "OpenCV",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "JUnit",
      "NUnit",
    ],
    tools: [
      "Git",
      "CI/CD (GitHub Actions/Jenkins)",
      "Bash/Shell",
      "Docker",
      "Postman",
      "Cypress",
      "Jupyter",
      "Linux",
      "Android Studio",
      "VS Code",
      "Visual Studio",
      "PyCharm",
      "AWS (EC2, S3)",
      "REST APIs",
    ],
  },
};

// Code representation for hero animation
export const codeRepresentation = `const developer = {
  name: "Mohamed Amine Bessrour",
  role: "Software Engineer",
  education: {
    school: "University of Ottawa",
    gpa: "96.1%",
    honors: "Dean's Honour List"
  },
  focus: [
    "Scalable Systems",
    "Automation frameworks",
    "Applied machine learning"
  ],
  stack: [
    "Python", "Java", "C#", "JavaScript", "SQL",
    "React", "TensorFlow", "AWS", "Docker"
  ],
  experience: [
    { company: "Lumentum", role: "Automation & Systems" },
    { company: "The Ottawa Hospital", role: "Healthcare AI" }
  ]
};`;
