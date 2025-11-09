import React from "react";
import Dropdown from "./Dropdown";
import Link from "next/link";
// import Dropdown from "./Dropdown";
interface NavLinksProps {
  mobile?: boolean;
}
const NavLinks = ({ mobile }: NavLinksProps) => {
  const className = mobile
    ? "flex flex-col px-4 py-2 space-y-3"
    : "flex items-center space-x-6";

  return (
    <div className={className}>
      <Link href="/">Home</Link>
      <Dropdown title="Live Scores" items={["Matches", "Tournaments", "Associations"]} />
      <Dropdown title="Network" items={["Community", "Looking"]} />
      <Dropdown title="Add Ons" items={["CricHeroes PRO", "Go Live", "Your App"]} />
      <Dropdown title="More" items={["News", "Cricket Tips", "Blogs", "FAQs"]} />
      <Link href="/careers">Jobs</Link>
      <Link href="/contact-us">Contact</Link>
    </div>
  );
};

export default NavLinks;
