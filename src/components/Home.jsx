import React from "react";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Main Content */}
      <main className="flex-grow flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl sm:text-6xl font-bold text-blue-400 mb-4">
          Hello, I'm Sudheesh 👋
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 mb-8">
          MERN Stack Developer passionate about building modern web apps.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex gap-4">
          <a
            href="/projects"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition duration-300"
          >
            View My Projects
          </a>
          <a
            href="/contact"
            className="px-6 py-3 bg-transparent border border-blue-400 hover:bg-blue-400 hover:text-black rounded-xl font-medium transition duration-300"
          >
            Contact Me
          </a>
        </div>

        {/* About Short Section */}
        <section className="mt-16 max-w-3xl text-gray-400">
          <h2 className="text-2xl font-semibold mb-3 text-blue-300">
            About Me
          </h2>
          <p>
            I’m a full-stack developer specializing in the MERN stack. I love
            solving complex problems and creating efficient, scalable, and
            user-friendly applications. When I’m not coding, I enjoy exploring
            new tech and contributing to open-source projects.
          </p>
        </section>
      </main>

      {/* Footer */}
      
    </div>
  );
};

export default Home;
