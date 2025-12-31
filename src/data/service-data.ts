


// data type 
interface IService {
    id: number;
    icon: string;
    title: string;
    desc: string;
    page: string;
    link?: string;
}

const service_data:IService[] = [
  // home 1
  {
    id:1,
    icon:'/assets/images/icon/icon_23.svg',
    title:'Cloud Tek',
    desc:' Master Cloud Computing with hands-on training in AWS, Azure, Google Cloud, Docker, Kubernetes, and DevOps practices, equipping learners with scalable infrastructure and deployment skills for the modern tech industry.  ',
    page:'home',
    link:'/cloud-tek'
  },
  {
    id:2,
    icon:'/assets/images/icon/icon_24.svg',
    title:'AI Tek',
    desc:' Dive into Artificial Intelligence & Machine Learning, learning Python, Deep Learning, Neural Networks, and AI-driven applications, preparing students for cutting-edge AI careers and intelligent automation.  ',
    page:'home',
    link:'/ai-tek'
  },
  {
    id:3,
    icon:'/assets/images/icon/icon_26.svg',
    title:'Web Tek',
    desc:' Master Full-Stack Web Development with hands-on training in HTML, CSS, JavaScript, React, Node.js, and modern frameworks, equipping learners with job-ready skills for dynamic web applications and user experiences.',
    page:'home',
    link:'/web-tek'
  },
  // home 2
  {
    id:5,
    icon:'/assets/images/icon/self-learning.png',
    title:'Hands on Learning',
    desc:'Gain practical skills through real-world applications, hands-on experience, interactive projects, industry scenarios, and expert-led training.',
    page:'home-2'
  },
  {
    id:6,
    icon:'/assets/images/icon/project.png',
    title:'Project Development',
    desc:'Build industry-ready projects with expert guidance, real-world applications, hands-on experience, and cutting-edge technologies.',
    page:'home-2'
  },
  {
    id:7,
    icon:'/assets/images/icon/internship.png',
    title:'Internships',
    desc:'Get real-world experience as interns with industry leaders, professional mentorship, career development opportunities, skill enhancement.',
    page:'home-2'
  },
  // home 3
  {
    id:8,
    icon:'/assets/images/icon/icon_32.svg',
    title:'Agent Banking',
    desc:'Stay updated, check your bank account to manage funds and track transactions securely.',
    page:'home-3'
  },
  {
    id:9,
    icon:'/assets/images/icon/icon_33.svg',
    title:'Savings Account',
    desc:'Securely save money, earn interest with a dedicated savings account.',
    page:'home-3'
  },
  {
    id:10,
    icon:'/assets/images/icon/icon_34.svg',
    title:'Low Interest',
    desc:'Bank yields meager interest, limiting earnings on deposited funds and investments.',
    page:'home-3'
  },
  {
    id:11,
    icon:'/assets/images/icon/icon_35.svg',
    title:'Multiple Cards.',
    desc:'Bank cards offer easy payments and cash withdrawals, enhancing financial accessibility.',
    page:'home-3'
  },
  // home 4
  {
    id:12,
    icon:'/assets/images/icon/icon_40.svg',
    title:'Global Payment',
    desc:'Maximize convenience by paying for ads, subscriptions, and inventory with Mastercard®.',
    page:'home-4'
  },
  {
    id:13,
    icon:'/assets/images/icon/icon_41.svg',
    title:'Multiple Currency',
    desc:'Use receiving accounts in a growing number of currencies and get paid like a local.',
    page:'home-4'
  },
  {
    id:14,
    icon:'/assets/images/icon/icon_42.svg',
    title:'Online Payment',
    desc:'Use receiving accounts in a growing number of currencies and get paid like a local.',
    page:'home-4'
  },
  // home 5
  {
    id:15,
    icon:'/assets/img/icons/college.png',
    title:'Tek School at college',
    desc:'Bridges the gap between academics & industry, preparing students for real-world tech careers.',
    page:'home-5'
  },
  {
    id:16,
    icon:'/assets/img/icons/school.png',
    title:'Tek School at school',
    desc:'Nurtures young minds with foundational coding and tech skills for a bright future.',
    page:'home-5'
  },
  {
    id:17,
    icon:'/assets/images/icon/icon_95.svg',
    title:'Tek School at college',
    desc:'Bridges the gap between academics and industry, preparing students for real-world tech careers.',
    page:'home-5'
  },
  {
    id:18,
    icon:'/assets/images/icon/icon_95.svg',
    title:'Digital Marketing',
    desc:'Use receiving accounts in a growing number of currencies and get paid like a local.',
    page:'home-5'
  },
  {
    id:19,
    icon:'/assets/images/icon/icon_10.svg',
    title:'Our Mission',
    desc:'Early-Stage Coding Education:Introduces young learners to programming.',
    page:'home-5'
  },
  {
    id:20,
    icon:'/assets/images/icon/icon_11.svg',
    title:'Our Vision',
    desc:'Elit esse cillum dolore eui fugiat nulla pariatur.',
    page:'home-5'
  },
]

export default service_data;