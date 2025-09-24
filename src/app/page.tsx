// app/yahoo/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "yahoo",
  title: "Yahoo — Hassan",
  heroTitle: "Top Headlines from Hassan News",
  news: [
    {
      title: "Hassan launches new web project in Next.js",
      img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Hassan wins award for essay writing at division level",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "UI/UX tips from Hassan for modern developers",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Hassan’s students secure top ranks in exams",
      img: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=600&q=80"
    }
  ],
  trending: ["Next.js 15", "Tailwind CSS", "Hassan Dev", "AI Tools", "Freelancing"]
};

const Header: React.FC = () => (
  <header className="bg-purple-700 text-white px-6 py-4 flex items-center justify-between">
    <h1 className="text-2xl font-bold">Yahoo Hassan</h1>
    <input
      type="text"
      placeholder="Search Hassan news..."
      className="px-3 py-2 rounded-md w-1/2 text-black"
    />
    <button className="bg-white text-purple-700 px-4 py-2 rounded-md font-semibold">
      Sign In
    </button>
  </header>
);

const Hero: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
    <div>
      <h2 className="text-4xl font-bold mb-4">{config.heroTitle}</h2>
      <p className="text-gray-600">
        Stay updated with the latest from Hassan’s world of technology, teaching,
        and innovation.
      </p>
    </div>
    <img
      src={config.news[0].img}
      alt={config.news[0].title}
      className="rounded-lg shadow-md w-full h-64 object-cover"
    />
  </section>
);

const NewsCard: React.FC<{ title: string; img: string }> = ({ title, img }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <img src={img} alt={title} className="w-full h-40 object-cover" />
    <div className="p-4">
      <h3 className="font-bold">{title}</h3>
    </div>
  </div>
);

const NewsGrid: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
    {config.news.map((n, i) => (
      <NewsCard key={i} {...n} />
    ))}
  </main>
);

const Sidebar: React.FC<{ trending: string[] }> = ({ trending }) => (
  <aside className="max-w-7xl mx-auto px-6 py-10">
    <div className="bg-gray-100 rounded-lg p-6 shadow-md">
      <h3 className="font-bold text-lg mb-4">Trending on Hassan Yahoo</h3>
      <ul className="space-y-2">
        {trending.map((t, i) => (
          <li key={i} className="text-blue-600">
            #{t}
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

const Footer: React.FC = () => (
  <footer className="bg-purple-800 text-gray-200 mt-10">
    <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
      <div>
        <h4 className="font-bold mb-3">Hassan Yahoo Info</h4>
        <ul className="space-y-2">
          <li>About Hassan</li>
          <li>Contact</li>
          <li>Careers</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-3">News Categories</h4>
        <ul className="space-y-2">
          <li>Technology</li>
          <li>Education</li>
          <li>World</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-3">Services</h4>
        <ul className="space-y-2">
          <li>Mail Hassan</li>
          <li>Finance</li>
          <li>Sports</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-3">Help</h4>
        <ul className="space-y-2">
          <li>Support</li>
          <li>Privacy</li>
          <li>Terms</li>
        </ul>
      </div>
    </div>
    <div className="text-center text-sm py-4 border-t border-purple-600">
      © {new Date().getFullYear()} Yahoo Hassan
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <Hero config={config} />
      <NewsGrid config={config} />
      <Sidebar trending={config.trending} />
      <Footer />
    </div>
  );
}
