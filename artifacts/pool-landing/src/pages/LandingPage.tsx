import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Award, 
  Droplet, 
  ChevronRight, 
  Star,
  Quote,
  Check
} from "lucide-react";
import { LeadForm } from "@/components/LeadForm";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function LandingPage() {
  
  useEffect(() => {
    document.title = "Luxury Custom Pool Builder | Capital Region & Albany NY | El Di Pro Hardscaping";
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      
      {/* HEADER / NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div className="flex flex-col justify-center">
              <span className="font-display font-bold text-2xl tracking-wide text-navy uppercase leading-none">
                El Di Pro
              </span>
              <span className="font-sans text-[10px] tracking-[0.2em] text-gold uppercase mt-1 font-semibold">
                Hardscaping & Pools
              </span>
            </div>
            
            {/* CTA Phone */}
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex flex-col items-end">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Call for a free estimate</span>
                <a href="tel:5185550123" className="text-navy font-bold text-lg hover:text-gold transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gold" />
                  (518) 555-0123
                </a>
              </div>
              <button 
                onClick={scrollToContact}
                className="bg-navy hover:bg-navy-light text-white px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-colors shadow-lg"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Absolute Background */}
        <div className="absolute inset-0 z-0">
          {/* landing page hero luxury infinity pool at sunset */}
          <img 
            src="https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=2940&auto=format&fit=crop" 
            alt="Luxury custom pool at sunset" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-white text-xs font-semibold tracking-widest uppercase">Serving Saratoga to Slingerlands</span>
            </motion.div>
            
            <motion.div variants={fadeInUp}>
              <h1 className="text-5xl md:text-7xl font-display text-white mb-6 leading-tight">
                Transform Your Backyard Into a <span className="text-gold italic">Luxury Escape</span>
              </h1>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-lg md:text-xl text-white/90 mb-10 font-sans font-light leading-relaxed max-w-xl">
                The Capital Region's premier builder of custom in-ground pools, elegant hardscaping, and complete outdoor living spaces.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToContact}
                className="bg-gold hover:bg-white text-navy font-bold py-4 px-8 uppercase tracking-widest text-sm transition-all duration-300 shadow-[0_0_30px_rgba(201,168,76,0.4)] flex justify-center items-center gap-2 group"
              >
                <span>Get Your Free Quote</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="tel:5185550123"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold py-4 px-8 uppercase tracking-widest text-sm transition-all duration-300 flex justify-center items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                (518) 555-0123
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-navy border-y border-gold/20 py-8 relative overflow-hidden">
        {/* Optional background texture imported from requirements */}
        <div className="absolute inset-0 opacity-10">
          <img src={`${import.meta.env.BASE_URL}images/navy-texture.png`} alt="texture" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-white/10">
            {[
              { icon: ShieldCheck, text: "Licensed & Insured" },
              { icon: Award, text: "10+ Years Experience" },
              { icon: Droplet, text: "100+ Pools Built" },
              { icon: MapPin, text: "Local to Capital Region" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center justify-center space-y-3 px-4"
              >
                <item.icon className="w-8 h-8 text-gold" />
                <span className="text-white text-sm font-semibold tracking-wider uppercase">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-gold font-sans font-semibold tracking-[0.2em] uppercase text-sm mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-display text-navy mb-6">Crafting Extraordinary Outdoor Spaces</h3>
            <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-gray-600 font-sans text-lg">
              From concept to completion, we deliver unparalleled craftsmanship for the most discerning homeowners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Custom In-Ground Pools",
                desc: "Gunite, vinyl, and fiberglass pools designed to seamlessly integrate with your landscape.",
                // service 1 beautiful modern rectangular pool
                img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2940&auto=format&fit=crop"
              },
              {
                title: "Pool Decking & Patios",
                desc: "Premium pavers, natural stone, and stamped concrete that create the perfect poolside aesthetic.",
                // service 2 luxury stone patio around pool
                img: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2940&auto=format&fit=crop"
              },
              {
                title: "Outdoor Living",
                desc: "Outdoor kitchens, fire pits, and seating walls that turn your backyard into a year-round resort.",
                // service 3 luxury outdoor kitchen and living area
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-none aspect-[4/5] mb-6">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h4 className="text-2xl font-display text-white mb-2">{service.title}</h4>
                    <div className="w-12 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed px-2">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US & SERVICE AREAS (Split Section) */}
      <section className="py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-gold font-sans font-semibold tracking-[0.2em] uppercase text-sm mb-4">The El Di Pro Difference</motion.h2>
              <motion.h3 variants={fadeInUp} className="text-4xl md:text-5xl font-display text-navy mb-8">Why Trust Us With Your Home?</motion.h3>
              
              <div className="space-y-8">
                {[
                  { title: "Premium Materials", text: "We source only the highest-grade stone, tile, and pool equipment to ensure longevity and beauty." },
                  { title: "End-to-End Management", text: "From initial 3D design to final inspection, we handle every permit, detail, and timeline." },
                  { title: "Local Experts", text: "We intimately know the soil, climate, and zoning laws of the Capital Region suburbs." },
                  { title: "Satisfaction Guaranteed", text: "Our owner is on-site for every project to ensure our strict quality standards are met." }
                ].map((point, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-semibold text-navy mb-2">{point.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{point.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Service Areas Map/List */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-navy p-10 md:p-14 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
              
              <h3 className="text-3xl font-display mb-6 relative z-10">Exclusive Service Areas</h3>
              <p className="text-white/80 font-sans mb-10 font-light leading-relaxed relative z-10">
                We focus our premium pool construction and hardscaping services exclusively within the affluent communities surrounding Albany, NY:
              </p>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 font-sans text-sm tracking-wide relative z-10">
                {[
                  "Saratoga Springs", "Clifton Park", 
                  "Loudonville", "Slingerlands", 
                  "Guilderland", "Niskayuna", 
                  "Delmar", "Bethlehem", 
                  "Colonie", "Latham"
                ].map((town, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                    <span>{town}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/10 relative z-10">
                <p className="text-sm italic text-white/60 mb-4">Don't see your town? Contact us to inquire.</p>
                <button 
                  onClick={scrollToContact}
                  className="text-gold font-bold uppercase tracking-widest text-sm hover:text-white transition-colors flex items-center gap-2 group"
                >
                  Contact Us <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-gold font-sans font-semibold tracking-[0.2em] uppercase text-sm mb-4">Client Experiences</h2>
            <h3 className="text-4xl md:text-5xl font-display text-navy">Words From Our Homeowners</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "El Di Pro transformed our barren backyard in Clifton Park into an absolute oasis. The attention to detail on the stonework around the pool is unmatched. Worth every penny.",
                name: "Michael & Sarah T.",
                loc: "Clifton Park, NY"
              },
              {
                text: "We wanted a modern, sleek pool design that fit our home's aesthetic. They delivered perfectly. The project management was seamless and the crew was incredibly professional.",
                name: "David R.",
                loc: "Saratoga Springs, NY"
              },
              {
                text: "From the first consultation to the final walkthrough, they exceeded expectations. Our new outdoor kitchen and pool area is the envy of the neighborhood.",
                name: "The Miller Family",
                loc: "Loudonville, NY"
              }
            ].map((test, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-gray-50 p-8 md:p-10 border border-gray-100 relative"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-gold/10" />
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-gold text-gold" />)}
                </div>
                <p className="text-gray-600 italic font-display text-lg leading-relaxed mb-8 relative z-10">"{test.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-navy text-sm uppercase tracking-wider">{test.name}</p>
                  <p className="text-gold text-xs font-semibold mt-1">{test.loc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE SECTION */}
      <section id="contact-section" className="py-24 relative">
        <div className="absolute inset-0 z-0">
          {/* landing page lead capture luxury pool water detail */}
          <img 
            src="https://images.unsplash.com/photo-1519302959554-a75be0afc82a?q=80&w=2968&auto=format&fit=crop" 
            alt="Pool water texture" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/90"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="text-white">
              <h2 className="text-gold font-sans font-semibold tracking-[0.2em] uppercase text-sm mb-4">Start Your Project</h2>
              <h3 className="text-4xl md:text-6xl font-display mb-6">Ready for Your Free Design Consultation?</h3>
              <p className="text-white/80 font-light text-lg mb-8 leading-relaxed">
                Fill out the form to speak with our owner directly. We'll discuss your vision, evaluate your space, and provide a comprehensive estimate for your luxury outdoor project.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60 font-semibold uppercase tracking-wider">Call Us Directly</p>
                    <a href="tel:5185550123" className="text-xl font-bold hover:text-gold transition-colors">(518) 555-0123</a>
                  </div>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <LeadForm />
            </motion.div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0B1528] pt-16 pb-8 border-t-4 border-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            <div>
              <span className="font-display font-bold text-2xl tracking-wide text-white uppercase leading-none block mb-2">
                El Di Pro
              </span>
              <span className="font-sans text-[10px] tracking-[0.2em] text-gold uppercase font-semibold block mb-6">
                Hardscaping & Pools LLC
              </span>
              <p className="text-gray-400 font-light text-sm leading-relaxed max-w-xs">
                Premium pool construction and luxury hardscaping for the Capital Region's most exceptional homes.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold tracking-widest text-sm uppercase mb-6">Contact</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="tel:5185550123" className="hover:text-gold transition-colors flex items-center gap-2"><Phone className="w-4 h-4"/> (518) 555-0123</a></li>
                <li>Serving: Saratoga Springs, Clifton Park, Slingerlands, Loudonville, and surrounding NY areas.</li>
                <li>Fully Licensed & Insured</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold tracking-widest text-sm uppercase mb-6">Services</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>Custom In-Ground Pools</li>
                <li>Pool Renovations</li>
                <li>Patios & Decking</li>
                <li>Outdoor Kitchens</li>
                <li>Retaining Walls & Stonework</li>
              </ul>
            </div>

          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} El Di Pro Hardscaping LLC. All Rights Reserved.</p>
            <p className="mt-2 md:mt-0">Designed for Google Ads Lead Generation</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
