export default function Contact() {
  return (
    <section id="contact" className="py-16 px-8 bg-gray-900 text-center">
      <h3 className="text-3xl font-semibold text-blue-400 mb-6">Contact Me</h3>
      <p className="text-gray-300 mb-6">
        I’d love to hear from you! Whether it’s a project, job opportunity, or
        just a chat — feel free to reach out.
      </p>
      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500"
        ></textarea>
        <button className="mt-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
