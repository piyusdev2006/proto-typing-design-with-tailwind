import Image from "next/image";
import Link from "next/link";
import React from "react";

export const Navbar = () => {
  const links = [
    {
      href: "/founders",
      title: "Founders",
    },
    {
      href: "/guide",
      title: "Guide",
    },
    {
      href: "/pricing",
      title: "Pricing",
    },
    {
      href: "/login",
      title: "Log In",
    },
  ];

  return (
    <div className="flex items-center justify-between py-2 px-4 max-w-7xl mx-auto">
      <Link href="/">
        <Image
          draggable={false}
          loading="lazy"
          src="/logo.svg"
          width={100}
          height={100}
          alt="Logo"
        />
      </Link>
      <div className="flex items-center gap-8">
        {links.map((link, index) => (
          <Link
            href={link.href}
            key={index}
            className="text-neutral-800 font-medium hover:text-neutral-600 transition-duration-200">
            {link.title}
          </Link>
        ))}
        <button
          className="bg-blue-600
          px-4 py-2 rounded-lg text-white font-medium shadow-md tracking-wide">
          Get started
        </button>
      </div>
    </div>
  );
};
