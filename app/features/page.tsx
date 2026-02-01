"use client";

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DotPattern } from '@/components/ui/dot-pattern';
import { TextEffect } from '@/components/ui/text-effect';
import { CalendarPopup } from '@/components/ui/calendar-popup';
import Tilt3D from '@/components/anim/Tilt3D';
import ModernFooter from '@/components/sections/ModernFooter';
import {
  Settings,
  Globe,
  Code,
  MessageSquare,
  Users,
  Calendar,
  Mail,
  Phone,
  BarChart3,
  Star,
  Building,
  FileText,
  ArrowRight,
  X,
  Maximize2
} from 'lucide-react';

const Features = () => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [showCRMPreview, setShowCRMPreview] = useState(false);
  const [showFunnelPreview, setShowFunnelPreview] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Parallax effect for hero section - keep content visible
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.98]);

  return (
    <div className="min-h-screen w-full text-white overflow-x-hidden" style={{ background: '#0F0F0F' }}>
      {/* Hero Section */}
      <section ref={heroRef} className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F0F0F 0%, rgba(144, 25, 28, 0.8) 100%)' }}>
        {/* Background elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Main gradient background */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(234,56,76,0.15),transparent_50%)]"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(234,56,76,0.1),transparent_50%)]"></div>

          {/* Animated gradient blobs */}
          <motion.div
            className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-r from-aha-red/20 via-purple-600/10 to-blue-500/5 blur-[120px] opacity-60"
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: {
                duration: 40,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 15,
                repeat: Infinity,
                repeatType: "reverse"
              }
            }}
          />

          <motion.div
            className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-blue-500/10 via-purple-600/10 to-aha-red/20 blur-[120px] opacity-60"
            animate={{
              rotate: -360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              rotate: {
                duration: 50,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 18,
                repeat: Infinity,
                repeatType: "reverse",
                delay: 5
              }
            }}
          />
        </div>

        <motion.div style={{ y, opacity }} className="container mx-auto px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card p-2 rounded-full w-fit mx-auto mb-6"
          >
            <Badge className="bg-white/10 hover:bg-white/20 text-white border-none py-1.5 px-4 mx-auto block w-fit">
              Our Features
            </Badge>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-10"
          >
            <TextEffect
              per="word"
              as="h1"
              className="text-4xl md:text-6xl font-bold mb-4 font-gotham"
              variants={{
                container: {
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.12, delayChildren: 0.5 },
                  },
                  exit: {
                    transition: { staggerChildren: 0.08, staggerDirection: 1 },
                  },
                },
                item: {
                  hidden: {
                    opacity: 0,
                    y: 50,
                    rotateY: -90,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateY: 0,
                    transition: {
                      type: "spring",
                      damping: 15,
                      stiffness: 100,
                      duration: 1,
                    },
                  },
                  exit: {
                    opacity: 0,
                    y: -30,
                    rotateY: 90,
                    transition: {
                      duration: 0.6,
                      ease: "easeIn",
                    },
                  },
                },
              }}
            >
              All-in-one Platform for Business Automation
            </TextEffect>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12"
          >
            Discover how AHA Innovations can streamline your workflows, enhance efficiency, and help your
            business thrive with powerful automation solutions tailored to your needs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex justify-center"
          >
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-aha-red to-aha-darkred hover:from-aha-darkred hover:to-aha-red text-white text-lg px-8 py-6 relative overflow-hidden group shadow-lg shadow-aha-red/20"
              >
                <span className="relative z-10">Try AHA Innovations Today</span>
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Main Features */}
      <section className="py-24 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Dot pattern texture overlay */}
          <DotPattern
            width={32}
            height={32}
            cx={1}
            cy={1}
            cr={0.8}
            className="fill-white/[0.02] [mask-image:radial-gradient(1200px_circle_at_center,white,transparent)]"
          />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />

          {/* Animated gradient blobs */}
          <motion.div
            className="absolute top-0 right-0 w-[70%] h-[70%] bg-gradient-to-l from-blue-500/5 via-purple-500/5 to-transparent rounded-full blur-[150px]"
            animate={{
              x: [0, 50, 0],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />

          <motion.div
            className="absolute bottom-0 left-0 w-[70%] h-[70%] bg-gradient-to-r from-aha-red/5 via-purple-500/5 to-transparent rounded-full blur-[150px]"
            animate={{
              x: [0, -50, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              repeatType: "reverse",
              delay: 5
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-center mb-16 font-gotham"
          >
            Core Features
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Users className="text-aha-red" />}
              title="CRM & Pipeline Management"
              description="Organize your contacts, track deals, and streamline customer relationships all in one place."
            />
            <FeatureCard
              icon={<Code className="text-aha-red" />}
              title="Sales Funnels"
              description="Create unlimited sales funnels to convert prospects into customers with our intuitive builder."
            />
            <FeatureCard
              icon={<Mail className="text-aha-red" />}
              title="Email Marketing"
              description="Design, send, and track engaging email campaigns with advanced automation capabilities."
            />
            <FeatureCard
              icon={<Phone className="text-aha-red" />}
              title="2-Way SMS Marketing"
              description="Connect with customers instantly through automated SMS campaigns and conversations."
            />
            <FeatureCard
              icon={<Globe className="text-aha-red" />}
              title="Website Builder"
              description="Create professional websites with our drag-and-drop builder, no coding required."
            />
            <FeatureCard
              icon={<Calendar className="text-aha-red" />}
              title="Booking & Appointments"
              description="Let clients schedule appointments with automated reminders and calendar syncing."
            />
          </div>
        </div>
      </section>

      {/* CRM Section */}
      <section className="py-24 backdrop-blur-sm relative overflow-hidden" style={{ background: 'rgba(15, 15, 15, 0.7)' }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="glass-card p-1 rounded-full w-fit mb-6">
                <Badge className="bg-aha-red hover:bg-aha-darkred text-white border-none py-1 px-3">
                  CRM & Pipeline Management
                </Badge>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-gotham">
                Organize Your Customer Relationships Like Never Before
              </h2>
              <p className="text-gray-300 mb-8">
                Our powerful CRM system helps you track every client interaction, organize contacts, and visualize
                your sales pipeline in real-time. With customizable stages and automated follow-ups, you'll never
                miss an opportunity again.
              </p>

              <ul className="space-y-4">
                <FeatureItem text="Visual pipeline management with drag-and-drop interface" />
                <FeatureItem text="Contact organization with custom fields and tags" />
                <FeatureItem text="Automated follow-up sequences" />
                <FeatureItem text="Deal tracking and forecasting" />
                <FeatureItem text="Custom reporting and analytics" />
              </ul>

              <Link href="/signup">
                <Button
                  className="mt-8 bg-gradient-to-r from-aha-red to-aha-darkred hover:from-aha-darkred hover:to-aha-red group relative overflow-hidden shadow-md shadow-aha-red/10"
                >
                  <span className="relative z-10 flex items-center">Try This Feature <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-aha-red/20 via-purple-500/10 to-transparent rounded-2xl blur-xl opacity-70"></div>
              <div className="glass-card p-1 rounded-xl shadow-2xl relative overflow-hidden">
                <div className="bg-black/50 backdrop-blur-sm h-8 w-full flex items-center px-3 rounded-t-lg">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-xs text-white/70 mx-auto">AHA Innovations CRM Dashboard</div>
                </div>

                <motion.div
                  className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-black rounded-b-lg cursor-pointer group"
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setShowCRMPreview(true)}
                >
                  <img
                    src="https://storage.googleapis.com/msgsndr/LL7TmGrkL72EOf8O0FKA/media/694195080041dc4ac51130bb.gif"
                    alt="CRM Pipeline Demo"
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-white/20 text-[11px] font-medium text-white/90 opacity-80 group-hover:opacity-100">
                    <Maximize2 size={12} className="opacity-90" />
                    <span>Click to preview</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F0F0F 0%, rgba(144, 25, 28, 0.8) 100%)' }}>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 font-gotham">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Join thousands of businesses that have streamlined their operations and boosted their growth with AHA Innovations.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link href="/pricing">
              <Button
                size="lg"
                className="bg-gradient-to-r from-aha-red to-aha-darkred hover:from-aha-darkred hover:to-aha-red text-white px-8 py-6 relative overflow-hidden group shadow-lg shadow-aha-red/20"
              >
                <span className="relative z-10">View Pricing</span>
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 px-8 py-6 relative overflow-hidden group shadow-lg shadow-white/5"
              onClick={() => setShowCalendar(true)}
            >
              <span className="relative z-10">Contact Sales</span>
            </Button>
          </div>
        </div>
      </section>

      <ModernFooter />

      {/* Calendar Popup */}
      <CalendarPopup
        isOpen={showCalendar}
        onClose={() => setShowCalendar(false)}
      />

      {/* CRM Preview Modal */}
      {showCRMPreview && (
        <div
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCRMPreview(false)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-10 right-0 text-white/80 hover:text-white inline-flex items-center gap-1 px-3 py-1.5 bg-white/10 border border-white/15 rounded-full"
              onClick={() => setShowCRMPreview(false)}
            >
              <X size={16} />
              Close
            </button>
            <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-gradient-to-br from-gray-900/80 to-black/80">
              <img
                src="https://storage.googleapis.com/msgsndr/LL7TmGrkL72EOf8O0FKA/media/694195080041dc4ac51130bb.gif"
                alt="CRM Pipeline Full Preview"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <Tilt3D intensity={5} className="h-full">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="glass-card glass-card-hover h-full rounded-xl p-4 md:p-6 transition-all duration-300 relative overflow-hidden"
    >
      <DotPattern
        width={18}
        height={18}
        cx={0.7}
        cy={0.7}
        cr={0.3}
        className="fill-white/[0.015] [mask-image:radial-gradient(200px_circle_at_center,white,transparent)]"
      />
      <div className="mb-3 md:mb-4 p-2 md:p-3 bg-aha-red/10 backdrop-blur-sm rounded-full w-fit">
        <span className="md:hidden">{React.cloneElement(icon as React.ReactElement, { size: 16 } as any)}</span>
        <span className="hidden md:block">{icon}</span>
      </div>
      <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2 font-gotham">{title}</h3>
      <p className="text-gray-300 text-sm md:text-base">{description}</p>
    </motion.div>
  </Tilt3D>
);

const FeatureItem = ({ text }: { text: string }) => (
  <motion.li
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="flex items-start"
  >
    <span className="text-aha-red mr-1.5 md:mr-2 mt-0.5 md:mt-1 text-sm md:text-base">✓</span>
    <span className="text-gray-300 text-sm md:text-base">{text}</span>
  </motion.li>
);

export default Features;
