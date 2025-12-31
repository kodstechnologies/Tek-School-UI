

// testimonial type 
type ITestimonial = {
  id: number;
  user?: string;
  name: string;
  location: string;
  desc: string;
  rating:number;
}

export const feed_back_two: ITestimonial[] = [
  {
    id: 1,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Aarav Sharma',
    location: 'Mumbai, India',
    desc: 'Tek School provided me with the skills and confidence I needed to excel in my job. The hands-on approach made learning effective.',
    rating: 5
  },
  {
    id: 2,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Sneha Patel',
    location: 'Delhi, India',
    desc: 'The structured learning at Tek School helped me understand core concepts deeply, making me more prepared for job challenges.',
    rating: 5
  },
  {
    id: 3,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Rohan Gupta',
    location: 'Bangalore, India',
    desc: 'Thanks to Tek School, I was able to work on real projects that helped me transition smoothly into my job.',
    rating: 5
  },
  {
    id: 4,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Ananya Iyer',
    location: 'Hyderabad, India',
    desc: 'The practical assignments and projects gave me the confidence to tackle real-world job tasks.',
    rating: 4
  },
  {
    id: 5,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Vikram Menon',
    location: 'Chennai, India',
    desc: 'Learning at Tek School was an enriching experience that helped me land a great job opportunity.',
    rating: 5
  },
  {
    id: 6,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Priya Reddy',
    location: 'Pune, India',
    desc: 'Tek School not only taught me technical skills but also prepared me for interviews and the workplace.',
    rating: 5
  },
  {
    id: 7,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Rahul Verma',
    location: 'Kolkata, India',
    desc: 'The personalized mentorship at Tek School helped me feel more confident in my abilities at work.',
    rating: 4
  },
  {
    id: 8,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Meera Nair',
    location: 'Ahmedabad, India',
    desc: 'Tek School provided an industry-relevant curriculum that made my job transition seamless.',
    rating: 5
  },
  {
    id: 9,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Aditya Joshi',
    location: 'Lucknow, India',
    desc: 'The practical knowledge I gained at Tek School gave me an edge in my workplace.',
    rating: 4
  },
  {
    id: 10,
    user: '/assets/images/media/user_placeholder.png',
    name: 'Swati Desai',
    location: 'Jaipur, India',
    desc: 'Tek School’s hands-on projects helped me develop skills that I use in my job every day.',
    rating: 5
  }
];


// feedback one start
export const feedback_one = [
  {
    id: 1,
    user: "/assets/images/media/img_08.jpg",
    name: "Amit Sharma",
    location: "AI & ML Specialist",
    desc: `"At Tek School, we don’t just teach—we shape careers. Our curriculum is designed to bridge the gap between industry needs and student capabilities."`
  },
  {
    id: 2,
    user: "/assets/images/media/img_08.jpg",
    name: "Priya Iyer",
    location: "Senior Software Engineer",
    desc: `"Mentorship at Tek School is about more than just guidance; it’s about empowering students with the skills, confidence, and mindset to excel in the tech industry."`
  },
  {
    id: 3,
    user: "/assets/images/media/img_08.jpg",
    name: "Rahul Verma",
    location: "Full-Stack Developer",
    desc: `"Tek School’s hands-on approach ensures that students gain practical experience, making them job-ready from day one."`
  },
  {
    id: 4,
    user: "/assets/images/media/img_08.jpg",
    name: "Sneha Menon",
    location: "Data Scientist",
    desc: `"We bring real-world challenges into the classroom, helping students learn how to think, problem-solve, and innovate."`
  },
  {
    id: 5,
    user: "/assets/images/media/img_08.jpg",
    name: "Vikram Patel",
    location: "Tech Mentor",
    desc: `"Seeing our students transform into industry-ready professionals is what makes mentoring at Tek School so rewarding."`
  }
];

// feedback one end

// feedback three
export const feedback_three:{id: number;desc: string}[] = [
  {
    id:1,
    desc:'Quick solutions coupled with extraordinary performance—a recommendation thats unequivocal.'
  },
  {
    id:2,
    desc:'We are absolutely thrilled with the services provided by Babun! Their team went above and beyond to transform.'
  },
  {
    id:3,
    desc:'Babun Solutions has truly been a game changer for our business. Their expertise in developing our mobile app'
  },
]

// feedback four 
export const feedback_four:ITestimonial[] = [
  {
    id:1,
    desc:'Game-changer! Boosted efficiency, simplified tasks, and saved time. Highly recommended!',
    name:'John Smith',
    location:'Claifornia',
    user:'/assets/images/media/img_08.jpg',
    rating:5
  },
  {
    id:2,
    desc:'Game-changer! Boosted efficiency, simplified tasks, and saved time. Highly recommended!',
    name:'Zephyrlyn',
    location:'Valeria',
    user:'/assets/images/media/img_14.jpg',
    rating:4
  },
  {
    id:3,
    desc:'Game-changer! Boosted efficiency, simplified tasks, and saved time. Highly recommended!',
    name:'Quinvera',
    location:'Aqualuna',
    user:'/assets/images/media/img_15.jpg',
    rating:4.5
  },
]

// feedback five 
export const feedback_five:ITestimonial[] = [
  {
    id:1,
    desc:`"Extraordinary performance!  Quick solutions. Highly recommended."`,
    name:'James Bond.',
    location:'CEO & Head of Sky Tech Inc.',
    rating:5
  },
  {
    id:2,
    desc:`"Babun Solutions has truly been a game changer for our business."`,
    name:'John Smith',
    location:'CEO & Head of Sky Tech Inc.',
    rating:4
  },
  {
    id:3,
    desc:`"Quick solutions coupled with extraordinary performance—a recommendation."`,
    name:'Mark John',
    location:'CEO & Head of Sky Tech Inc.',
    rating:4.5
  }
]

// feedback six 
export const feedback_six: ITestimonial[] = [
  {
    id: 1,
    desc: "The AI-based learning platform has made coding accessible and enjoyable for our students, preparing them for the digital future.",
    name: "Assistant Professor, Computer Science",
    location: "Bangalore, India",
    rating: 5
  },
  {
    id: 2,
    desc: "Tek School has opened doors to endless opportunities for our students, bridging the gap between theory and practical application.",
    name: "Head of Academics",
    location: "Chennai, India",
    rating: 4.5
  },
  {
    id: 3,
    desc: "Tek School’s project-based learning methodology has prepared our students for real-world software development challenges.",
    name: "Training & Placement Officer",
    location: "Chennai, India",
    rating: 5
  }
];

