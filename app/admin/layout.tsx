'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileText, ArrowLeft, ChevronDown, ChevronRight, LogOut, Loader as Loader2 } from 'lucide-react';

const COOKIE_NAME = 'admin_token';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';
  const [authChecked, setAuthChecked] = useState(isLoginPage);
  const [authed, setAuthed] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isLoginPage) return;
    let active = true;
    const checkAuth = async () => {
      try {
        const response = await fetch('/admin/api/check-auth', { cache: 'no-store' });
        if (!response.ok) {
          router.replace('/admin/login');
          return;
        }
        if (active) {
          setAuthed(true);
          setAuthChecked(true);
        }
      } catch {
        router.replace('/admin/login');
      }
    };
    checkAuth();
    const interval = window.setInterval(checkAuth, 60_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [isLoginPage, router]);

  if (isLoginPage) return <>{children}</>;
  if (!authChecked || !authed) {
    return <div className="min-h-screen bg-slate-900 flex items-center justify-center"><Loader2 className="w-8 h-8 text-amber-500 animate-spin" /></div>;
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Blogs', icon: FileText, children: [
      { href: '/admin/blog/all', label: 'All Blogs' },
      { href: '/admin/blog/new', label: 'Add Blog' },
      { href: '/admin/blog/category', label: 'Manage Category' },
      { href: '/admin/blog/tags', label: 'Blog Tags' },
    ] },
  ];

  const handleSignOut = async () => {
    await fetch('/admin/api/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <aside className="fixed top-0 left-0 h-full w-64 bg-slate-900 text-white z-50 flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <Link href="/" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm mb-4"><ArrowLeft className="w-4 h-4" />Back to Site</Link>
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <p className="text-xs text-slate-400 mt-1">Karma Ayurveda</p>
        </div>
        <nav className="p-4 flex-1 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map((item) => {
              if (!item.children) return <li key={item.href}><Link href={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${pathname === item.href ? 'bg-amber-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}><item.icon className="w-5 h-5" />{item.label}</Link></li>;
              const isChildActive = item.children.some((child) => pathname.startsWith(child.href));
              const isOpen = openMenus[item.label] ?? isChildActive;
              return <li key={item.label}>
                <button onClick={() => setOpenMenus((prev) => ({ ...prev, [item.label]: !prev[item.label] }))} className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${isChildActive ? 'bg-amber-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
                  <span className="flex items-center gap-3"><item.icon className="w-5 h-5" />{item.label}</span>{isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {isOpen && <ul className="mt-1 ml-6 space-y-1">{item.children.map((child) => <li key={child.href}><Link href={child.href} className={`block px-4 py-2 rounded-md text-sm transition-colors ${pathname === child.href ? 'bg-amber-500 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>{child.label}</Link></li>)}</ul>}
              </li>;
            })}
          </ul>
        </nav>
        <div className="p-4 border-t border-slate-700"><button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-red-900 hover:text-white transition-colors"><LogOut className="w-5 h-5" />Sign Out</button></div>
      </aside>
      <main className="ml-64 min-h-screen"><div className="p-6">{children}</div></main>
    </div>
  );
}
