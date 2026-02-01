"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { CalendarPopup } from '@/components/ui/calendar-popup';

const ModernCTA: React.FC = () => {
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-br from-aha-red/20 via-purple-500/10 to-transparent rounded-full blur-[150px]"
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            rotate: {
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            },
            scale: {
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse"
            },
            opacity: {
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse"
            }
          }}
        />
        <motion.div
          className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-tr from-blue-500/20 via-purple-500/10 to-transparent rounded-full blur-[150px]"
          animate={{
            rotate: -360,
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            rotate: {
              duration: 50,
              repeat: Infinity,
              ease: "linear"
            },
            scale: {
              duration: 12,
              repeat: Infinity,
              repeatType: "reverse"
            },
            opacity: {
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse",
              delay: 2
            }
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden hover:bg-white/8 hover:border-white/20 transition-all duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Decorative elements */}
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-aha-red/10 via-purple-500/10 to-blue-500/5 rounded-full blur-[80px] opacity-60"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />

            <div className="relative z-10">
              <div className="text-center max-w-4xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Badge className="bg-aha-red/20 hover:bg-aha-red/30 text-aha-red border-none py-1.5 px-4 font-medium">
                    Limited Time Offer
                  </Badge>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Sparkles className="text-yellow-400 w-5 h-5" />
                  </motion.div>
                </div>

                <motion.h2
                  className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <span className="text-white">You're just one click away from </span>
                  <span className="text-aha-red">Growth</span>
                </motion.h2>

                <motion.p
                  className="text-lg text-white/90 mb-8 font-medium leading-relaxed tracking-wide font-gotham"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  Start building with AHA-Innovations—no coding, no overwhelm. Just the tools you need to succeed.
                </motion.p>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Link href="/signup">
                    <Button
                      className="bg-aha-red hover:bg-aha-darkred text-white px-8 py-5 rounded-full font-bold"
                    >
                      Get Started Free!
                    </Button>
                  </Link>

                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/5 px-8 py-5 rounded-full"
                    onClick={() => setShowCalendar(true)}
                  >
                    <span className="font-medium">Contact Sales</span>
                  </Button>
                </motion.div>
              </div>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                viewport={{ once: true }}
              >
                {[
                  {
                    value: "30-day",
                    label: "Free Trial",
                    color: "aha-red"
                  },
                  {
                    value: "24/7",
                    label: "Customer Support",
                    color: "blue"
                  },
                  {
                    value: "100%",
                    label: "Satisfaction Guarantee",
                    color: "purple"
                  }
                ].map((item, index) => {
                  const textColor =
                    item.color === "blue" ? "text-blue-400" :
                    item.color === "purple" ? "text-purple-400" :
                    "text-aha-red";

                  return (
                    <motion.div
                      key={index}
                      className="glass glass-reflection rounded-xl p-6 text-center"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <div className={`text-3xl font-bold ${textColor} mb-1`}>{item.value}</div>
                      <div className="text-white/90 text-sm font-medium">{item.label}</div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Calendar Popup */}
      <CalendarPopup
        isOpen={showCalendar}
        onClose={() => setShowCalendar(false)}
      />
    </section>
  );
};

export default ModernCTA;