import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-16 text-white relative overflow-hidden">
      {/* Main container with blue background in the middle and white sides */}
      <div className="absolute inset-0 flex">
        {/* Middle section with blue backgrounds */}
        <div className="w-[100%] relative">
          {/* Top blue background */}
          <div className="absolute top-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>

          {/* Bottom blue background with globe */}
          <div className="absolute bottom-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Globe animation on bottom background */}
            <div className="absolute inset-0 flex justify-center items-center opacity-60">
              <img
                src="/images/homepage/home_globe.gif"
                alt=""
                className="w-full max-w-2xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-8 md:grid-cols-3">
          {/* Skill Library Card */}
          <div className="motion-safe:animate-float">
            <div className="h-full min-h-[350px] rounded-lg bg-white p-6 text-black shadow-lg transition-transform duration-500 ease-out motion-reduce:transition-none hover:-translate-y-2 hover:scale-[1.02] md:-rotate-3">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff]">
                  <img
                    src="/images/homepage/books.gif"
                    alt=""
                    className="h-full w-full object-contain"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="mb-3 text-center text-xl font-bold text-[#00418d]">
                Skill Library
              </h3>
              <p className="text-center text-sm text-gray-700">
                Access our extensive library of skill assessments covering
                technical, professional, and soft skills for comprehensive
                candidate evaluation.
              </p>
            </div>
          </div>

          {/* Secure Testing Card */}
          <div className="motion-safe:animate-float-delay-1">
            <div className="relative z-10 h-full min-h-[350px] rounded-lg bg-white p-6 text-black shadow-lg transition-transform duration-500 ease-out motion-reduce:transition-none hover:-translate-y-2 hover:scale-[1.02]">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff]">
                  <img
                    src="/images/homepage/guard.gif"
                    alt=""
                    className="h-full w-full object-contain"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="mb-3 text-center text-xl font-bold text-[#00418d]">
                Secure Testing
              </h3>
              <p className="text-center text-sm text-gray-700">
                Our testing is done in secure content-aware environments.
                Candidates are authenticated through multiple identification
                layers including biometric verification such as facial
                recognition, security numbers, which are then periodically
                validated throughout the test.
              </p>
            </div>
          </div>

          {/* Flexible Pricing Card */}
          <div className="motion-safe:animate-float-delay-2">
            <div className="h-full min-h-[350px] rounded-lg bg-white p-6 text-black shadow-lg transition-transform duration-500 ease-out motion-reduce:transition-none hover:-translate-y-2 hover:scale-[1.02] md:rotate-3">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff]">
                  <img
                    src="/images/homepage/dollar.gif"
                    alt=""
                    className="h-full w-full object-contain"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="mb-3 text-center text-xl font-bold text-[#00418d]">
                Flexible Pricing
              </h3>
              <p className="text-center text-sm text-gray-700">
                Our pricing model is designed to scale with your needs. Pay
                only for what you use with our credit-based system. Larger
                organizations can benefit from our Enterprise plan with
                unlimited testing and custom features.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-20 mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
