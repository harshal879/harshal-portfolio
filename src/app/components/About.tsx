import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code, Palette, Zap, Award } from "lucide-react";
import profile from "@/assets/images/profile.png";
export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const skills = [
    { name: "Frontend Development", level: 95 },
    { name: "UI/UX Design", level: 90 },
    { name: "Backend Development", level: 85 },
    { name: "Mobile Development", level: 80 },
    { name: "3D Graphics", level: 75 },
  ];

  const achievements = [
    { icon: Code, title: "100+ Products", description: "E-commerce design experience" },
    { icon: Palette, title: "2 Apps", description: "Built and launched" },
    { icon: Zap, title: "1+ Year", description: "Professional experience" },
    { icon: Award, title: "Product Development", description: "Design to deployment" },
  ];

  return (
    <section id="about" ref={ref} className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Learning to build apps and digital products through design, coding, and AI tools
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/*
              REPLACE WITH YOUR ABOUT IMAGE:
              1. Add your image to: src/assets/images/profile/about-photo.jpg
              2. Import it at the top of this file
              3. Replace src below
            */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl blur-3xl opacity-20" />
              <img
                src={profile}
                alt="About"
                className="relative rounded-3xl w-full object-cover border border-white/10"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              {/* REPLACE WITH YOUR BIO TITLE */}
              Solving Problems Through Technology
            </h3>
            <p className="text-white/60 leading-relaxed">
              {/* REPLACE WITH YOUR BIOGRAPHY */}
              I’m someone who enjoys solving problems, learning new technologies, and turning ideas into practical digital products. My journey started with graphic design, where I developed an eye for visuals, user experience, and attention to detail. Over time, my curiosity about how digital products work pushed me beyond design and into the world of development.
            </p>
            <p className="text-white/60 leading-relaxed">
              I enjoy exploring new tools, experimenting with different technologies, and understanding how products are built from idea to launch. Along the way, I’ve worked on personal projects, explored app development, backend integrations, AI-assisted workflows, debugging, and deployment processes. These experiences have helped me develop a hands-on approach to learning and problem solving.



What motivates me most is the challenge of taking an idea, breaking it down into smaller problems, and finding practical ways to bring it to life. I believe that great products come from continuous learning, experimentation, and a willingness to improve with every project.
            </p>
            <p className="text-white/60 leading-relaxed">
              Currently, I’m focused on strengthening my software development skills, expanding my technical knowledge, and building projects that combine design, technology, and real-world problem solving. 
            </p>
          </motion.div>
        </div>

        {/* Skills Progress */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-24"
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Core Skills</h3>
          <div className="space-y-6 max-w-3xl mx-auto">
            {skills.map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-violet-400">{skill.level}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <achievement.icon size={24} className="text-white" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-1">{achievement.title}</h4>
              <p className="text-white/60 text-sm">{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
