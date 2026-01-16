export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          About Me
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-gray-700 mb-6">
            I'm a passionate full-stack developer with expertise in modern web technologies.
            I love creating elegant solutions to complex problems and building applications
            that make a difference.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            With experience in React, Next.js, Node.js, and MongoDB, I specialize in
            building scalable and performant web applications. I'm always learning and
            staying up-to-date with the latest technologies.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Skills</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• React & Next.js</li>
                <li>• Node.js & Express</li>
                <li>• MongoDB & PostgreSQL</li>
                <li>• TypeScript</li>
                <li>• Tailwind CSS</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Experience</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Full Stack Development</li>
                <li>• UI/UX Design</li>
                <li>• API Development</li>
                <li>• Database Design</li>
                <li>• Cloud Deployment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
