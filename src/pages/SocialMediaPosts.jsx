import { BackgroundAnimations } from "@/Components/Background"
import { ThemeToggle } from "@/Components/ThemeToggle"
import { Navbar } from "@/Components/Navbar"
import p1 from '../assets/slide1.jpg';
import p2 from '../assets/slide2.jpg';
import p3 from '../assets/slide3.jpg';
import p4 from '../assets/slide4.jpg';
import p5 from '../assets/slide5.jpg';
import p6 from '../assets/slide6.jpg';

export default function SocialMediaPosts() {
  // Put your image files in /public/posts and list them here:

  const IMAGES = [
    p1
, p2, p3, p4, p5, p6
  ];

  return (
    <div className="min-h-screen bg-background text-forground overflow-x-hidden">
      {/* Background Effect */}
      <BackgroundAnimations />
      {/* Theme Toggle */}
      <ThemeToggle />
      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
      <main>
        <section style={{ marginTop: "10vh" }} className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-secondary">
            Social Media <span className="text-primary"> Posts</span>
          </h2>

      {/* 4 per row on large screens; add more images and it will make more rows */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {IMAGES.map((src, idx) => (
          <div
            key={idx}
            className="rounded-lg overflow-hidden bg-slate-100 shadow-sm"
            style={{ aspectRatio: "1/1" }}
          >
            <img
              src={src}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
        </section>
      </main>
    </div>
  );
}