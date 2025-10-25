import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
// import logo from "../../../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-base-content pt-10 pb-6 px-6 md:px-16 mt-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        {/* Logo & About Section */}
        <div className="flex-1">
          <Link to="/" className="flex items-center gap-2 mb-3">
            {/* <img className="w-12" alt="logo image" src={logo} /> */}
            <p className="text-2xl font-bold text-[#632EE3]">Hero.io</p>
          </Link>
          <p className="text-sm text-gray-600 leading-relaxed">
            A modern <strong>React</strong> project built with reusable
            components, hooks, and a focus on performance and clean
            architecture. Designed to help developers build beautiful UIs
            faster.
          </p>
        </div>

        {/* Contact Information */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-3">Contact Info</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:contact@hero.io"
                className="text-[#632EE3] hover:underline"
              >
                contact@hero.io
              </a>
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a
                href="tel:+880123456789"
                className="text-[#632EE3] hover:underline"
              >
                +880 1234 567 89
              </a>
            </li>
            <li>
              <strong>Address:</strong> 123 React Street, Dhaka, Bangladesh
            </li>
          </ul>
        </div>

        {/* Privacy Policy */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-3">Privacy Policy</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            We respect your privacy. Your personal data is only used to enhance
            your experience and is never shared with third parties. By using
            this website, you agree to our terms of service and data policy.
          </p>
          <Link
            to="/privacy-policy"
            className="inline-block mt-3 text-[#632EE3] hover:underline text-sm font-medium"
          >
            Read Full Policy →
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-2xl text-gray-700">
            <a href="#" className="hover:text-[#632EE3]" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-[#632EE3]" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-[#632EE3]" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="#" className="hover:text-[#632EE3]" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-gray-300 pt-4 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-center md:justify-between items-center gap-2 md:gap-0">
        <p>© {new Date().getFullYear()} Hero.io — All rights reserved.</p>
        <p>
          Built with{" "}
          <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-semibold">
            React & DaisyUI
          </span>
        </p>
      </div>
    </footer>
  );
}
