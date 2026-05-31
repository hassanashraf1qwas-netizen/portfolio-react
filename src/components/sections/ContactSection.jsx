import emailjs from "@emailjs/browser";
import { useRef } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

import Container from "../layout/Container";
import Reveal from "../animations/Reveal";

const ContactSection = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_6qbbpda",
        "template_fwiw71m",
        form.current,
        "jjS5UwCTQHEuYuWRZ"
      )
      .then(() => {
      toast.success("Message Sent Successfully 🚀");
      form.current.reset();
    })

      .catch((error) => {
      console.log(error);
      toast.error("Something went wrong ❌");
    });
  };

  return (
    <section className="py-32 relative">
      <Container>

        <Reveal>

          {/* TITLE */}
          <div className="text-center mb-20">

            <p className="text-cyan-400 uppercase tracking-[6px] mb-4">
              Contact
            </p>

            <h2 className="text-4xl md:text-5xl font-bold font-[Poppins]">
              Let's Work Together
            </h2>

          </div>

          {/* CONTENT */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: .8 }}
              viewport={{ once: true }}
            >

              <h3 className="text-3xl font-bold mb-6">
                Have a project idea?
              </h3>

              <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                I'm always interested in building modern and high-quality web experiences.
                Let's create something amazing together.
              </p>

              {/* SOCIALS */}
              <div className="flex items-center gap-5">

                <a
                  href="#"
                  className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition duration-300 text-xl"
                >
                  <FaGithub />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition duration-300 text-xl"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="#"
                  className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition duration-300 text-xl"
                >
                  <FaInstagram />
                </a>

              </div>

            </motion.div>

            {/* RIGHT SIDE */}
            <motion.form
              ref={form}
              onSubmit={sendEmail}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: .8 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >

              <div className="mb-6">
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  required
                  className="w-full h-[60px] rounded-2xl bg-[#0f172a] border border-white/10 px-5 outline-none focus:border-cyan-400 transition duration-300"
                />
              </div>

              <div className="mb-6">
                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  required
                  className="w-full h-[60px] rounded-2xl bg-[#0f172a] border border-white/10 px-5 outline-none focus:border-cyan-400 transition duration-300"
                />
              </div>

              <div className="mb-6">
                <textarea
                  rows="6"
                  name="message"
                  placeholder="Your Message"
                  required
                  className="w-full rounded-2xl bg-[#0f172a] border border-white/10 p-5 outline-none focus:border-cyan-400 transition duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full h-[60px] rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition duration-300 font-semibold text-lg shadow-lg shadow-cyan-500/30"
              >
                Send Message
              </button>

            </motion.form>

          </div>

        </Reveal>

      </Container>
    </section>
  );
};

export default ContactSection;