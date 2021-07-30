import React from "react";

export const Conditions: React.FC = () => {
  // TODO: ipcRenderer function to launch BrowserView with policy links
  return (
    <>
      To continue, click the box to agree to our
      <button className="documentation-link">
        Terms and Conditions
      </button> and{" "}
      <button className="documentation-link">Privacy Policy</button>
    </>
  );
};
