"use client";

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { DotPattern } from '@/components/ui/dot-pattern';
import { TextEffect } from '@/components/ui/text-effect';
import ModernFooter from '@/components/sections/ModernFooter';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import CompetitorLogos from '@/components/CompetitorLogos';
import PricingSectionDemo from '@/components/sections/PricingSectionDemo';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';

const Pricing = () => {
  const heroRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll({
    target: mounted ? heroRef : undefined,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.98]);

  return (
    <div className="min-h-screen w-full text-white overflow-x-hidden" style={{ background: '#0F0F0F' }}>
      {/* Hero Section */}
      <section ref={heroRef} className="py-16 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F0F0F 0%, #1a1a1a 100%)' }}>
        <div className="absolute inset-0 z-0">
          <DotPattern
            width={30}
            height={30}
            cx={1}
            cy={1}
            cr={0.8}
            className="fill-white/[0.025] [mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(234,56,76,0.15),transparent_50%)]"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(234,56,76,0.1),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Modern Pricing Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8"
          >
            <PricingSectionDemo />
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center mb-8"
            >
              <TextEffect
                per="word"
                as="h2"
                className="text-2xl md:text-4xl font-bold text-aha-red font-gotham"
                variants={{
                  container: {
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.05, delayChildren: 0.6 },
                    },
                    exit: {
                      transition: { staggerChildren: 0.03, staggerDirection: -1 },
                    },
                  },
                  item: {
                    hidden: {
                      opacity: 0,
                      x: -20,
                      filter: 'brightness(0%)',
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                      filter: 'brightness(100%)',
                      transition: {
                        duration: 0.5,
                        ease: "easeOut",
                      },
                    },
                    exit: {
                      opacity: 0,
                      x: 20,
                      filter: 'brightness(200%)',
                      transition: {
                        duration: 0.3,
                      },
                    },
                  },
                }}
              >
                Save Thousands: All-In-One Solution vs Individual Subscriptions
              </TextEffect>
            </motion.div>

            {/* Comparison Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="overflow-x-auto mb-16 glass-card rounded-xl p-1 relative"
            >
              <DotPattern
                width={24}
                height={24}
                cx={0.8}
                cy={0.8}
                cr={0.4}
                className="fill-white/[0.015] [mask-image:radial-gradient(600px_circle_at_center,white,transparent)]"
              />
              <Table className="w-full">
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-gray-800/30 to-gray-800/40 backdrop-blur-sm">
                    <TableHead className="text-white font-bold text-lg py-4">Feature</TableHead>
                    <TableHead className="text-white text-center font-bold text-lg py-4">Competitor</TableHead>
                    <TableHead className="text-white text-center font-bold text-lg py-4">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <ComparisonRow feature="CRM & Pipeline Management" competitor="HubSpot" price="$99/month" index={0} />
                  <ComparisonRow feature="Unlimited Sales Funnels" competitor="ClickFunnels" price="$297/month" index={1} />
                  <ComparisonRow feature="Surveys & Forms" competitor="JotForm" price="$29/month" index={2} />
                  <ComparisonRow feature="Email Marketing" competitor="Mailchimp" price="$49/month" index={3} />
                  <ComparisonRow feature="2-Way SMS Marketing" competitor="Twilio" price="$99/month" index={4} />
                  <ComparisonRow feature="Website Builder" competitor="Wix" price="$99/month" index={5} />
                  <ComparisonRow feature="Booking & Appointments" competitor="Calendly" price="$29/month" index={6} />
                  <ComparisonRow feature="Workflow Automations" competitor="Zapier" price="$169/month" index={7} />
                  <ComparisonRow feature="Courses/Products" competitor="Kajabi" price="$99/month" index={8} />
                </TableBody>
              </Table>
            </motion.div>

            {/* Pricing Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass-card rounded-xl p-8 mb-16 relative overflow-hidden glow-effect"
            >
              <DotPattern
                width={28}
                height={28}
                cx={1}
                cy={1}
                cr={0.6}
                className="fill-aha-red/[0.03] [mask-image:radial-gradient(500px_circle_at_center,white,transparent)]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-aha-red/10 to-aha-red/20 opacity-80 z-0"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <motion.div
                    className="text-center md:text-left"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                  >
                    <div className="flex items-center mb-4">
                      <Sparkles className="text-yellow-300 mr-2" />
                      <h3 className="text-yellow-300 text-2xl font-bold">Aha-Innovations:</h3>
                    </div>
                    <div className="glass-card bg-black/20 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                      <motion.div
                        className="text-white text-4xl font-bold mb-2"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                      >
                        Only $59/month
                      </motion.div>
                      <div className="text-white/90">billed annually</div>
                      <div className="text-white/90 mt-2">or $59/month billed monthly</div>
                      <motion.div
                        className="mt-4 bg-gradient-to-r from-aha-red/80 to-aha-darkred/80 rounded-lg p-2 text-white text-sm"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        Save over $6,940 per month!
                      </motion.div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="text-center relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-3xl font-bold shadow-lg">
                      VS
                    </div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-white/5 animate-pulse"></div>
                  </motion.div>

                  <motion.div
                    className="text-center md:text-right"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                  >
                    <h3 className="text-white text-2xl font-bold mb-4">Total Competitor Pricing:</h3>
                    <div className="glass-card bg-black/20 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                      <motion.div
                        className="text-white text-4xl font-bold"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                      >
                        $7,000+/month
                      </motion.div>
                      <div className="text-white/90">for all individual services</div>
                      <div className="flex flex-wrap justify-center md:justify-end gap-3 mt-4">
                        <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                          <CompetitorLogos name="HubSpot" />
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                          <CompetitorLogos name="ClickFunnels" />
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                          <CompetitorLogos name="Mailchimp" />
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                          <CompetitorLogos name="Zapier" />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* 30-Day Trial CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true, margin: "-50px" }}
              className="mt-20 mb-12 max-w-4xl mx-auto"
            >
              <div className="glass-card rounded-xl overflow-hidden border border-white/10 glow-effect relative">
                <DotPattern
                  width={26}
                  height={26}
                  cx={1}
                  cy={1}
                  cr={0.7}
                  className="fill-white/[0.02] [mask-image:radial-gradient(400px_circle_at_center,white,transparent)]"
                />
                <div className="bg-gradient-to-r from-gray-800/20 to-gray-900/20 p-10 text-center relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,56,76,0.08),transparent_70%)]"></div>
                  <div className="relative z-10">
                    <motion.div
                      initial={{ scale: 0.9 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      viewport={{ once: true }}
                    >
                      <TextEffect
                        per="word"
                        as="h2"
                        className="text-3xl md:text-4xl font-bold mb-4 font-gotham"
                        variants={{
                          container: {
                            hidden: { opacity: 0 },
                            visible: {
                              opacity: 1,
                              transition: { staggerChildren: 0.15, delayChildren: 0.8 },
                            },
                            exit: {
                              transition: { staggerChildren: 0.1, staggerDirection: 1 },
                            },
                          },
                          item: {
                            hidden: {
                              opacity: 0,
                              scale: 0.3,
                              y: 40,
                            },
                            visible: {
                              opacity: 1,
                              scale: 1,
                              y: 0,
                              transition: {
                                type: "spring",
                                damping: 8,
                                stiffness: 120,
                                duration: 1.2,
                              },
                            },
                            exit: {
                              opacity: 0,
                              scale: 1.5,
                              y: -40,
                              transition: {
                                duration: 0.7,
                                ease: "easeInOut",
                              },
                            },
                          },
                        }}
                      >
                        🔥 Start Your Free Trial & Lock In Special Pricing!
                      </TextEffect>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="text-lg text-white/90 mb-8 max-w-2xl mx-auto"
                    >
                      Experience all features with no limitations. Start your 30-day free trial of the Agency Plan. Credit card required.
                      <span className="block mt-2 text-yellow-300 font-semibold">
                        When you upgrade during your trial, you'll lock in special pricing forever!
                      </span>
                    </motion.p>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block"
                    >
                      <Link href="/signup">
                        <Button
                          size="lg"
                          className="bg-aha-red hover:bg-aha-darkred text-white text-lg px-8 py-6 group relative overflow-hidden"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            Start Your 30-Day Free Trial
                            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </Button>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ModernFooter />
    </div>
  );
};

// Helper Components
const ComparisonRow = ({ feature, competitor, price, index }: { feature: string; competitor: string; price: string; index: number }) => {
  return (
    <TableRow className="border-b border-white/10 hover:bg-white/5 transition-colors">
      <TableCell className="py-4 font-medium">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 * index }}
          className="flex items-center"
        >
          <Check className="text-aha-red mr-2 h-5 w-5" />
          {feature}
        </motion.div>
      </TableCell>
      <TableCell className="text-center py-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 * index + 0.1 }}
          className="flex justify-center"
        >
          <CompetitorLogos name={competitor} />
        </motion.div>
      </TableCell>
      <TableCell className="text-center py-4 font-bold">
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 * index + 0.2 }}
        >
          {price}
        </motion.div>
      </TableCell>
    </TableRow>
  );
};

export default Pricing;
