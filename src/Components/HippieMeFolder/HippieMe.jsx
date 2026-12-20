// eslint-disable-next-line no-unused-vars
import React from "react";
import "./HippieMe.css";

const HippieMe = () => {
  return (
   <div className="hippie-me-container pointer-events-none relative mx-auto -mb-20 mt-4 flex justify-center">
  <a
    href="https://mybabb.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hybridTooltip2 pointer-events-auto"
    aria-label="To the Main Vein Home page"
  >
    <div className="tooltipTextLayer">Support Local Artist</div>

    <div className="tooltipTextLayer2">
      Robot Art is &apos;&apos;Optional&apos;&apos;
    </div>

    <div className="tooltipTextLayer3">
      You Can Take it or Leave it
    </div>

    <div className="tooltipTextLayer4">Try Hybrid Web-Craft</div>
  </a>
</div>
  );
};

export default HippieMe;
