import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left side stacked images */}
          <div className="relative mx-auto h-[300px] w-full max-w-[360px] md:mx-0 md:h-[400px] md:w-1/3">
            <div className="absolute left-[2%] top-0 z-20 h-[76%] w-[56%] -rotate-12 transition-transform duration-300 hover:-rotate-6">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="h-full w-full rounded-lg object-cover shadow-lg ring-1 ring-black/10 motion-safe:animate-float"
              />
            </div>
            <div className="absolute bottom-0 left-[40%] z-10 h-[76%] w-[56%] -rotate-6 transition-transform duration-300 hover:rotate-0">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="h-full w-full rounded-lg object-cover shadow-lg ring-1 ring-black/10 motion-safe:animate-float-delay-1"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="z-20 my-8 w-full text-center md:my-0 md:w-1/3">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side stacked images */}
          <div className="relative mx-auto h-[300px] w-full max-w-[360px] md:mx-0 md:h-[400px] md:w-1/3">
            <div className="absolute right-[2%] top-0 z-20 h-[76%] w-[56%] rotate-[9deg] transition-transform duration-300 hover:rotate-6">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="h-full w-full rounded-lg object-cover shadow-lg ring-1 ring-black/10 motion-safe:animate-float-delay-1"
              />
            </div>
            <div className="absolute bottom-0 right-[40%] z-10 h-[76%] w-[56%] rotate-6 transition-transform duration-300 hover:rotate-0">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="h-full w-full rounded-lg object-cover shadow-lg ring-1 ring-black/10 motion-safe:animate-float-delay-2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
