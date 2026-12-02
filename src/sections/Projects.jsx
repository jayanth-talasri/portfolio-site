import { motion } from "framer-motion";

const projects = [
  {
    title: "Arka-AI",

    description:
      "AI-powered solar energy optimization platform that forecasts household solar generation and recommends the best energy usage schedule to maximize savings and self-consumption.",

    tech: ["React", "FastAPI", "PostgreSQL", "Python", "JavaScript"],

    github:
      "https://github.com/jayanth-talasri/Arka_AI",

    link: "https://arka-ai.vercel.app/",
  },
  
  {
    title: "Solar Irradiance Forecasting using Deep Learning",

    description:
      "Built a deep learning-based forecasting system using LSTM models to predict solar irradiance from meteorological time-series data. Achieved high prediction accuracy through advanced preprocessing, feature engineering, and model optimization techniques.",

    tech: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],

    github:
      "https://github.com/jayanth-talasri/Solar-irradiance-forecasting-using-deep-Learning-model-LSTM-",
  },

  {
    title: "AI Portfolio Website",

    description:
      "Designed and developed a futuristic personal portfolio using React, Tailwind CSS, and Framer Motion with responsive UI architecture and modern visual interactions.",

    tech: ["React", "Tailwind CSS", "Framer Motion"],

    github:
      "https://github.com/jayanth-talasri/portfolio-site",
  },

  {
    title: "Movie Magic Online Ticket Booking Platform",

    description:
      "Developed and deployed a full-stack movie ticket booking platform with secure authentication, real-time seat management, and scalable cloud infrastructure using AWS EC2 and Amazon RDS.",

    tech: ["Django", "SQL", "AWS", "HTML", "CSS", "JavaScript"],

    github:
      "https://github.com/jayanth-talasri/Movie_Mazic",
  },

  
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative py-32 px-6 min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            Projects
          </p>

          <h2 className="text-5xl font-black mb-6">
            Featured Work
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A collection of projects focused on modern frontend
            engineering, immersive interfaces, and scalable user
            experiences.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="
                relative
                group
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                overflow-hidden
              "
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/10 transition duration-500" />

              {/* Top Gradient */}
              <div className="h-48 bg-gradient-to-br from-purple-500/20 via-fuchsia-500/10 to-blue-500/20" />

              {/* Content */}
              <div className="relative p-8">
                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                        px-4
                        py-2
                        rounded-full
                        text-sm
                        bg-white/5
                        border
                        border-white/10
                        text-gray-300
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="
                inline-block
                mt-4
                px-5
                py-2
                rounded-full
                bg-purple-600
                hover:bg-purple-500
                transition
                text-sm
                font-medium
               "
              >
               View Code
              </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;