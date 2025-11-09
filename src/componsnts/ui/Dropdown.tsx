import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
type NavLinksProps = {
  title: string;       // example: "Menu"
  items: string[];     // example: ["Home", "About", "Contact"]
};
const Dropdown = ({ title, items }:NavLinksProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center space-x-1">
        <span>{title}</span>
        <ChevronDown className="w-4 h-4" />
      </button>
      {open && (
        <ul className="absolute left-0 top-full mt-2 bg-white shadow-lg rounded-md py-2 w-40 z-50">
          {items.map((item) => (
            <li key={item}>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                {item}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
