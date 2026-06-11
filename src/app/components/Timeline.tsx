import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, Briefcase, Award, Rocket } from "lucide-react";

export function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const timelineItems = [
    {
      year: "2024",
      icon: Rocket,
      title: "Founded Tech Startup",
      description: "Launched my own tech startup focusing on AI-powered solutions for creative professionals.",
      type: "achievement",
    },
    {
      year: "2023",
      icon: Award,
      title: "Industry Recognition",
      description: "Received multiple awards for outstanding contributions to web design and development.",
      type: "achievement",
    },
    {
      year: "2022",
      icon: Briefcase,
      title: "Senior Developer Position",
      description: "Promoted to Senior Full-Stack Developer at a leading tech company, leading a team of 10+ developers.",
      type: "work",
    },
    {
      year: "2021",
      icon: Award,
      title: "First Major Project Launch",
      description: "Successfully launched a platform serving 100K+ users, recognized as Product of the Month.",
      type: "achievement",
    },
    {
      year: "2020",
      icon: Briefcase,
      title: "Started Professional Career",
      description: "Joined an innovative startup as a Junior Developer, working on cutting-edge web applications.",
      type: "work",
    },
    {
      year: "2019",
      icon: GraduationCap,
      title: "Graduated University",
      description: "Completed Bachelor's degree in Computer Science with honors, specializing in AI and Machine Learning.",
      type: "education",
    },
    {
      year: "2018",
      icon: Rocket,
      title: "First Freelance Project",
      description: "Completed my first major freelance project, marking the beginning of my professional journey.",
      type: "milestone",
    },
  ];

  const getColor = (type: string) => {
    switch (type) {
      case "education":
        return "from-blue-500 to-cyan-500";
      case "work":
        return "from-violet-500 to-purple-500";
      case "achievement":
        return "from-amber-500 to-orange-500";
      case "milestone":
        return "from-pink-500 to-rose-500";
      default:
        return "from-violet-500 to-fuchsia-500";
    }
  };

  return (
    <section id="timeline" ref={ref} className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              My Journey
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Milestones, achievements, and experiences that shaped my career
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-fuchsia-500 to-violet-500" />

          {/* Timeline Items */}
          <div className="space-y-16">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Icon */}
                <div className="absolute left-8 md:left-1/2 -ml-6 md:-ml-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${getColor(item.type)} rounded-full flex items-center justify-center border-4 border-black shadow-lg`}>
                    <item.icon size={24} className="text-white" />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`w-full md:w-5/12 ml-24 md:ml-0 ${
                    index % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 group"
                  >
                    <div className={`inline-block px-4 py-2 bg-gradient-to-r ${getColor(item.type)} rounded-full text-white font-bold text-sm mb-4`}>
                      {item.year}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-white/60">{item.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
