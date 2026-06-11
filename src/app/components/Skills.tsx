import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code2, Palette, Gamepad2, Briefcase, Brain, Sparkles } from "lucide-react";

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skillCategories = [
    {
      icon: Code2,
      title: "Development",
      color: "from-blue-500 to-cyan-500",
      skills: [
        "React & Next.js",
        "TypeScript",
        "Node.js",
        "Python",
        "GraphQL",
        "MongoDB",
      ],
    },
    {
      icon: Palette,
      title: "Design",
      color: "from-pink-500 to-rose-500",
      skills: [
        "UI/UX Design",
        "Figma",
        "Adobe Creative Suite",
        "3D Design",
        "Motion Graphics",
        "Branding",
      ],
    },
    {
      icon: Brain,
      title: "AI & ML",
      color: "from-violet-500 to-purple-500",
      skills: [
        "Machine Learning",
        "TensorFlow",
        "Natural Language Processing",
        "Computer Vision",
        "Data Analysis",
        "AI Integration",
      ],
    },
    {
      icon: Gamepad2,
      title: "Gaming",
      color: "from-green-500 to-emerald-500",
      skills: [
        "Game Design",
        "Unity",
        "Unreal Engine",
        "3D Modeling",
        "Game Mechanics",
        "Level Design",
      ],
    },
    {
      icon: Briefcase,
      title: "Business",
      color: "from-orange-500 to-amber-500",
      skills: [
        "Product Management",
        "Strategy",
        "Marketing",
        "Analytics",
        "Team Leadership",
        "Client Relations",
      ],
    },
    {
      icon: Sparkles,
      title: "Creative",
      color: "from-fuchsia-500 to-pink-500",
      skills: [
        "Content Creation",
        "Video Editing",
        "Photography",
        "Copywriting",
        "Storytelling",
        "Social Media",
      ],
    },
  ];

  return (
    <section id="skills" ref={ref} className="py-32 px-6 bg-gradient-to-b from-violet-950/20 to-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A diverse skill set spanning multiple disciplines
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 group"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon size={32} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>

                {/* Skills */}
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 text-white/60 group-hover:text-white/80 transition-colors"
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
