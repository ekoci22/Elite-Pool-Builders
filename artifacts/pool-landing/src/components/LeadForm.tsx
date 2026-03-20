import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  projectType: z.string().min(1, "Please select a project type"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function LeadForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call for the landing page
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Lead captured:", data);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-navy p-8 md:p-12 rounded-2xl border border-gold/20 shadow-2xl text-center text-white"
      >
        <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-gold" />
        </div>
        <h3 className="text-3xl font-display text-white mb-4">Quote Request Received</h3>
        <p className="text-white/80 font-sans leading-relaxed">
          Thank you for considering El Di Pro Hardscaping. One of our luxury pool specialists will contact you shortly to discuss your vision.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-[0_20px_50px_-12px_rgba(27,42,74,0.1)] border border-gray-100">
      <h3 className="text-3xl font-display text-navy mb-2">Request a Free Consultation</h3>
      <p className="text-gray-500 mb-8 text-sm uppercase tracking-wider font-semibold">Serving the Capital Region's Finest Homes</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-navy">Full Name</label>
            <input
              {...register("name")}
              className="w-full px-4 py-3 rounded-none border-b-2 border-gray-200 bg-gray-50/50 focus:bg-white focus:border-gold focus:outline-none transition-all duration-300"
              placeholder="John & Jane Doe"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-navy">Phone Number</label>
            <input
              {...register("phone")}
              type="tel"
              className="w-full px-4 py-3 rounded-none border-b-2 border-gray-200 bg-gray-50/50 focus:bg-white focus:border-gold focus:outline-none transition-all duration-300"
              placeholder="(518) 555-0123"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-navy">Email Address</label>
            <input
              {...register("email")}
              type="email"
              className="w-full px-4 py-3 rounded-none border-b-2 border-gray-200 bg-gray-50/50 focus:bg-white focus:border-gold focus:outline-none transition-all duration-300"
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-navy">Project Type</label>
            <select
              {...register("projectType")}
              className="w-full px-4 py-3 rounded-none border-b-2 border-gray-200 bg-gray-50/50 focus:bg-white focus:border-gold focus:outline-none transition-all duration-300 appearance-none"
            >
              <option value="">Select a service...</option>
              <option value="in-ground-pool">Custom In-Ground Pool</option>
              <option value="pool-renovation">Pool Renovation</option>
              <option value="outdoor-living">Complete Outdoor Living Space</option>
              <option value="hardscaping">Patios & Hardscaping</option>
            </select>
            {errors.projectType && <p className="text-red-500 text-xs mt-1">{errors.projectType.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-navy">Tell us about your vision (Optional)</label>
          <textarea
            {...register("message")}
            rows={4}
            className="w-full px-4 py-3 rounded-none border-b-2 border-gray-200 bg-gray-50/50 focus:bg-white focus:border-gold focus:outline-none transition-all duration-300 resize-none"
            placeholder="We are looking to build a pool in our Saratoga Springs backyard..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gold hover:bg-gold-dark text-white font-bold py-4 px-8 uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_10px_20px_-10px_rgba(201,168,76,0.5)] hover:shadow-[0_15px_25px_-10px_rgba(201,168,76,0.6)] hover:-translate-y-0.5"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Get My Free Quote</span>
          )}
        </button>
      </form>
    </div>
  );
}
