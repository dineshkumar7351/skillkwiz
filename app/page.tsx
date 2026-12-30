"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";

const slides = [
  {
    title: "Skill Assessment",
    subtitle: "Verify candidate identities and assess real-world skills reliably.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Driving licence used for identity verification",
  },
  {
    title: "Quiz Excellence",
    subtitle: "Identify top talent quickly with structured, role-ready evaluations.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Hand selecting a standout candidate from a lineup",
  },
  {
    title: "Learning Journey",
    subtitle: "Run monitored assessments in secure, distraction-free centers.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Candidates wearing headsets at laptops in a secure assessment center",
  },
  {
    title: "Hiring Simplified",
    subtitle: "Access tested, verified reports from our comprehensive skill library.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Stack of books with graduation cap and tested seal",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <section
        aria-label="SkillKwiz highlights"
        aria-roledescription="carousel"
        className="relative h-[620px] overflow-hidden border-b border-[#e5eef9] bg-white md:h-[540px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        {slides.map((slide, index) => {
          const isActive = index === activeSlide;
          const slideOffset = isActive
            ? "translate-x-0 opacity-100 z-10"
            : index < activeSlide
            ? "-translate-x-8 opacity-0 pointer-events-none z-0"
            : "translate-x-8 opacity-0 pointer-events-none z-0";

          return (
            <article
              key={slide.title}
              aria-hidden={!isActive}
              aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
              aria-roledescription="slide"
              className={`absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none ${slideOffset}`}
            >
              <div className="mx-auto grid h-full max-w-7xl grid-cols-1 items-center gap-6 px-6 pb-24 pt-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-10 md:pb-20 md:pt-8">
                <div className="z-10 flex flex-col items-center text-center md:items-start md:text-left">
                  {isActive ? (
                    <h1 className="text-4xl font-bold leading-tight text-[#00418d] sm:text-5xl lg:text-6xl">
                      {slide.title}
                    </h1>
                  ) : (
                    <p
                      className="text-4xl font-bold leading-tight text-[#00418d] sm:text-5xl lg:text-6xl"
                      aria-hidden="true"
                    >
                      {slide.title}
                    </p>
                  )}
                  <p className="mt-4 max-w-md text-base text-gray-600 md:text-lg">
                    {slide.subtitle}
                  </p>
                  <Link
                    href="/services"
                    tabIndex={isActive ? 0 : -1}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-7 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#d92f4c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
                  >
                    Get Started
                  </Link>
                </div>
                <div
                  className={`relative mx-auto flex h-[280px] w-full max-w-2xl items-center justify-center transition-transform duration-700 ease-out motion-reduce:transition-none sm:h-[310px] md:h-[390px] md:justify-self-center ${
                    isActive ? "scale-100" : "scale-95"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    loading={index === 0 ? undefined : "eager"}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>
            </article>
          );
        })}

        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
          <button
            type="button"
            onClick={showPreviousSlide}
            aria-label="Show previous slide"
            className="rounded-full bg-white p-2 text-[#00418d] shadow-md ring-1 ring-[#d8e5f5] transition-colors hover:bg-[#e8f1fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2" aria-label="Choose a slide">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-current={index === activeSlide ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeSlide
                    ? "w-8 bg-[#00418d]"
                    : "w-2.5 bg-[#9cb6d3] hover:bg-[#557ca8]"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={showNextSlide}
            aria-label="Show next slide"
            className="rounded-full bg-white p-2 text-[#00418d] shadow-md ring-1 ring-[#d8e5f5] transition-colors hover:bg-[#e8f1fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </section>

      <div className="relative bg-white">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
