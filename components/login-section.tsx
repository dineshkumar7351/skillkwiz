import Image from "next/image";
import Link from "next/link";

export default function LoginSection() {
  return (
    <section className="bg-[#000c2a] py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-xl md:flex-row">
          <div className="flex w-full flex-col items-center justify-center bg-gradient-to-br from-white via-[#f4f9ff] to-[#e8f4ff] px-8 py-10 text-center md:w-1/2">
            <h2 className="mb-4 text-2xl font-bold text-[#00418d]">
              Show your skills with confidence
            </h2>
            <Image
              src="/images/homepage/skills_4.png"
              alt="Professional working at a computer in a bright office"
              width={400}
              height={500}
              className="h-[280px] w-full max-w-[340px] object-contain"
            />
          </div>

          <div className="flex w-full items-center bg-[#00418d] p-8 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-xl font-bold text-white">
                Sign in to Skill Kwiz
              </h2>

              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />
                <input
                  type="password"
                  placeholder="Password"
                  aria-label="Password"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <div className="flex items-center justify-between text-sm text-white">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2 h-4 w-4" />
                    Remember me
                  </label>
                  <a href="#" className="hover:underline">
                    Forgot Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#f73e5d] p-3 text-center font-medium text-white transition-colors hover:bg-[#df2f4d]"
                >
                  Sign In
                </button>

                <div className="text-center text-white">
                  <p className="mb-2">— Or Login with —</p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      aria-label="Continue with Google"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-[#db4437]"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      aria-label="Continue with Apple"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M17.05 12.53a4.13 4.13 0 0 0 1.67 3.97 9.28 9.28 0 0 1-1.08 2.9c-.64 1.1-1.3 2.18-2.34 2.2-.99.03-1.3-.69-2.43-.69-1.14 0-1.48.67-2.41.72-.97.04-1.72-1.17-2.36-2.27-1.3-2.2-2.3-6.2-.96-8.91a3.63 3.63 0 0 1 3.07-1.87c.96-.02 1.87.76 2.46.76.59 0 1.7-.94 2.87-.8.49.02 1.87.2 2.76 1.5a3.38 3.38 0 0 0-1.25 2.49Z"
                          fill="black"
                        />
                        <path
                          d="M15.45 6.98a3.62 3.62 0 0 0 .83-2.6 3.75 3.75 0 0 0-2.4 1.23 3.41 3.41 0 0 0-.86 2.52 3.13 3.13 0 0 0 2.43-1.15Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>

              <p className="mt-5 text-center text-sm text-blue-100">
                New to SkillKwiz?{" "}
                <Link
                  href="/services"
                  className="font-semibold text-white underline underline-offset-4 hover:text-[#f6c648]"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
