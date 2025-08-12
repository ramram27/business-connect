// import Link from "next/link";

// export default function Navigation() {
//   return (
//     <header className="bg-white shadow-sm">
//       <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <div className="text-2xl font-bold text-brand">BusinessConnect</div>
//           <nav className="hidden md:flex gap-3 text-sm text-slate-600">
//             <Link href="/dashboard">
//               <a className="px-3 py-2 rounded hover:bg-slate-50">Discover</a>
//             </Link>
//             <Link href="/dashboard">
//               <a className="px-3 py-2 rounded hover:bg-slate-50">Matches</a>
//             </Link>
//             <Link href="/acquisition-process">
//               <a className="px-3 py-2 rounded hover:bg-slate-50">Deals</a>
//             </Link>
//             <Link href="/settings">
//               <a className="px-3 py-2 rounded hover:bg-slate-50">Settings</a>
//             </Link>
//           </nav>
//         </div>

//         <div className="flex items-center gap-4">
//           <div className="relative hidden sm:block">
//             <input
//               placeholder="Search buyers, industries, locations"
//               className="pl-3 pr-10 py-2 border rounded-lg bg-white text-sm"
//             />
//             <div className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
//               ⌕
//             </div>
//           </div>
//           <Link href="/profile">
//             <a className="px-3 py-1 rounded bg-slate-100">Profile</a>
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }

"use client";
import React from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Dashboard", path: "/dashboard" },
    { label: "Profile", path: "/profile" },
    { label: "Settings", path: "/settings" },
  ];

  return (
    <nav className="bg-brand text-white p-4 shadow-md mb-6">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-white/20 flex items-center justify-center font-bold">
            BC
          </div>
          <div className="font-bold text-lg">Business Connect</div>
        </div>

        <div className="flex items-center gap-4">
          {navItems.map(({ label, path }) => (
            <button
              key={path}
              className={`hover:underline ${
                pathname === path ? "underline font-bold" : ""
              }`}
              onClick={() => router.push(path)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
