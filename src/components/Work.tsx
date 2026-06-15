import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaGithub } from "react-icons/fa6";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              title: "Social Media Campaign",
              category: "GrittyTech Academy",
              tools: "Instagram, Content Strategy",
              image: "/images/work_1.jpg",
            },
            {
              title: "Visual Branding",
              category: "Gritty Digitals",
              tools: "Photoshop, Canva",
              image: "/images/work_2.jpg",
            },
            {
              title: "Creative Content",
              category: "Social Media",
              tools: "Reels, Video Editing",
              image: "/images/work_3.jpg",
            },
            {
              title: "Graphic Design",
              category: "Portfolio",
              tools: "Branding, Storytelling",
              image: "/images/work_4.png",
            },
            {
              title: "Video Editing",
              category: "Marketing",
              tools: "FinalCut, CapCut",
              image: "/images/work_5.jpg",
            },
            {
              title: "BMW M5 Design",
              category: "Automotive Art",
              tools: "Photoshop, Lightroom",
              image: "/images/work_6.png",
            },
            {
              title: "Porsche Luxury",
              category: "Branding",
              tools: "Digital Illustration",
              image: "/images/work_7.jpg",
            },
            {
              title: "Blue BMW Sport",
              category: "Promotional Content",
              tools: "Visual Effects",
              image: "/images/work_8.png",
            },
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                  <span>
                    <a href="https://github.com/abdulruwyedshaik-hub" target="_blank">
                      <FaGithub />
                    </a>
                  </span>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
