'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/admin',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Blogs',
      icon: FileText,
      children: [
        {
          href: '/admin/blog/category',
          label: 'Manage Category',
        },
        {
          href: '/admin/blog/tags',
          label: 'Blog Tags',
        },
        {
          href: '/admin/blog/new',
          label: 'Add Blog',
        },
      ],
    },
  ];

  const [openMenus, setOpenMenus] = useState(() => {
    const initial: Record<string, boolean> = {};

    navItems.forEach((item) => {
      if (
        item.children?.some((child) => pathname.startsWith(child.href))
      ) {
        initial[item.label] = true;
      }
    });

    return initial;
  });

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-full w-64 bg-slate-900 text-white z-50">
        <div className="p-6 border-b border-slate-700">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Site
          </Link>

          <h1 className="text-xl font-bold">Admin Panel</h1>
          <p className="text-xs text-slate-400 mt-1">Karma Ayurveda</p>
        </div>

        <nav className="p-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              // Normal menu item
              if (!item.children) {
                const isActive = pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-amber-600 text-white'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  </li>
                );
              }

              // Dropdown menu
              const isChildActive = item.children.some((child) =>
                pathname.startsWith(child.href)
              );

              const isOpen = openMenus[item.label];

              return (
                <li key={item.label}>
                  <button
                    onClick={() =>
                      setOpenMenus((prev) => ({
                        ...prev,
                        [item.label]: !prev[item.label],
                      }))
                    }
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                      isChildActive
                        ? 'bg-amber-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </div>

                    {isOpen ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>

                  {isOpen && (
                    <ul className="mt-1 ml-6 space-y-1">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={`block px-4 py-2 rounded-md text-sm transition-colors ${
                              pathname === child.href
                                ? 'bg-amber-500 text-white'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 min-h-screen">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}