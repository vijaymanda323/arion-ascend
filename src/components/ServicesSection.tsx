import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Users, Rocket, GraduationCap, Briefcase, Trophy } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Development Bootcamps",
    description:
      "Intensive coding programs covering full-stack development, mobile apps, and emerging technologies with hands-on projects.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "Leadership Workshops",
    description:
      "Transform your management skills with executive coaching, team building, and strategic leadership training.",
    color: "from-gold to-gold-light",
  },
  {
    icon: Rocket,
    title: "Startup Accelerators",
    description:
      "Launch your venture with mentorship, funding strategies, and business development intensive programs.",
    color: "from-rose-500 to-pink-500",
  },
  {
    icon: GraduationCap,
    title: "Certification Programs",
    description:
      "Industry-recognized certifications in cloud computing, data science, cybersecurity, and more.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Briefcase,
    title: "Corporate Training",
    description:
      "Customized training solutions for organizations to upskill teams and drive business innovation.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Trophy,
    title: "Mentorship Programs",
    description:
      "One-on-one guidance from industry veterans to accelerate your professional growth and career trajectory.",
    color: "from-amber-500 to-orange-500",
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative bg-card rounded-2xl p-8 h-full border border-border/50 overflow-hidden transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:border-gold/30">
        {/* Gradient Overlay on Hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
        
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
          <service.icon className="text-primary-foreground" size={28} />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {service.description}
        </p>

        {/* Learn More Link */}
        <motion.div
          className="mt-6 flex items-center gap-2 text-gold font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          whileHover={{ x: 5 }}
        >
          Learn More
          <span className="text-lg">→</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Premium Training <span className="text-gradient-gold">Programs</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Discover our comprehensive range of world-class training solutions
            designed to transform careers and drive success.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
