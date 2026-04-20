import React from "react";

function Index() {
  return (
    <div id="newsletter" className="pt-8 m-auto">
      <iframe
        src="https://chikku.substack.com/embed"
        width="480"
        height="320"
        title="CollegeClick newsletter signup"
        className="grid m-auto w-80"
        style={{ border: "1px solid #EEE", background: "white" }}
        frameBorder="0"
        scrolling="no"
      ></iframe>
    </div>
  );
}

export default Index;
