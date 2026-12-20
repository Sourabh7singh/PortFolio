export const projects = [
  {
    title: "CRM Travel (SNE)",
    description:
      "An advanced, fully-fledged B2B Travel CRM and booking management ecosystem designed for travel agencies and corporate businesses. It streamlines the entire lifecycle of hotel reservations, banquet bookings, flight ticketing, and transportation logistics, featuring AI-driven quoting, dynamic task assignments, and automated vendor communications.",
    features: [
      "End-to-end booking workflow management for hotels, banquets, flights, and transport",
      "Dynamic task board with interactive drag-and-drop UI for query status tracking",
      "Automated email notifications and rate request generation for vendors",
      "AI-powered quotation builder to generate highly customizable premium quotes",
      "Role-based access control with comprehensive user and company administration",
      "Real-time analytics dashboard with key performance statistics and KPI tracking",
    ],
    tech: [
      "Next.js (App Router, v15)",
      "Django (REST Framework)",
      "PostgreSQL / SQLite",
      "Celery & Redis",
      "OpenAI & Generative AI",
      "NextAuth.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    live: "https://snetravel.in/overview",
  },
  {
    title: "NearbuyDukan",
    description:
      "A hyperlocal digital ecosystem connecting consumers with local shops and healthcare institutions. Enables virtual queue management, digital billing, real-time chat, location-based discovery, and secure medical record storage—eliminating waiting time and paper-based workflows.",
    features: [
      "Live token-based queue tracking for customers and patients",
      "Location-based discovery of nearby shops and healthcare centers",
      "Secure medical history and document storage",
      "Real-time chat between users and vendors",
      "Digital invoice generation with automated record keeping",
      "QR-based instant access for token booking and payments",
    ],
    tech: [
      "Next.js (App Router)",
      "MongoDB",
      "Prisma ORM (v6)",
      "Socket.io",
      "Redis",
      "NextAuth.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github: "https://github.com/Sourabh7singh/dukan_near_buy",
    live: "https://dukan-near-buy-tuws.vercel.app/overview",
  },

  {
    title: "Weather Application",
    description:
      "A modern React-based weather application delivering real-time weather data, 3-day forecasts, and hourly insights with geolocation support. Features a premium glassmorphism UI, responsive design, and optimized rendering for smooth performance.",
    features: [
      "Real-time weather data including temperature, humidity, wind speed, UV index, and pressure",
      "Automatic geolocation-based weather detection",
      "City-based global weather search functionality",
      "3-day forecast with interactive hourly weather visualization",
      "Responsive glassmorphism UI with dynamic twilight theme",
      "Performance optimization using GPU acceleration and efficient rendering techniques",
    ],
    tech: [
      "React.js (v18)",
      "JavaScript (ES6+)",
      "CSS3 (Flexbox, Grid, Glassmorphism)",
      "React Context API",
      "WeatherAPI",
      "REST API (fetch)",
    ],
    github: "https://github.com/Sourabh7singh/Weather_App",
    live: "https://weather-app-wheat-pi-24.vercel.app/",
  },

  {
    title: "ChatSphere",
    description:
      "A full-stack real-time chat application built with the MERN stack and Socket.IO. Enables one-on-one and group conversations with live messaging, user presence tracking, and secure authentication.",
    features: [
      "Real-time one-on-one messaging using Socket.IO",
      "Group chat with multiple participants",
      "Online/offline user presence tracking",
      "Secure authentication with OTP-based password reset",
      "Profile customization with image upload (Cloudinary)",
      "Lazy loading of messages for performance optimization",
      "Search functionality for conversations and groups",
      "Responsive UI with toast notifications",
    ],
    tech: [
      "React 18",
      "Node.js",
      "Express.js",
      "MongoDB (Mongoose)",
      "Socket.IO",
      "Tailwind CSS",
      "Cloudinary",
      "Nodemailer",
      "bcrypt",
    ],
    github: "https://github.com/Sourabh7singh/MernChatApp",
    live: "https://mern-chat-app-ashen-delta.vercel.app/overview",
  },

  {
    title: "Accident Fatality Prediction",
    description:
      "A machine learning-based predictive system that analyzes large-scale traffic accident data to forecast accident severity. Achieved ~85% accuracy using Random Forest and Logistic Regression, enabling data-driven road safety insights and risk assessment.",
    features: [
      "Built predictive models (Random Forest, Logistic Regression) achieving ~84–85% accuracy",
      "Performed extensive data preprocessing including cleaning, feature engineering, and encoding",
      "Implemented multiple missing value strategies (Mean vs Mode) for performance comparison",
      "Transformed temporal data into meaningful features like Time of Day",
      "Analyzed feature importance to identify key factors influencing accident severity",
      "Visualized trends and model performance using data analysis techniques",
    ],
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Jupyter Notebook",
    ],
    github: "https://github.com/Sourabh7singh/Machine-Learning-Project",
  },
  {
    title: "Digit Recognition System",
    description:
      "A deep learning-powered web application that recognizes handwritten digits in real-time using a CNN model trained on the MNIST dataset. Integrated with a Django backend to deliver fast and secure predictions through an interactive web interface.",
    features: [
      "Real-time handwritten digit recognition using a CNN model",
      "Achieved high accuracy on MNIST dataset (trained on 60,000+ samples)",
      "Implemented image preprocessing including resizing, grayscale conversion, and normalization",
      "Built a responsive UI for image upload and instant predictions",
      "Secure backend integration using Django with CSRF protection",
      "Optimized model inference for fast and efficient predictions",
    ],
    tech: [
      "Python",
      "Django",
      "TensorFlow",
      "Keras",
      "NumPy",
      "Pillow (PIL)",
      "HTML",
      "CSS",
      "JavaScript",
      "Gunicorn",
    ],
    github: "https://github.com/Sourabh7singh/DigitRecognitionSystem",
  },
  {
    title: "Alice in Wonderland RAG",
    description:
      "A high-precision Retrieval-Augmented Generation pipeline built over Alice's Adventures in Wonderland. Combines LangChain, ChromaDB, BGE embeddings, and Gemini to deliver fact-grounded answers, handle false-premise trick questions, and manage local database persistence automatically.",
    features: [
      "Auto-initialization of the vector database (loads, chunks, and indexes the text if missing)",
      "Chapter-aware chunking using Markdown header splitting plus 800-character chunks with 100-character overlap",
      "Maximal Marginal Relevance (MMR) retrieval to balance relevance and chunk diversity",
      "BGE query prefixing for higher semantic search precision",
      "Graceful handling of false-premise questions with fact-grounded answers",
      "Secure API key management via environment variables",
    ],
    tech: [
      "Python",
      "LangChain",
      "ChromaDB",
      "BAAI/bge-base-en-v1.5 (HuggingFace)",
      "Google Gemini 2.5 Flash (google-genai)",
      "python-dotenv",
    ],
    github: "https://github.com/Sourabh7singh/alice-in-wonderland-rag",
  },

  {
    title: "MongoForge",
    description:
      "A Django-inspired MongoDB ODM for Python. Define document schemas as classes with typed fields, validate data automatically, and run CRUD operations through a clean manager API, built on top of PyMongo.",
    features: [
      "Declarative schemas with 10 built-in field types and an extensible base field",
      "Rich validation: required, min/max length and value, regex, choices, and custom validators",
      "Django-style filter operators such as age__gte, name__in, and status__ne",
      "Metaclass-based field collection, model inheritance, and abstract models",
      "Manager API for create, bulk_create, filter, get, update, and delete operations",
      "Auto timestamps and to_mongo/from_mongo serialization",
      "148 tests that run without a live database, using mongomock",
    ],
    tech: ["Python", "PyMongo", "python-dotenv", "pytest", "mongomock"],
    github: "https://github.com/Sourabh7singh/MongoForge",
  }
];

export const titles = [
  "Full Stack Developer",
  "Python Developer",
  "Frontend Engineer",
  "Backend Developer",
  "Software Engineer",
];

export const skills = {
  Frontend: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Framer Motion",
    "HTML/CSS",
    "JavaScript",
    "Redux",
    "ShadCN UI"
  ],
  Backend: [
    "Node.js",
    "Express",
    "Django",
    "Django REST Framework",
    "Flask",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "Prisma ORM",
    "REST APIs",
    "JWT Authentication",
    "WebSockets"
  ],
  Tools: [
    "Git & GitHub",
    "Socket.io",
    "Postman",
    "AWS (Lambda, EC2, SES)",
    "Linux",
    "LangChain",
    "Vercel",
    "Figma"
  ],
  Cloud: [
    "AWS Lambda", 
    "Amazon EC2", 
    "Amazon S3", 
    "Amazon SES", 
    "Serverless Architecture"
  ],
};

export const experience = [
  {
    role: "Python Developer",
    company: "Befisc",
    location: "Noida, India",
    period: "Jun 2026 – Present",
    points: [
      "Deployed serverless AWS Lambda APIs handling 100k+ requests/sec.",
      "Built SES-based uptime alerts and automated web workflows.",
    ],
  },
  {
    role: "Software Developer",
    company: "SATHEE, IIT Kanpur",
    location: "Noida, India",
    period: "Jan 2025 – Jun 2026",
    points: [
      "Built scalable Django REST APIs for thousands of concurrent users.",
      "Cut API response time 30–40% and added real-time WebSocket updates.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "SATHEE, IIT Kanpur",
    location: "Noida, India",
    period: "Jun 2024 – Jan 2025",
    points: [
      "Developed Django backend modules and integrated 50+ REST APIs.",
      "Automated data workflows, improving team efficiency by 20%.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    location: "Lucknow, India",
    period: "Graduated 2025",
  },
];

export const certifications = [
  {
    name: "Google Data Analytics Professional Certificate",
    issuer: "Coursera / Google",
    year: "2024",
  },
  {
    name: "Python (Basic)",
    issuer: "Kaggle",
    year: "2023",
  },
];


export const journey = [
  { year: "2026", title: "AI, Automation & Backend Engineering", desc: "Python backend development, AI integrations, automation, APIs and production systems" },
  { year: "2025", title: "AI & ML Integration", desc: "Deep learning, digit recognition, predictive models and AI-powered applications" },
  { year: "2024", title: "Advanced Architecture", desc: "Socket.io, Redis, real-time systems and scalable application architecture" },
  { year: "2023", title: "Full Stack Projects", desc: "Built multiple MERN stack applications and explored modern web development" },
  { year: "2022", title: "Started Learning Web Development", desc: "Began with HTML, CSS and JavaScript" },
];


export const EMAIL = "souravhsingh2002@gmail.com";
export const GITHUB = "https://github.com/Sourabh7singh";
export const LINKEDIN = "https://linkedin.com/in/saurabh-singh-6458451b2";
export const RESUME = "/Saurabh_Singh_Developer.pdf";