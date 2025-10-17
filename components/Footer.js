import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400 flex justify-center items-center py-5 mt-10">
      <p className="text-sm">
        © {new Date().getFullYear()} <span className="text-blue-400">Patriva</span>. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
