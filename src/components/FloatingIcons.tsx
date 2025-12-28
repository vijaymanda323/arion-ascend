import { motion } from "framer-motion";
import { Code, Laptop, BookOpen, Lightbulb, Rocket, Target, Award, Users } from "lucide-react";

const icons = [
  { Icon: Code, delay: 0, x: "10%", y: "20%" },
  { Icon: Laptop, delay: 0.5, x: "85%", y: "15%" },
  { Icon: BookOpen, delay: 1, x: "15%", y: "70%" },
  { Icon: Lightbulb, delay: 1.5, x: "80%", y: "65%" },
  { Icon: Rocket, delay: 0.3, x: "50%", y: "10%" },
  { Icon: Target, delay: 0.8, x: "70%", y: "40%" },
  { Icon: Award, delay: 1.2, x: "25%", y: "45%" },
  { Icon: Users, delay: 0.7, x: "90%", y: "85%" },
];

const FloatingIcons = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ delay: delay + 0.5, duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6 + index * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay,
            }}
          >
            <Icon 
              className="text-primary" 
              size={32 + (index % 3) * 8} 
              strokeWidth={1.5}
            />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;
