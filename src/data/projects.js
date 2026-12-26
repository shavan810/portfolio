
const img = (filename) =>
  `${import.meta.env.BASE_URL}images/${filename}`;

export const projects = [
  {
    title: "HireSmart",
    subtitle: "AI-Powered Job Portal",
    category: "AI",
    image: img("hiresmart.png"),
    description:
      "AI-powered job portal with job seeker and recruiter dashboards, Gemini resume analysis, job management and real-time notifications.",
    tech: ["MERN Stack", "Gemini API", "Cloudinary", "Socket.io"],
    live: "",
    github: "https://github.com/shavan810/HireSmart",
  },

  {
    title: "FindBack",
    subtitle: "Digital Lost-and-Found Intelligence System",
    category: "MERN",
    image: img("FINDBACK.png"),
    description:
      "A digital platform to report lost and found items, intelligent item matching, notifications and secure authentication.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    live: "https://my-lost-found.vercel.app/",
    github: "https://github.com/shavan810/myLost-Found",
  },

  {
    title: "E-Commerce UI",
    subtitle: "Modern Online Shopping Interface",
    category: "Frontend",
    image: img("ecomerce.png"),
    description:
      "Modern e-commerce frontend featuring product listings, product details, shopping cart, responsive layouts and attractive UI.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "API Integration"],
    live: "https://shavan-mart-01.vercel.app/",
    github: "https://github.com/shavan810/only-UI-amazon",
  },

  {
    title: "Swiggy UI",
    subtitle: "Food Delivery Website Interface",
    category: "Frontend",
    image: img("swiggy.png"),
    description:
      "Food delivery website interface with restaurant listings, food categories, menu cards and responsive design.",
    tech: ["React.js", "JavaScript", "Tailwind CSS"],
    live: "",
    github: "https://github.com/shavan810/my-swigy-clone",
  },

  {
    title: "Movie Booking System",
    subtitle: "Online Movie Ticket Booking",
    category: "MERN",
    image: img("movie-booking.png"),
    description:
      "Movie booking application with movie listings, show timings, seat selection and booking management.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    live: "https://github.com/shavan810/movieBookingSystem",
    github: "https://github.com/shavan810/movieBookingSystem",
  },

  {
    title: "Live Chat Application",
    subtitle: "WhatsApp-Inspired Real-Time Chat",
    category: "MERN",
    image: img("liveapp.png"),
    description:
      "Real-time messaging application featuring one-to-one conversations, chat interface and instant message delivery.",
    tech: ["React.js", "Node.js", "Socket.io", "MongoDB"],
    live: "https://realtimechatingapp-ggoc.onrender.com/login",
    github: "https://github.com/shavan810/RealTimeChatingApp-main",
  },

  {
    title: "More Projects Coming Soon",
    subtitle: "Always Building Something New",
    category: "Upcoming",
    image: img("futureProj.jpg"),
    description:
      "Continuously exploring new technologies and developing innovative projects. More exciting projects will be added soon.",
    tech: ["Learning", "Innovation", "Development"],
    live: "https://github.com/shavan810",
    github: "https://github.com/shavan810",
  },
];
