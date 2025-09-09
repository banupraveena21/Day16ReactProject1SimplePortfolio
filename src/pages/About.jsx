const About = () => {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">About Me</h1>
      
      <p className="text-lg text-gray-800 mb-4">
        Hello! I'm <span className="font-semibold">Banu Praveena</span>, a frontend web developer who loves building interactive, responsive, and user-friendly websites.
        I specialize in <span className="font-semibold">React.js</span> and <span className="font-semibold">Tailwind CSS</span>, and I'm passionate about creating intuitive digital experiences.
      </p>

      <p className="text-gray-700 mb-4">
        I started my journey in web development because I enjoy solving real-world problems with code and design. Over time, I’ve built projects ranging from simple websites to more complex web apps. I focus on clean code, performance, and a mobile-first approach.
      </p>

      <p className="text-gray-700 mb-4">
        Beyond coding, I enjoy learning new technologies, collaborating with other developers, and continuously improving my skills. My goal is to contribute to impactful projects that make a difference.
      </p>

      <p className="text-gray-700">
        When I'm not coding, you'll probably find me exploring new tech blogs, watching tutorials, or working on a side project. Feel free to connect with me via the <a href="/contact" className="text-blue-500 underline">Contact</a> page.
      </p>
    </div>
  );
};

export default About;
