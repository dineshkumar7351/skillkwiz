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
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Driving licence used for identity verification",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Candidate completing an online assessment on a laptop",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Rows of headphones representing a secure assessment center",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Books representing a library of skills and assessments",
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
    }, 5000);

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
        className="relative h-[620px] overflow-hidden bg-[#f7faff] md:h-[560px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        {slides.map((slide, index) => (
          <article
            key={slide.title}
            aria-hidden={index !== activeSlide}
            aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
            aria-roledescription="slide"
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === activeSlide
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            <div className="mx-auto grid h-full max-w-7xl grid-cols-1 items-center gap-2 px-6 pb-20 pt-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10 md:px-10 md:pb-16 md:pt-8">
              {index === activeSlide && (
                <div className="z-10 text-center md:text-left">
                  <h1 className="text-4xl font-bold leading-tight text-[#00418d] sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#d92f4c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
                  >
                    Get Started
                  </Link>
                </div>
              )}
              <div className="relative mx-auto h-[310px] w-full max-w-2xl md:h-[430px]">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-contain"
                />
              </div>
            </div>
          </article>
        ))}

        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
          <button
            type="button"
            onClick={showPreviousSlide}
            aria-label="Show previous slide"
            className="rounded-full bg-white p-2 text-[#00418d] shadow transition-colors hover:bg-[#e8f1fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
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
                className={`h-2.5 rounded-full transition-all ${
                  index === activeSlide
                    ? "w-7 bg-[#00418d]"
                    : "w-2.5 bg-[#9cb6d3] hover:bg-[#557ca8]"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={showNextSlide}
            aria-label="Show next slide"
            className="rounded-full bg-white p-2 text-[#00418d] shadow transition-colors hover:bg-[#e8f1fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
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
