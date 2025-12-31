import { IProject } from '../types/project-d-t';

const project_data:IProject[] = [
  {
    id:1,
    title:'1. Train Fundamentals',
    body_title:'Learn the fundamentals',
    body_desc:'Consultants specializing in strategy support organizations in achieving competitive excellence through deliberate.',
    body_icons: [
      '/assets/img/coursesflow/html.png',
      '/assets/img/coursesflow/css.png',
      '/assets/img/coursesflow/python.png',
      '/assets/img/coursesflow/sql.png',
    ],
    body_duration:"6 Months",
    body_timing:"5 days a week",
    body_subtitle:'Learn & Build',
    body_lists:[
      "Master core concepts through practical learning.",
    "Apply your knowledge by working on real projects.",
    "Develop confidence in building and deploying applications."
    ],
    bg_img:'/assets/img/media/fundamentalsweb.png',
    video_id:'aXFSJTjVjw0',
    isShow:true,
    parent:'accordionOne',
    page:'home'
  },
  {
    id:2,
    title:'2. Build Your First Web Application',
    body_title:'Approach',
        body_icons: [
      '/assets/img/icons/react.png',
      '/assets/img/icons/mongodb.png',
      '/assets/img/icons/nodejs.png',
      '/assets/img/icons/express.png',
    ],
    body_desc:'Consultants specializing in strategy support organizations in achieving competitive excellence through deliberate.',
    body_subtitle:'Master MERN stack',
    body_duration:"6 Months",
    body_timing:"5 days a week",
    body_lists: [
      'Set up React with Tailwind CSS.',
      'Build a Node.js & Express backend.',
      'Design a MongoDB schema.',
      'Develop a full-stack application with authentication.',
      'Build 5 mini projects for hands-on practice.'
    ],
    bg_img:'/assets/img/media/designWebsite.png',
    video_id:'DPjYyCcw4Po',
    parent:'accordionOne',
    page:'home'
  },
  {
  id: 3,
  title: '3. Practice, Work, Get Certified, Get a Job',
  body_title: 'Approach',
  body_desc: 'Enhance your skills with hands-on practice, build projects, earn certifications, and step into the industry with confidence.',
  body_icons: [
    '/assets/img/icons/project.png',
    '/assets/img/icons/certified.png',
    '/assets/img/icons/internship.png',
    '/assets/img/icons/working.png',
  ],
  body_duration: "6 Months",
  body_timing: "5 days a week",
  body_subtitle: 'Your Journey',
  body_lists: [
    'Work on real-world MERN projects.',
    'Develop a strong problem-solving mindset.',
    'Earn certifications to showcase expertise.',
    'Contribute to open-source and freelance work.',
    'Prepare for technical interviews and job applications.',
  ],
  bg_img: '/assets/img/media/getajob.jpg',
  video_id: 'aXFSJTjVjw0',
  parent: 'accordionOne',
  page: 'home'
}

]

const project_data1: IProject[] = [
  {
    id: 1,
    title: "1. Data Science Foundations",
    body_title: "Learn the Fundamentals",
    body_desc:
      "Master the core concepts of data science, including data analysis, statistics, and programming fundamentals.",
    body_icons: [
      "/assets/img/icons/python.png",
      "/assets/img/coursesflow/sql.png",
      "/assets/img/coursesflow/eda.png",
      "/assets/img/coursesflow/probability.png",
    ],
    body_duration: "6 Months",
    body_timing: "5 days a week",
    body_subtitle: "Foundation & Data Science",
    body_lists: [
      "Python Programming for Data Science",
      "SQL for Data Querying",
      "Exploratory Data Analysis (EDA)",
      "Statistical Analysis & Probability",
      "Data Visualization Basics",
    ],
    bg_img: "/assets/img/coursesflow/aimlFoundation.png",
    video_id: "aXFSJTjVjw0",
    isShow: true,
    parent: "accordionOne",
    page: "home",
  },
  {
    id: 2,
    title: "2. Data Science & Statistics",
    body_title: "Statistical Foundations",
    body_desc:
      "Master statistical concepts, probability theory, and data analysis techniques essential for data science and machine learning.",
    body_icons: [
      "/assets/img/coursesflow/probability.png",
      "/assets/img/coursesflow/tablue.png",
      "/assets/img/coursesflow/abSegmentation.png",
      "/assets/img/coursesflow/eda.png",
    ],
    body_subtitle: "Master Statistics",
    body_duration: "6 Months",
    body_timing: "5 days a week",
    body_lists: [
      "Probability Theory & Distributions",
      "Statistical Inference & Hypothesis Testing",
      "Regression Analysis & Correlation",
      "A/B Testing & Experimental Design",
      "Statistical Modeling & Validation",
    ],
    bg_img: "/assets/img/coursesflow/dsAndStatistics.webp",
    video_id: "DPjYyCcw4Po",
    parent: "accordionOne",
    page: "home",
    isShow: false,
  },
  {
    id: 3,
    title: "3. Data Analysis & Visualization",
    body_title: "Advanced Analytics & Insights",
    body_desc:
      "Master data analysis techniques, statistical modeling, and advanced visualization tools to extract meaningful insights from complex datasets.",
    body_icons: [
      "/assets/img/coursesflow/tablue.png",
      "/assets/img/coursesflow/probability.png",
      "/assets/img/coursesflow/abSegmentation.png",
      "/assets/img/coursesflow/eda.png",
    ],
    body_subtitle: "Master Data Analytics",
    body_duration: "6 Months",
    body_timing: "5 days a week",
    body_lists: [
      "Advanced Statistical Analysis",
      "Data Visualization with Tableau",
      "A/B Testing & Experimentation",
      "Customer Segmentation & Analytics",
      "Business Intelligence & Reporting",
    ],
    bg_img: "/assets/img/coursesflow/dsAndStatistics.webp",
    video_id: "DPjYyCcw4Po",
    parent: "accordionOne",
    page: "home",
    isShow: false,
  },
  {
    id: 4,
    title: "4. Big Data & Cloud Analytics",
    body_title: "Scalable Data Processing",
    body_desc:
      "Master big data technologies, cloud platforms, and distributed computing for processing and analyzing large-scale datasets.",
    body_icons: [
      '/assets/img/coursesflow/server.png',
      '/assets/img/coursesflow/cloudSecurity.png',
      '/assets/img/coursesflow/algorithm.png',
      '/assets/img/coursesflow/model.png',
    ],
    body_duration: "6 Months",
    body_timing: "5 days a week",
    body_subtitle: "Become a Data Expert",
    body_lists: [
      "Big Data Processing with Spark & Hadoop",
      "Cloud Data Warehouses (AWS, GCP, Azure)",
      "Real-time Data Streaming & Processing",
      "Data Pipeline Architecture & ETL",
      "Scalable Machine Learning on Cloud",
    ],
    bg_img: "/assets/img/coursesflow/bigdata.webp",
    video_id: "aXFSJTjVjw0",
    parent: "accordionOne",
    page: "home",
    isShow: false,
  },
  {
    id: 5,
    title: "5. Get real Internship",
    body_title: "Real-World Experience",
    body_desc:
      "Gain hands-on experience through real AI and Data Science internships and work on live AI projects with industry partners.",
    body_icons: [
      '/assets/img/icons/project.png',
      '/assets/img/icons/certified.png',
      '/assets/img/icons/internship.png',
      '/assets/img/icons/working.png',
    ],
    body_duration: "6 Months",
    body_timing: "5 days a week",
    body_subtitle: "Industry Experience",
    body_lists: [
      "Work along with industry experts.",
      "Apply your knowledge to real AI projects.",
      "Explore the inner workings of the AI sector.",
      "Attend Interviews with guidance & Training.",
      "Get experience letter with AI & Data Science skills.",
    ],
    bg_img: "/assets/img/media/getajob.jpg",
    video_id: "aXFSJTjVjw0",
    parent: "accordionOne",
    page: "home",
    isShow: false,
  },
];

export { project_data, project_data1 };
