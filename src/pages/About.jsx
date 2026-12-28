import React from "react";
import { aboutdetails } from "../data/data";
import Heading from "../components/common/Heading";
import splitWords from "../utils/splitWords";
import { motion } from "framer-motion";
import { resume, wordVarients } from "../utils/utilFunctions";
import PillButton from "../components/common/PillButton";
import { Download } from "lucide-react";

const About = () => {
  const description = splitWords(aboutdetails.description);

  return (
    <section className="about py-12" id="about">
      <Heading title="About Me" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img className="MeImg" src={aboutdetails.image} alt={aboutdetails.name} />
            </motion.div>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <motion.p
              initial="hidden"
              whileInView="reveal"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.02 }}
              className="mb-6 text-slate-200"
            >
              I am{" "}
              <span className="font-bold text-cyan-400">
                {aboutdetails.name},{" "}
              </span>
              {description.map((ch, i) => (
                <motion.span key={i} transition={{ duration: 0.5 }} variants={wordVarients}>
                  {ch}
                </motion.span>
              ))}
            </motion.p>
            <div className="mt-6">
              <PillButton
                OnClick={() => resume(aboutdetails.resumeLink)}
                title="Download Resume"
                Icon={Download}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
