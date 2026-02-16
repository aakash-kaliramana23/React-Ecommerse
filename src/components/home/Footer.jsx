import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            MyWebsite
          </h2>
          <p className="text-sm leading-6">
            Building modern, responsive and user-friendly websites using
            the latest technologies.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <a href="#" className="hover:text-white transition duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition duration-300">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition duration-300">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition duration-300">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact
          </h3>
          <p className="text-sm">Email: example@email.com</p>
          <p className="text-sm mt-2">Phone: +91 9876543210</p>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © 2026 MyWebsite. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
