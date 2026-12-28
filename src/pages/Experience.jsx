import React from "react";
import { experiencedata } from "../data/data";
import ExperienceCard from "../components/ExperienceCard";
import Heading from "../components/common/Heading";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section className="experience-section py-12" id="experience">
      <Heading title="Work Experience" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center mb-10">
          <p className="experience-intro-text mx-auto">
            A timeline of my professional software engineering journey, roles, internships, and key contributions.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {experiencedata.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="w-full"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
            >
              <ExperienceCard data={exp} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
