"use client";

import React, { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";
import { CalendarPopup } from "@/components/ui/calendar-popup";
import Link from "next/link";

interface PricingTier {
  id: string;
  name: string;
  price: { monthly: string; yearly: string };
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  popular?: boolean;
}

const Tab = ({ text, selected, setSelected, discount }: any) => (
  <button
    onClick={() => setSelected(text)}
    className={`${
      selected
        ? "bg-white/10 text-white"
        : "text-white/60 hover:text-white/80"
    } relative rounded-full px-6 py-2 text-sm font-medium transition-colors`}
  >
    {text}
    {discount && selected && (
      <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
        Save 20%
      </span>
    )}
  </button>
);

const PricingSectionDemo: React.FC = () => {
  const [selectedFrequency, setSelectedFrequency] = useState<"monthly" | "yearly">("monthly");
  const [showCalendar, setShowCalendar] = useState(false);

  const tiers: PricingTier[] = [
    {
      id: "free",
      name: "Free",
      price: { monthly: "$0", yearly: "$0" },
      description: "Perfect for getting started",
      features: [
        "1 Business/Subaccount (single brand)",
        "Social Planner",
        "Email Support",
        "Basic Analytics",
        "Marketing Tools",
        "50 Contacts",
        "10 Users/Teammates",
      ],
      cta: "Get Started Free",
    },
    {
      id: "basic",
      name: "Basic Plan",
      price: { monthly: "$10", yearly: "$100" },
      description: "Perfect for freelancers",
      features: [
        "15 Pipelines",
        "Unlimited Sales Funnel",
        "1,000 Email sends (usage credits)",
        "Basic Automation",
        "100 Contacts",
        "20 Users/Teammates",
        "Up to 2 Businesses/Subaccounts",
      ],
      cta: "Start Free Trial",
    },
    {
      id: "agency",
      name: "Agency Plan",
      price: { monthly: "$39", yearly: "$390" },
      description: "Ideal for small agencies and startups",
      features: [
        "Everything in Basic plus",
        "50 Pipelines",
        "7,500 Email sends (usage credits)",
        "Workflow Triggers & Actions",
        "Advanced Analytics",
        "5,000 Contacts",
        "50 Users/Teammates",
        "Up to 10+ Businesses/Subaccounts",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise Plan",
      price: { monthly: "$59", yearly: "$590" },
      description: "Recommended for businesses",
      features: [
        "Everything in Agency plus",
        "Unlimited Pipelines",
        "Unlimited Email sends (usage credits)",
        "Reputation Management",
        "Priority Support",
        "Unlimited Contacts",
        "Unlimited Users/Teammates",
        "Up to 10+ Businesses/Subaccounts",
      ],
      cta: "Get Started",
      highlighted: true,
    },
    {
      id: "enterprise-plus",
      name: "Enterprise Plus",
      price: { monthly: "Project based", yearly: "Project based" },
      description:
        "We'll build your system for you - Launch packages available",
      features: [
        "Professional Website (1-8 pages)",
        "Full CRM Setup",
        "Inquiry & Booking Forms",
        "Workflow Automation Setup",
        "Course Builder Setup",
        "AI Integrations",
        "Full Analytics Setup",
        "Mobile-Ready & SEO-Friendly",
        "FREE 1 year subscription included",
      ],
      cta: "Contact Us",
    },
  ];

  const frequencies = ["monthly", "yearly"];

  // Free tier
  const freeTier = tiers.find((tier) => tier.id === "free");
  const paidTiers = tiers.filter((tier) => tier.id !== "free");

  return (
    <>
      <section className="flex flex-col items-center gap-10 py-10">
        <div className="space-y-7 text-center px-4">
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-white font-gotham leading-tight">
              Pricing Plans
            </h1>
            <p className="text-white/90 font-medium leading-relaxed tracking-wide font-gotham text-sm sm:text-base">
              Choose the perfect plan for your business needs
            </p>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="flex rounded-full bg-black/20 backdrop-blur-sm border border-white/10 p-1">
              {frequencies.map((freq) => (
                <Tab
                  key={freq}
                  text={freq}
                  selected={selectedFrequency === freq}
                  setSelected={setSelectedFrequency}
                  discount={freq === "yearly"}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Paid Plans Grid */}
        <div
          className={`grid w-full max-w-6xl gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 ${
            paidTiers.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
          } px-4`}
        >
          {paidTiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col gap-6 sm:gap-8 overflow-hidden p-4 sm:p-6 glass-card border-white/10 h-full rounded-xl",
                tier.highlighted
                  ? "bg-gradient-to-br from-aha-red/90 to-aha-darkred/90 text-white"
                  : "bg-black/20 backdrop-blur-sm text-white",
                tier.popular && "ring-2 ring-aha-red"
              )}
            >
              <DotPattern
                width={20}
                height={20}
                cx={0.8}
                cy={0.8}
                cr={0.4}
                className={cn(
                  tier.highlighted
                    ? "fill-white/[0.08] [mask-image:radial-gradient(300px_circle_at_center,white,transparent)]"
                    : tier.popular
                    ? "fill-aha-red/[0.04] [mask-image:radial-gradient(300px_circle_at_center,white,transparent)]"
                    : "fill-white/[0.02] [mask-image:radial-gradient(300px_circle_at_center,white,transparent)]"
                )}
              />

              <h2 className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-lg sm:text-xl font-medium capitalize text-white font-gotham">
                <span>{tier.name}</span>
                {tier.popular && (
                  <Badge className="z-10 bg-yellow-500/90 text-black font-bold w-fit">
                    Popular
                  </Badge>
                )}
              </h2>

              <div className="relative">
                <div className="min-h-[80px] flex flex-col justify-center">
                  <div className="text-center">
                    <h1 className="text-3xl sm:text-4xl font-medium font-gotham">
                      {tier.price[selectedFrequency]}
                    </h1>
                    {tier.price[selectedFrequency] !== "Project based" && (
                      <p className="text-xs text-white/70 mt-1">
                        {selectedFrequency === "yearly"
                          ? "Per year"
                          : "Per month"}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2">
                {tier.cta === "Contact Us" ? (
                  <Button
                    onClick={() => setShowCalendar(true)}
                    className="w-full rounded-full bg-aha-red hover:bg-aha-darkred text-white font-bold py-2 px-4 text-sm transition-all duration-300"
                  >
                    {tier.cta}
                  </Button>
                ) : (
                  <>
                    <Link href="/signup" className="w-full">
                      <button className="relative group w-full bg-aha-red hover:bg-aha-darkred text-white font-bold py-2 px-4 rounded-full text-sm transition-all duration-300 overflow-hidden">
                        <span className="relative z-10 flex items-center justify-center gap-1.5">
                          {tier.cta}
                          <svg
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 7l5 5m0 0l-5 5m5-5H6"
                            />
                          </svg>
                        </span>
                        <span className="absolute inset-0 bg-white/10 z-0 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 rounded-full"></span>
                      </button>
                    </Link>
                    {tier.cta !== "Contact Us" && (
                      <p className="text-white/70 text-xs text-center">
                        Card Required
                      </p>
                    )}
                  </>
                )}
              </div>

              <div className="flex-1 space-y-2">
                <h3 className="text-sm font-medium text-white/90 font-gotham">
                  {tier.description}
                </h3>
                <ul className="space-y-2 pb-4">
                  {tier.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm font-medium text-white/80"
                    >
                      <BadgeCheck className="h-5 w-5 flex-shrink-0 mt-0.5 text-aha-red" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Free Plan - Landscape Card Below */}
        {freeTier && (
          <div className="w-full max-w-6xl px-4 mt-8">
            <div className="glass-card border-white/10 rounded-xl p-6 sm:p-8 bg-black/20 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <h2 className="text-xl sm:text-2xl font-medium text-white font-gotham">
                      {freeTier.name}
                    </h2>
                    <span className="text-2xl sm:text-3xl font-medium text-white font-gotham">
                      {freeTier.price[selectedFrequency]}
                    </span>
                    <span className="text-sm text-white/70">Free Forever</span>
                  </div>
                  <p className="text-white/90 font-medium mb-4 font-gotham">
                    {freeTier.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {freeTier.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm font-medium text-white/80"
                      >
                        <BadgeCheck className="h-4 w-4 text-aha-red flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-shrink-0 flex flex-col items-center gap-3">
                  <Link href="/signup">
                    <Button className="bg-aha-red hover:bg-aha-darkred text-white font-bold py-3 px-8 rounded-full transition-all duration-300">
                      {freeTier.cta}
                    </Button>
                  </Link>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <p className="text-white/70 text-xs">Card required</p>
                    <p className="text-white/60 text-xs max-w-xs">
                      No monthly subscription charges. Pay-per-use features may
                      require wallet top-up.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Usage Credits Footnote */}
        <div className="max-w-4xl mx-auto">
          <p className="text-white/70 text-sm text-center font-gotham">
            * Email, SMS, calls, and AI features are pay-per-use. Usage credits
            require wallet top-up (minimum $10).
          </p>
        </div>
      </section>

      {/* Calendar Popup */}
      <CalendarPopup
        isOpen={showCalendar}
        onClose={() => setShowCalendar(false)}
      />
    </>
  );
};

export default PricingSectionDemo;
