export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
          Hi, I'm <span className="text-blue-600">Barsha Rai</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-8">
          SEO Specialist | Content Writer | Social Media Manager
        </p>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
          I build perfect SEO and social media strategies that help businesses grow.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="#contact"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Get In Touch
          </a>
          <a
            href="#about"
            className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
