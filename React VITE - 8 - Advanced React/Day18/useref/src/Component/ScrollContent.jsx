
import { useRef } from "react";

const ScrollContent = () => {

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  
  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({
      behavior: "smooth"
    });
  };

  
  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="min-h-screen">

      

      <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white p-4 flex justify-center gap-4 z-10">

        <button
          onClick={() => scrollToSection(homeRef)}
          className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Home
        </button>

        <button
          onClick={() => scrollToSection(aboutRef)}
          className="bg-green-600 px-5 py-2 rounded-lg hover:bg-green-700"
        >
          About
        </button>

        <button
          onClick={() => scrollToSection(contactRef)}
          className="bg-purple-600 px-5 py-2 rounded-lg hover:bg-purple-700"
        >
          Contact
        </button>

      </nav>

      

      <section
        ref={homeRef}
        className="h-screen bg-blue-100 flex flex-col justify-center items-center pt-16"
      >
        <h1 className="text-4xl font-bold text-blue-800">
          Home Section
        </h1>
        <p className="mt-4 text-gray-700">
          Welcome to our website
        </p>
      </section>

      

      <section
        ref={aboutRef}
        className="h-screen bg-green-100 flex flex-col justify-center items-center"
      >
        <h1 className="text-4xl font-bold text-green-800">
          About Section
        </h1>
        <p className="mt-4 text-gray-700">
          Learn more about us
        </p>
      </section>

      

      <section
        ref={contactRef}
        className="h-screen bg-purple-100 flex flex-col justify-center items-center"
      >
        <h1 className="text-4xl font-bold text-purple-800">
          Contact Section
        </h1>
        <p className="mt-4 text-gray-700">
          Contact us here
        </p>
      </section>

      

      <button
        onClick={backToTop}
        className="fixed bottom-6 right-6 bg-gray-900 text-white px-5 py-3 rounded-full shadow-lg hover:bg-black"
      >
        ↑ Back to Top
      </button>

    </div>
  );
};

export default ScrollContent;