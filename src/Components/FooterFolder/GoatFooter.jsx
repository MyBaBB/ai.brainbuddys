// eslint-disable-next-line no-unused-vars
import React from "react";
import { GiGoat } from "react-icons/gi";
import { FaRegCopyright } from "react-icons/fa";
import BatSignal from "../ContactMeFolder/ContactMe.jsx";
import HippieFootprints from "../HippieFootprintsFolder/HippieFootprints.jsx";
import TaosImage from "../../Images/ai.brainbuddys23.webp";
import SacrificeArtCC from "../CreativeCommonsFolder/SacrificeArtCC.jsx";
import { PiMountainsDuotone } from "react-icons/pi";
import IndianGirl from "../../Images/indianComsGirl.webp";
import "./GoatFooter.css";

const GoatFooter = () => {
  return (
    <div className="goat-footer-outer-wrapper relative h-full w-full">
      {/* NATURE IMAGE BANNER PLACED DIRECTLY ON TOP OF THE FOOTER */}
      <div
        className="footer-nature-top-banner relative"
        style={{ backgroundImage: `url(${TaosImage})` }}
        aria-label="Reverse Button"
      >
        <SacrificeArtCC />
      </div>

      {/* FOOTER MAIN CONTAINER */}
      <footer className="goat-footer-wrapper relative mt-[5.25rem] w-full">
        {/* FOOTER CONTENT LAYER */}
        <div className="relative z-10 h-full w-full">
          <span className="copyRightInstaller bg-transparent">
            <a href="https://mybabb.com/youtubepagecatwoman"
            aria-label="Link to a cool catwoman video">
              <div
                className="copyRightAnchorTag2 dataToolTipHybrid tipStylesHybrid"
                data-tool-tip="Cool Cat Woman Video 👀"
              >
                <div className="copyRightContainer2 flex flex-col items-center justify-center px-8 py-4">
                  <span className="copyRightCool2 absolute left-4 top-[50%] -translate-y-1/2 transform">
                    <FaRegCopyright />
                  </span>

                  <span className="noLeftBorder2 inline-block font-Itim-Regular">
                    <span className="webDevFancyWords2 whitespace-nowrap">
                      Hybrid&nbsp;Web-Craft
                    </span>
                  </span>
                </div>
              </div>
            </a>
          </span>

          {/* CONTACT ASIDE */}
          <aside className="contact-aside relative">
            <span className="absolute bottom-[-4.5rem] right-4 z-50">
              <BatSignal />
            </span>
          </aside>

          <a
            href="https://brainbuddys.com/blair"
            className="dataToolTipIndianGirl tipStylesIndianGirl"
            data-tool-tip="Ask Blair About Art"
            aria-label="Link to Blair the Artist Girl"
          >
            <span className="indianGirlBottom ">
              <img src={IndianGirl} alt="Nerdy Indian Coms Girl"
              aria-label="Indian Girl Ready for Coms"
              className="w-[95px] h-[95px]"  />
            </span>
          </a>

          {/* BACK TO TOP BUTTON */}
          <div className="goat relative m-auto h-fit w-fit">
            <button
              className="backToTopBtn"
              aria-label="To the top of the page button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <GiGoat size={50} />

              {/* Single unified tooltip wrapper */}
              <span className="tooltipGoat hidden sm:flex">
                <PiMountainsDuotone />
                <span className="tooltipGoatText">Rise Above</span>
              </span>
            </button>
          </div>

          {/* FOOTPRINTS ANCHORED AT THE BOTTOM OF THE FOOTER */}
          <div className="footprintsVanishingPoint pointer-events-none absolute -bottom-4 left-0 z-[99999] w-full">
            <HippieFootprints />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GoatFooter;
