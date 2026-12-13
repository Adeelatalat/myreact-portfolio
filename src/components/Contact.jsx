
const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#191f36] px-6 sm:px-10 lg:px-20 py-24"
    >
      <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-12">
        Contact <span className="text-[#59B2F4]">Me</span>
      </h2>

      <form
        action=""
        className="max-w-3xl mx-auto flex flex-col gap-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-[#262B40] text-white placeholder-gray-300 px-5 py-4 rounded-xl outline-none border-2 border-transparent focus:border-[#59B2F4]"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-[#262B40] text-white placeholder-gray-300 px-5 py-4 rounded-xl outline-none border-2 border-transparent focus:border-[#59B2F4]"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full bg-[#262B40] text-white placeholder-gray-300 px-5 py-4 rounded-xl outline-none border-2 border-transparent focus:border-[#59B2F4]"
          />

          <input
            type="text"
            placeholder="Email Subject"
            className="w-full bg-[#262B40] text-white placeholder-gray-300 px-5 py-4 rounded-xl outline-none border-2 border-transparent focus:border-[#59B2F4]"
          />
        </div>

        <textarea
          rows="8"
          placeholder="Your Message"
          className="w-full bg-[#262B40] text-white placeholder-gray-300 px-5 py-4 rounded-xl outline-none border-2 border-transparent focus:border-[#59B2F4] resize-none"
        ></textarea>

        <div className="text-center">
          <button
            type="submit"
            className="bg-[#59B2F4] text-[#191f36] font-semibold px-10 py-3 rounded-full hover:bg-white transition duration-300 shadow-lg"
          >
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
