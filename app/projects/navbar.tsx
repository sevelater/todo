"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
    {name: "To-do", href:"/projects/todo"},
    {name: "Weather", href:"/projects/weather"},
]

export default function Navbar () {
    const pathname = usePathname();
  return (
        <div className="">
        {links.map((link) => (
            <Link key={link.name} href={link.href} className={clsx(
              "btn-press flex rounded-md bg-black/30 mb-3 hover:border-green-500 hover:text-white duration-200 ease-in-out",
              {
                "bg-green-500 text-white": pathname === link.href,
              },
            )}>
                <p className="p-5 border-black">{link.name}</p>
            </Link>
        ))}
    </div>
  )
}
