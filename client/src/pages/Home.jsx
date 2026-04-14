import React, { useEffect, Suspense, lazy } from "react";

// Lazy load components for better performance
const Header = lazy(() => import("../components/Header"));
const Steps = lazy(() => import("../components/Steps"));
const Description = lazy(() => import("../components/Description"));
const Testimonials = lazy(() => import("../components/Testimonials"));
const FAQ = lazy(() => import("../components/FAQ"));
const GenerateBtn = lazy(() => import("../components/GenerateBtn"));

const Home = () => {
  // ✅ Scroll to top smoothly when visiting the Home page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <main className="flex flex-col items-center w-full overflow-hidden">
      {/* Suspense fallback for lazy components */}
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center gap-4 py-20">
            <div className="w-10 h-10 border-2 rounded-full border-accent-violet/30 border-t-accent-violet animate-spin" />
            <p className="text-sm text-dark-400 animate-pulse">Loading content...</p>
          </div>
        }
      >
        {/* Page Sections */}
        <Header />

        <section className="w-full max-w-6xl px-6 space-y-4">
          <Steps />
          <Description />
          <Testimonials />
          <FAQ />
          <GenerateBtn />
        </section>
      </Suspense>
    </main>
  );
};

export default Home;