// Skills: [icon name, label, link]. Clicking an icon opens the official site.
export const SKILLS = [
    ["react", "React", "https://react.dev"],
    ["nextdotjs", "Next.js", "https://nextjs.org"],
    ["javascript", "JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
    ["typescript", "TypeScript", "https://www.typescriptlang.org"],
    ["nodedotjs", "Node.js", "https://nodejs.org"],
    ["MySQL", "MySQL", "https://www.mysql.com"],
    ["MongoDB", "MongoDB", "https://www.mongodb.com"],
    ["postgresql", "PostgreSQL", "https://www.postgresql.org"],
    ["prisma/30355d", "Prisma", "https://www.prisma.io"],
    ["linux", "Linux", "https://www.linux.org"],
    ["docker", "Docker", "https://www.docker.com"],
    ["kubernetes", "Kubernetes", "https://kubernetes.io"],
    ["/icons/aws.svg", "AWS", "https://aws.amazon.com"],
    //["microsoftazure", "Azure", "https://azure.microsoft.com"],
    ["/icons/azure.svg", "Azure", "https://azure.microsoft.com"],
    ["googlecloud", "Google Cloud", "https://cloud.google.com"],
    ["prometheus", "Prometheus", "https://prometheus.io"],
    ["grafana", "Grafana", "https://grafana.com"],
    ["firebase", "Firebase", "https://firebase.google.com"],
    //["openjdk/30355d", "Java", "https://www.java.com"],
    ["/icons/java.svg", "Java", "https://www.java.com"],
    ["springboot", "Spring Boot", "https://spring.io/projects/spring-boot"],
  ];
  
  // To add a project, copy one entry and edit it.
  // Optional fields: github, live (demo link), r (a result line such as "Handles 500+ alerts a day").
  export const PROJECTS = [
    {
      t: "AquaFlow",
      d: "End-to-end platform for the pet fish trade: catalog, stock, orders and shipment tracking, with separate secure portals for owners, suppliers and buyers.",
      s: "Next.js · TypeScript · Spring Boot · PostgreSQL · Tailwind CSS · Docker · GitHub Actions",
      status: "ongoing",
      github: "https://github.com/SeneshGamage/AquaFlow",
    },
    {
      t: "My Portfolio",
      d: "My personal portfolio, built with Next.js. It has a scroll-drawn experience timeline, a recommendations section with approval by email, and a working contact form.",
      s: "Next.js, React, Redis, Nodemailer, Vercel, CI/CD",
      github: "https://github.com/SeneshGamage/portfolio",
    },
    {
      t: "CulinaryApp",
      d:"A culinary tutorial app with an AI cooking assistant, built in React Native.",
      s: "React Native, Expo, TypeScript, React Navigation, Zustand",
      status: "ongoing",
      github: "https://github.com/SeneshGamage/CulinaryApp",
    },
    {
      t: "Docker to Kubernetes",
      d: "A DevOps project: containerized a Node.js app, orchestrated it with Compose and Kubernetes, and automated builds with GitHub Actions CI/CD",
      s: "Docker, Kubernetes, Docker Compose, PostgreSQL, Node.js, GitHub Actions",
      status: "ongoing",
      github: "https://github.com/SeneshGamage/Docker-and-k8s",
    },
    {
      t: "Multi-cloud Incident Management",
      d: "A production system built at WSO2 that brings alerts from Azure Monitor, GCP Cloud Monitoring, Prometheus, Icinga2 and OpenSearch into one place, with ServiceNow tickets and Twilio escalation.",
      s: "Azure, GCP, Prometheus, ServiceNow, Twilio",
    },
    {
      t: "Stellarion",
      d: "A web platform that makes astronomy easy to learn. Built with my team as a UCSC group project.",
      s: "React, TypeScript, Node.js, PostgreSQL, Prisma, Firebase",
      github: "https://github.com/SeneshGamage/stellarion",
    },
  ];
  
  // Experience: the logo links to the url.
  export const EXPERIENCE = [
    { year: "2023", when: "2023 - 2026", org: "University of Colombo School of Computing", role: "BSc in Computer Science", logo: "/logos/ucsc.webp", url: "https://ucsc.cmb.ac.lk" },
    { year: "2025", when: "2025/11 - 2026/06", org: "Choreo Labs (Formerly WSO2", role: "Site Reliability Engineering Intern", logo: "/logos/choreo-labs.svg" , url: "https://choreolabs.com" },
  ];