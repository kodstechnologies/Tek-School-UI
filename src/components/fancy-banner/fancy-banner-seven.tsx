const FancyBannerSeven = ({ programType = 'web' }: { programType?: string }) => {
  const getProgramContent = () => {
    if (programType === 'cloud') {
      return {
        title: "Cloud Tek DevOps",
        subtitle: "All about our Cloud Tek DevOps program.",
        description: "Cloud Tek DevOps is Tek School's comprehensive Cloud Computing and DevOps program designed to equip students with the skills needed to build, deploy, and manage scalable cloud infrastructure and applications.",
        technologies: {
          left: [
            "☁️ AWS",
            "🔵 Azure", 
            "🌐 Google Cloud",
            "🐳 Docker",
            "⚙️ Kubernetes"
          ],
          right: [
            "🔧 Terraform",
            "📊 Prometheus",
            "🔍 ELK Stack",
            "🛡️ Security"
          ]
        }
      };
    } else if (programType === 'ai') {
      return {
        title: "AI & ML Tek",
        subtitle: "All about our AI & ML Tek program.",
        description: "AI & ML Tek is Tek School's comprehensive Artificial Intelligence and Machine Learning program designed to equip students with the skills needed to build intelligent solutions and data-driven applications.",
        technologies: {
          left: [
            "🤖 Machine Learning",
            "🧠 Deep Learning",
            "📊 Data Science",
            "🐍 Python",
            "🔬 TensorFlow"
          ],
          right: [
            "⚡ PyTorch",
            "📈 Pandas",
            "🔍 Scikit-learn",
            "📊 NumPy"
          ]
        }
      };
    } else {
      return {
        title: "MERN Full Stack",
        subtitle: "Master the complete MERN stack for modern web development.",
        description: "Our MERN Full Stack program teaches you to build end-to-end web applications using MongoDB, Express.js, React.js, and Node.js. Learn to create scalable, responsive, and dynamic web solutions from frontend to backend.",
        technologies: {
          left: [
            "🍃 MongoDB",
            "⚡ Express.js", 
            "⚛️ React.js",
            "🌿 Node.js",
            "🚀 Next.js"
          ],
          right: [
            "📡 Socket.io",
            "🦄 Tailwind CSS",
            "🛡️ JWT Auth",
            "📡 REST APIs",
            "🎨 Material-UI"
          ]
        }
      };
    }
  };

  const content = getProgramContent();

  return (
    <div className="fancy-banner-seven box-layout pt-100 lg-pt-80">
          <div className="title-one mb-20">
            <h2>{content.title}</h2>
            <p className="text-lg pt-5 lg-pt-10">
              {content.subtitle}
            </p>
          </div>  
      <div className="bg-wrapper border-40 position-relative z-1 overflow-hidden pt-130 lg-pt-80 pb-130 lg-pb-80">
        <div className="overlay" style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0, 0, 50, 0.6)",
          zIndex: 1
        }}></div>
        
        <div className="container position-relative z-2">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="text-white mb-4" style={{fontSize:"1.5rem",fontWeight:"bold"}}>
                {content.description}
              </p>
            </div>
            <div className="col-xl-5 col-md-6 ms-auto">
              <ul className="style-none sm-mt-60 text-white">
                <div className="d-flex">
                  <div>
                    {content.technologies.left.map((tech, index) => (
                      <li key={index}>{tech}</li>
                    ))}
                  </div>
                  <div className="ms-5">
                    {content.technologies.right.map((tech, index) => (
                      <li key={index}>{tech}</li>
                    ))}
                  </div>
                </div>
              </ul>
            </div>
          </div>
        </div>
        <img src="/assets/images/icon/icon_09.svg" alt="icon" className="lazy-img shapes shape_01" />
      </div>
    </div>
  );
};

export default FancyBannerSeven;
