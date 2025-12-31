export type IFaq =  {
  id: string;
  title: string;
  desc: string;
  isShow?: boolean;
  pageType?: 'ai' | 'web' | 'cloud';
}

const faq_data: IFaq[] = [
  // AI-Tek Questions
  {
    id: "One",
    title: "What is AI Tek School?",
    desc: "AI Tek School is a comprehensive program covering Artificial Intelligence, Machine Learning, and Data Science. You'll learn Python, statistics, ML algorithms, deep learning, and work on real-world AI projects to become industry-ready.",
    isShow: true,
    pageType: "ai",
  },
  {
    id: "Two",
    title: "Do I need prior coding experience for AI Tek School?",
    desc: "Basic programming knowledge is helpful but not required—we start with Python fundamentals and gradually move to advanced AI, ML, and Data Science concepts. Our curriculum is designed for all skill levels.",
    pageType: "ai",
  },
  {
    id: "Three",
    title: "What kind of AI projects will I work on?",
    desc: "You'll build real-world AI projects including chatbots, recommendation systems, fraud detection models, image recognition, natural language processing, computer vision, and predictive analytics models.",
    pageType: "ai",
  },
  {
    id: "Four",
    title: "What Machine Learning concepts will I learn?",
    desc: "You'll master supervised learning (regression, classification), unsupervised learning (clustering, dimensionality reduction), deep learning, neural networks, ensemble methods, and model evaluation techniques.",
    pageType: "ai",
  },
  {
    id: "Five",
    title: "What Data Science skills will I gain?",
    desc: "You'll learn data collection, cleaning, and preprocessing, statistical analysis, data visualization, exploratory data analysis (EDA), feature engineering, and how to derive insights from large datasets.",
    pageType: "ai",
  },
  {
    id: "Six",
    title: "What tools and technologies will I use?",
    desc: "You'll work with Jupyter Notebooks, Google Colab, AWS/Azure for cloud computing, Docker for containerization, Git for version control, and popular libraries like NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn.",
    pageType: "ai",
  },
  {
    id: "Seven",
    title: "How long is the AI Tek School program?",
    desc: "The complete program is 18 months: 6 months for ML Foundation, 6 months for Advanced ML & Deep Learning, and 6 months for real-world projects and internships with industry partners.",
    pageType: "ai",
  },
  {
    id: "Eight",
    title: "What career opportunities will I have?",
    desc: "Graduates can pursue careers as Data Scientists, Machine Learning Engineers, AI Engineers, Data Analysts, Business Intelligence Analysts, Research Scientists, and AI Product Managers in top tech companies.",
    pageType: "ai",
  },
  // Web-Tek Questions
  {
    id: "One",
    title: "What is Web Tek School?",
    desc: "Web Tek School is a comprehensive program covering MERN stack, Python full stack, and Java full stack development. You'll learn modern web development technologies including React, Node.js, Spring Boot, Django, and more to build scalable full-stack applications.",
    isShow: true,
    pageType: "web",
  },
  {
    id: "Two",
    title: "Do I need prior coding experience for Web Tek School?",
    desc: "Basic programming knowledge is helpful but not required—we start with fundamentals (HTML, CSS, JavaScript) and gradually move to advanced full-stack concepts. Our curriculum is designed for all skill levels.",
    pageType: "web",
  },
  {
    id: "Three",
    title: "What will I learn in the MERN stack track?",
    desc: "You'll master MongoDB for NoSQL databases, Express.js for backend APIs, React.js for frontend UI development, and Node.js for server-side JavaScript. Build real-world applications with authentication, RESTful APIs, and modern JavaScript frameworks.",
    pageType: "web",
  },
  {
    id: "Four",
    title: "What will I learn in the Python full stack track?",
    desc: "You'll learn Django and Flask web frameworks for backend development, PostgreSQL for databases, React.js for frontend, RESTful APIs, ORM (Object-Relational Mapping), and deployment. Build scalable Python applications with industry best practices.",
    pageType: "web",
  },
  {
    id: "Five",
    title: "What will I learn in the Java full stack track?",
    desc: "You'll master Spring Boot for enterprise Java applications, Spring Security for authentication and authorization, React.js for frontend, MySQL databases, microservices architecture, and RESTful API development to build scalable enterprise applications.",
    pageType: "web",
  },
  {
    id: "Six",
    title: "What tools and technologies will I use?",
    desc: "You'll work with Git & GitHub for version control, VS Code for development, MySQL/PostgreSQL/MongoDB for databases, Postman for API testing, Docker for containerization, and cloud platforms like AWS, Vercel, or Heroku for deployment.",
    pageType: "web",
  },
  {
    id: "Seven",
    title: "How long is the Web Tek School program?",
    desc: "The program includes 6 months of fundamentals, 6 months of advanced full-stack development (MERN, Python, or Java), and 6 months of real-world projects and internships with industry partners.",
    pageType: "web",
  },
  {
    id: "Eight",
    title: "What career opportunities will I have?",
    desc: "Graduates can pursue careers as Full Stack Developers, Frontend Developers, Backend Developers, Software Engineers, Web Application Developers, and DevOps Engineers in top tech companies across various industries.",
    pageType: "web",
  },
  // Cloud-Tek Questions
  {
    id: "One",
    title: "What is Cloud Tek School?",
    desc: "Cloud Tek School is a comprehensive program covering Cloud Computing, DevOps, and Cybersecurity. You'll learn AWS, Azure, Docker, Kubernetes, CI/CD pipelines, infrastructure as code, and security best practices to become industry-ready.",
    isShow: true,
    pageType: "cloud",
  },
  {
    id: "Two",
    title: "Do I need prior experience for Cloud Tek School?",
    desc: "Basic Linux and networking knowledge is helpful but not required—we start with cloud fundamentals and gradually move to advanced DevOps, containerization, and security concepts. Our curriculum is designed for all skill levels.",
    pageType: "cloud",
  },
  {
    id: "Three",
    title: "What cloud platforms will I learn?",
    desc: "You'll master Amazon Web Services (AWS) and Microsoft Azure cloud platforms, including EC2, S3, Lambda, VPC, IAM, CloudFormation, and Azure services for building and deploying scalable cloud infrastructure.",
    pageType: "cloud",
  },
  {
    id: "Four",
    title: "What DevOps tools and practices will I learn?",
    desc: "You'll learn Docker for containerization, Kubernetes for orchestration, Jenkins/GitHub Actions for CI/CD pipelines, Terraform for infrastructure as code, Ansible for automation, and GitOps practices for managing cloud infrastructure.",
    pageType: "cloud",
  },
  {
    id: "Five",
    title: "What cybersecurity skills will I gain?",
    desc: "You'll learn cloud security best practices, identity and access management (IAM), network security, encryption, security monitoring, compliance frameworks (SOC 2, ISO 27001), vulnerability assessment, and incident response.",
    pageType: "cloud",
  },
  {
    id: "Six",
    title: "What tools and technologies will I use?",
    desc: "You'll work with AWS Console, Azure Portal, Docker, Kubernetes, Terraform, Ansible, Jenkins, GitHub Actions, AWS CloudWatch, monitoring tools like Prometheus and Grafana, and security scanning tools.",
    pageType: "cloud",
  },
  {
    id: "Seven",
    title: "How long is the Cloud Tek School program?",
    desc: "The complete program is 18 months: 6 months for Cloud Fundamentals and Linux, 6 months for Advanced DevOps and Containerization, and 6 months for real-world cloud projects and internships with industry partners.",
    pageType: "cloud",
  },
  {
    id: "Eight",
    title: "What career opportunities will I have?",
    desc: "Graduates can pursue careers as Cloud Engineers, DevOps Engineers, Site Reliability Engineers (SRE), Cloud Security Engineers, Infrastructure Engineers, Solution Architects, and Cloud Consultants in top tech companies.",
    pageType: "cloud",
  },
];


export default faq_data;