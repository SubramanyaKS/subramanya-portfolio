import React, { useState } from "react";
import { projectsdata } from "../data/data.js";
import ProjectCard from "../components/ProjectCard.jsx";
import Heading from "../components/common/Heading.jsx";
import { motion, AnimatePresence } from "framer-motion";
import PillButton from "../components/common/PillButton.jsx";
import { ArrowBigRight, Sparkles, Brain, Smartphone, Globe } from "lucide-react";

const projectFilters = [
  { id: "all", label: "All Projects", icon: Sparkles },
  { id: "ai", label: "AI & GenAI", icon: Brain },
  { id: "mobile", label: "Mobile", icon: Smartphone },
  { id: "web", label: "Web Apps", icon: Globe },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectsdata
      : projectsdata.filter((p) => p.categories?.includes(activeFilter));

  const getCount = (filterId) =>
    filterId === "all"
      ? projectsdata.length
      : projectsdata.filter((p) => p.categories?.includes(filterId)).length;

  return (
    <section className="project py-12" id="project">
      <Heading title="Projects" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center mb-6">
          <p className="skills-intro-text mx-auto">
            Featured builds spanning offline on-device AI, Generative AI interfaces,
            cross-platform Flutter apps, and modern web applications.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-filter-tabs mb-10">
          {projectFilters.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`skills-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
                <span className="project-filter-count">{getCount(tab.id)}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  className="w-full flex"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: (i % 3) * 0.08 }}
                >
                  <ProjectCard data={project} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="text-center mt-12">
          <PillButton
            OnClick={() =>
              window.open(
                "https://github.com/SubramanyaKS?tab=repositories",
                "_blank",
                "noopener,noreferrer"
              )
            }
            title="View More on GitHub"
            Icon={ArrowBigRight}
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;
