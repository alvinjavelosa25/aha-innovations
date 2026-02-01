"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQSection: React.FC = () => {
  // Static FAQ data - simplified version without database
  const faqs = [
    {
      id: "1",
      question: "Do I really get a 30-day free trial?",
      answer: "Yes! You get full access to all features for 30 days, no credit card required upfront. You'll need a card on file, but you won't be charged until after your trial period ends."
    },
    {
      id: "2",
      question: "Can I switch plans later?",
      answer: "Absolutely! You can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately, and we'll prorate any differences."
    },
    {
      id: "3",
      question: "What if I need help getting started?",
      answer: "We've got you covered! All plans include comprehensive documentation, video tutorials, and email support. Our team is here to help you succeed."
    },
    {
      id: "4",
      question: "Is my data secure?",
      answer: "Security is our top priority. We use bank-level encryption (SSL/TLS), conduct regular security audits, and are fully GDPR compliant. Your data is stored on secure servers with regular backups."
    },
    {
      id: "5",
      question: "Can I import my existing contacts?",
      answer: "Yes! You can easily import contacts from CSV files, spreadsheets, or other CRM platforms. Our import wizard makes the process simple and our team can help with larger migrations."
    },
    {
      id: "6",
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover) through our secure payment processor Stripe."
    },
    {
      id: "7",
      question: "Is there a setup fee?",
      answer: "No setup fees ever! The price you see is the price you pay. No hidden costs, no surprises."
    },
    {
      id: "8",
      question: "What's your refund policy?",
      answer: "We offer a 30-day money-back guarantee. If you're not satisfied for any reason within the first 30 days, contact us and we'll provide a full refund."
    }
  ];

  return (
    <section className="py-20 relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-gradient-to-r from-aha-red/5 via-blue-500/5 to-transparent rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-400">
            Get answers to common questions about our all-in-one marketing platform
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.id}
                value={`faq-${index}`}
                className="border border-gray-700 rounded-lg bg-gray-900/30 px-6 py-2"
              >
                <AccordionTrigger className="text-left text-white hover:text-aha-red transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-2 pb-4">
                  <div className="whitespace-pre-line">{faq.answer}</div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;