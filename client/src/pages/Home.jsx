import React, { useEffect, Suspense, lazy } from "react";

// Lazy load components for better performance
const Header = lazy(() => import("../components/Header"));
const Steps = lazy(() => import("../components/Steps"));
const Description = lazy(() => import("../components/Description"));
const Testimonials = lazy(() => import("../components/Testimonials"));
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
          <div className="py-20 text-lg text-center text-gray-600">
            Loading content...
          </div>
        }
      >
        {/* Page Sections */}
        <Header />

        <section className="w-full max-w-6xl px-6 space-y-20">
          <Steps />
          <Description />
          <Testimonials />
          <GenerateBtn />
        </section>
      </Suspense>
    </main>
  );
};

export default Home;



// import React from 'react'
// import Header from '../components/Header'
// import Steps from '../components/Steps'
// import Description from '../components/Description'
// import Testimonials from '../components/Testimonials'
// import GenerateBtn from '../components/GenerateBtn'

// const Home = () => {
//   return (
//     <div>
//       <Header/>
//       <Steps/>
//       <Description />
//       <Testimonials />
//       <GenerateBtn />
//     </div>
//   )
// }

// export default Home