import { NavLink } from "react-router-dom";
import React from 'react';

const Header = () => {
//   const navItems = ['Home', 'Features', 'Generator', 'About', 'GitHub', 'Context API'];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 text-lg font-bold text-white shadow-lg shadow-violet-500/30">
            P
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-900">PassForge</p>
            <p className="text-xs text-slate-500">Secure Password Generator</p>
          </div>
        </div>

        <NavLink to="/" className={({ isActive }) => `hidden items-center gap-8 md:flex ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-600'}`}>Home</NavLink>
        {/* <NavLink to="/features" className={({ isActive }) => `hidden items-center gap-8 md:flex ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-600'}`}>Features</NavLink> */}
        <NavLink to="/generator" className={({ isActive }) => `hidden items-center gap-8 md:flex ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-600'}`}>Generator</NavLink>
        <NavLink to="/about" className={({ isActive }) => `hidden items-center gap-8 md:flex ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-600'}`}>About</NavLink>
        <NavLink to="/github" className={({ isActive }) => `hidden items-center gap-8 md:flex ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-600'}`}>GitHub</NavLink>
        <NavLink to="/context-api" className={({ isActive }) => `hidden items-center gap-8 md:flex ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-600'}`}>Context API</NavLink>

        {/* <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const href = item === 'Home' ? '/' : `/${item.toLowerCase()}`;

            return (
              <a
                key={item}
                href={href}
                className="text-sm font-medium text-slate-600 transition hover:text-violet-600"
              >
                {item}
              </a>
            );
          })}
        </nav> */}

        <div className="flex items-center gap-3">
          <NavLink to="/login" className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-violet-300 hover:text-violet-600 sm:inline-flex">
            Login
          </NavLink>
          <button className="inline-flex items-center rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-700">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
