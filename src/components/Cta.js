import React from "react";

function Cta() {
  return (
    <section className="mx-auto container px-4 py-16">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-600 px-6 py-10 shadow-xl md:px-10 lg:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-100">
              Discover your next favorite read
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl lg:text-5xl">
              Explore curated books and keep learning every week.
            </h2>
            <p className="mt-4 max-w-xl text-base text-indigo-100 md:text-lg">
              Browse hand-picked recommendations, then join the newsletter to get
              fresh ideas, resources, and reading inspiration delivered to you.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="#book-grid"
              className="rounded-lg bg-white px-6 py-3 text-center text-sm font-bold text-indigo-700 transition duration-150 ease-in-out hover:bg-indigo-50"
            >
              Explore Books
            </a>
            <a
              href="#newsletter"
              className="rounded-lg border border-white/60 px-6 py-3 text-center text-sm font-bold text-white transition duration-150 ease-in-out hover:bg-white/10"
            >
              Join Newsletter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cta;
