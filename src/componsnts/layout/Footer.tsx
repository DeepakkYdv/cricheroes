import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  const links = [
    { title: "About", href: "/aboutus" },
    { title: "Jobs", href: "/careers" },
    { title: "Privacy Policy", href: "/privacypolicy" },
    { title: "Terms Of Service", href: "/terms-of-services" },
    { title: "Paid Service Terms", href: "/paid-services" },
    { title: "ICC Policy", href: "/anti-sexual-harassment-policy" },
  ];

  return (
    <footer className="bg-[#1c1c1c] text-gray-300 py-6">
      <div className="container mx-auto px-4 text-center">
        {/* Links Row */}
        <div className="flex flex-wrap justify-center space-x-6 mb-4">
          {links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="text-sm font-semibold hover:text-white transition-colors"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-600 w-4/5 mx-auto my-4" />

        {/* Copyright */}
        <p className="text-xs text-gray-400">
          © CricHeroes Pvt Ltd. All rights reserved. CIN U72901GJ2016PTC092938
        </p>
      </div>
    </footer>
  );
};

export default Footer;
