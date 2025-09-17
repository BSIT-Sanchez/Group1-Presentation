import React from "react";

const PresentationViewer = () => {
  return (
    <div className="w-screen h-screen bg-gray-900">
      <iframe
        src="https://www.canva.com/design/DAGy29A1jIk/TI_uM8aiKq_miotHG5gzHQ/view?utm_content=DAGy29A1jIk&utm_campaign=designshare&utm_medium=link&utm_source=viewer&embed"
        title="Canva Presentation"
        className="w-full h-full border-0"
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
};

export default PresentationViewer;
