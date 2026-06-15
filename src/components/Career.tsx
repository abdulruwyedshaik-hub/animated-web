import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Social Media Manager</h4>
                <h5>GrittyTech Academy</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Managed social media accounts and executed content strategies
              across Instagram, Facebook, and LinkedIn. Increased engagement by
              40% through creative posts, reels, and campaigns.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Social Media Manager</h4>
                <h5>Gritty Digitals</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Designed 30+ social media creatives ensuring brand consistency.
              Created and edited high-quality video content for marketing and
              education.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Data Science & AI</h4>
                <h5>ICFAI Foundation for Higher Education</h5>
              </div>
              <h3>2021 - 2025</h3>
            </div>
            <p>
              Currently pursuing a Bachelor of Technology with a focus on Data
              Science and Artificial Intelligence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
