import React from "react";
import { FiInstagram, FiFacebook, FiYoutube } from "react-icons/fi";
import { FaPinterestP, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-black via-[#0b0b0b] to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* ABOUT US */}
        <div>
          <h4 className="text-sm font-semibold mb-5 tracking-widest">
            ABOUT US
          </h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>The Team</li>
            <li>Company</li>
            <li>Reviews</li>
            <li>Pricing</li>
            <li>Design Careers</li>
            <li>Press</li>
          </ul>
        </div>

        {/* EXPLORE */}
        <div>
          <h4 className="text-sm font-semibold mb-5 tracking-widest">
            EXPLORE
          </h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>Style Quiz</li>
            <li>Interior Design Blog</li>
            <li>Sample Projects</li>
            <li>Designer Portfolios</li>
            <li>Virtual Interior Design</li>
            <li>FAQ</li>
            <li>Contact Us</li>
            <li>Interior Design Gift Cards</li>
          </ul>
        </div>

        {/* LOCATIONS */}
        <div>
          <h4 className="text-sm font-semibold mb-5 tracking-widest">
            LOCATIONS
          </h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>New York</li>
            <li>Miami</li>
            <li>Los Angeles</li>
            <li>Austin</li>
            <li>Charlotte</li>
            <li>Chicago</li>
            <li>Seattle</li>
            <li className="underline cursor-pointer">See All Locations</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h4 className="text-sm font-semibold mb-5 tracking-widest">
            GET EXCLUSIVE TIPS & OFFERS
          </h4>

          <input
            type="email"
            placeholder="Enter email address"
            className="w-full bg-transparent border border-gray-600 rounded-full px-5 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
          />

          <h4 className="text-sm font-semibold mt-10 mb-4 tracking-widest">
            JOIN OUR COMMUNITY
          </h4>

          <div className="flex gap-6 text-gray-300 text-xl">
            <FiInstagram className="hover:text-white cursor-pointer" />
            <FiFacebook className="hover:text-white cursor-pointer" />
            <FaPinterestP className="hover:text-white cursor-pointer" />
            <FaXTwitter className="hover:text-white cursor-pointer" />
            <FiYoutube className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
