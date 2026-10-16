import type { StaticImageData } from "next/image";

import heroImg from "@/assets/sections/hero.webp";
import baliHqImg from "@/assets/sections/feature-bali-hq.webp";
import coachingImg from "@/assets/sections/feature-coaching.webp";
import partnerGymsImg from "@/assets/sections/feature-partner-gyms.webp";
import successImg from "@/assets/sections/success-story.webp";
import finalCtaImg from "@/assets/sections/final-cta.webp";

import willImg from "@/assets/coaches/will.webp";
import courtneyImg from "@/assets/coaches/courtney.webp";
import lewisImg from "@/assets/coaches/lewis.webp";

import performImg from "@/assets/tracks/perform.webp";
import performDay1 from "@/assets/tracks/perform-day-1.webp";
import performDay2 from "@/assets/tracks/perform-day-2.webp";
import performApp from "@/assets/tracks/perform-app.webp";
import shredImg from "@/assets/tracks/shred.webp";
import shredDay1 from "@/assets/tracks/shred-day-1.webp";
import shredDay2 from "@/assets/tracks/shred-day-2.webp";
import shredApp from "@/assets/tracks/shred-app.webp";
import hyroxImg from "@/assets/tracks/hyrox.webp";
import hyroxDay1 from "@/assets/tracks/hyrox-day-1.webp";
import hyroxDay2 from "@/assets/tracks/hyrox-day-2.webp";
import hyroxApp from "@/assets/tracks/hyrox-app.webp";
import liftImg from "@/assets/tracks/lift.webp";
import liftDay1 from "@/assets/tracks/lift-day-1.webp";
import liftDay2 from "@/assets/tracks/lift-day-2.webp";
import liftApp from "@/assets/tracks/lift-app.webp";
import bootyImg from "@/assets/tracks/booty.webp";
import bootyDay1 from "@/assets/tracks/booty-day-1.webp";
import bootyDay2 from "@/assets/tracks/booty-day-2.webp";
import bootyApp from "@/assets/tracks/booty-app.webp";
import buildImg from "@/assets/tracks/build.webp";
import buildDay1 from "@/assets/tracks/build-day-1.webp";
import buildDay2 from "@/assets/tracks/build-day-2.webp";
import buildApp from "@/assets/tracks/build-app.webp";

import matLock from "@/assets/testimonials/mat-lock.webp";
import frankGonnello from "@/assets/testimonials/frank-gonnello.webp";
import stephenTeasdale from "@/assets/testimonials/stephen-teasdale.webp";
import joshSharp from "@/assets/testimonials/josh-sharp.webp";
import freddyKurniawan from "@/assets/testimonials/freddy-kurniawan.webp";
import guHao from "@/assets/testimonials/gu-hao.webp";
import katiePower from "@/assets/testimonials/katie-power.webp";
import michelleHughes from "@/assets/testimonials/michelle-hughes.webp";
import alexMacphail from "@/assets/testimonials/alex-macphail.webp";
import jpSimpfendoerfer from "@/assets/testimonials/jp-simpfendoerfer.webp";
import luFrey from "@/assets/testimonials/lu-frey.webp";

export const links = {
  checkoutMonthly: "https://buy.stripe.com/bIY6s740872g8VO009",
  checkoutYearly: "https://buy.stripe.com/3cseYDgMU5Yc0pi149",
  billingPortal: "https://billing.stripe.com/p/login/4gM9ATb5s4xZ4ke3AQ9Ve00",
  discoveryChat: "https://calendly.com/willhenke/bambu-training",
  gym: "https://www.bambufitnessbali.com/",
  // The redesign has no terms page yet, so this points at the live one.
  terms: "https://www.bambutraining.com/tnc",
  email: "mailto:info@bambutraining.com",
  contact: "mailto:info@bambutraining.com?subject=Website%20enquiries",
};

export const nav = [
  { label: "Program", href: "#programs" },
  { label: "Team", href: "#team" },
  { label: "Plan", href: "#plan" },
  { label: "Stories", href: "#testimonials" },
];

export const hero = {
  title: "The Online Training Program That Evolves With You",
  body: "The official programming of Bambu Fitness Bali. Built for everyday athletes, trusted by partner gyms worldwide.",
  cta: "Start Free Trial",
  image: heroImg,
};

export const intro = {
  title: ["6 Programs.", "1 Subscription.", "Endless Progression."],
  body: "Switch between performance, strength, aesthetics and longevity without losing momentum.",
  features: [
    { title: "From Bali HQ to Your Workout", body: "Programming that works anywhere", image: baliHqImg },
    { title: "Expert Coaching, Real Progress", body: "We program it. We follow it. We stand by it.", image: coachingImg },
    { title: "Trusted By Partner Gyms Worldwide", body: "Gyms make it their official program", image: partnerGymsImg },
  ],
};

export type Coach = {
  id: "will" | "courtney" | "lewis";
  name: string;
  tags: string[];
  bio: string;
  image: StaticImageData;
};

export const coaches: Coach[] = [
  {
    id: "will",
    name: "Will Henke",
    tags: ["Perform", "Lift"],
    bio: "Performance-driven, with military-grade discipline.",
    image: willImg,
  },
  {
    id: "courtney",
    name: "Courtney Muscat",
    tags: ["Nutrition", "Aesthetics"],
    bio: "Nutrition-first coaching, fuelled with precision.",
    image: courtneyImg,
  },
  {
    id: "lewis",
    name: "Lewis McDonald",
    tags: ["Hyrox", "Performance"],
    bio: "Hybrid conditioning, transformation and Hyrox.",
    image: lewisImg,
  },
];

export type Track = {
  id: string;
  name: string;
  title: string;
  points: string[];
  coach: Coach["id"];
  cover: StaticImageData;
  days: [StaticImageData, StaticImageData];
  app: StaticImageData;
};

export const programs = {
  title: "Your Goals. Your Rules.",
  body: "Choose your path, change when ready, keep your progress.",
  cta: "Start Free Trial",
  days: "See a real training day",
};

export const tracks: Track[] = [
  {
    id: "shred",
    name: "Shred",
    title: "Lean Muscle, High Burn",
    points: ["Our most versatile track", "HIIT conditioning that keeps your strength", "Fat loss, muscle retention, longevity"],
    coach: "lewis",
    cover: shredImg,
    days: [shredDay1, shredDay2],
    app: shredApp,
  },
  {
    id: "perform",
    name: "Perform",
    title: "Competitive Fitness Edge",
    points: ["CrossFit done right, minus the overtraining", "Conditioning, Olympic lifting, gymnastics", "Built for the Open, healthy year-round"],
    coach: "will",
    cover: performImg,
    days: [performDay1, performDay2],
    app: performApp,
  },
  {
    id: "booty",
    name: "Booty",
    title: "Lower Body Strength",
    points: ["Glutes, hamstrings and quads", "6-week progressive overload cycles", "Heavy lifting plus bodybuilding-style shaping"],
    coach: "will",
    cover: bootyImg,
    days: [bootyDay1, bootyDay2],
    app: bootyApp,
  },
  {
    id: "hyrox",
    name: "Hyrox",
    title: "Functional Race Training",
    points: ["Sleds, ergs and functional race work", "Endurance, power and pace for race day", "First-timers to veterans chasing a PR"],
    coach: "lewis",
    cover: hyroxImg,
    days: [hyroxDay1, hyroxDay2],
    app: hyroxApp,
  },
  {
    id: "build",
    name: "Build",
    title: "Grow Muscle & Strength",
    points: ["Evidence-based bodybuilding", "Push/pull split, upper and lower", "Stands alone or pairs with any track"],
    coach: "lewis",
    cover: buildImg,
    days: [buildDay1, buildDay2],
    app: buildApp,
  },
  {
    id: "lift",
    name: "Lift",
    title: "Olympic Weightlifting",
    points: ["Snatch, Clean and Jerk, dialled in", "Two focused sessions a week", "Pairs with any main track"],
    coach: "will",
    cover: liftImg,
    days: [liftDay1, liftDay2],
    app: liftApp,
  },
];

export const successStory = {
  quote: "The programming put together is like an art form",
  body: "It exposes every weakness and imbalance I have, and still compliments my strengths.",
  author: "Kathrine Rento",
  place: "Australia",
  image: successImg,
};

export const team = {
  title: "The Experts Behind Your Programming.",
  body: "They design it, test it at Bambu HQ, and train it themselves.",
  cta: "Book discovery chat",
};

export const pricing = {
  title: "Ready to Stop Starting Over?",
  body: "Every program, one subscription.",
  app: {
    title: "The Complete System",
    body: "All six tracks in one app. Switch whenever your goals change.",
    image: shredApp,
  },
  monthly: {
    label: "Monthly",
    price: "$35",
    unit: "/month",
    note: "Unlimited access to all six programs.",
    features: ["All six programs", "Switch tracks anytime", "Coach support in the app"],
    cta: "Start Free Trial",
  },
  yearly: {
    label: "Yearly",
    price: "$17.50",
    unit: "/month",
    badge: "Save 50%",
    note: "$210 billed yearly. All six programs.",
    features: ["Everything in Monthly", "Half the monthly price", "One payment a year"],
    cta: "Go Yearly",
  },
};

export type Testimonial = {
  name: string;
  place: string;
  quote: string;
  image: StaticImageData;
};

export const testimonials: Testimonial[] = [
  { name: "Mat Lock", place: "Australia", image: matLock, quote: "I’ve been using The Program for several months now and it’s rapidly become the single most influential and engaging aspect of my training." },
  { name: "Frank Gonnello", place: "USA", image: frankGonnello, quote: "The programming is always well balanced, and will leave you feeling smoked (in the very best of ways) but never beyond what you're capable of." },
  { name: "Stephen Teasdale", place: "England", image: stephenTeasdale, quote: "I’ve trained with a number of coaches and found The Program to be the best." },
  { name: "Josh Sharp", place: "Australia", image: joshSharp, quote: "In the short time I've been using the program I have made leaps and bounds in all areas of fitness and I feel the best I ever have!" },
  { name: "Freddy Kurniawan", place: "Indonesia", image: freddyKurniawan, quote: "Under this coaching, not only did I get to dramatically improve my fitness, I also learned to be more independent, responsible, and accountable for my progress…" },
  { name: "Gu Hao", place: "China", image: guHao, quote: "It’s very apparent there’s a clear direction to this program and knowing that brings me comfort allowing me to fully trust Bambu Training and methods." },
  { name: "Katie Power", place: "England", image: katiePower, quote: "The community is so supportive, I feel like the workouts are created to work on the specific areas I want to work on and I love that I’ve gained so much more knowledge…" },
  { name: "Michelle Hughes", place: "Germany", image: michelleHughes, quote: "I personally love the Bambu Training. Learning how much your hormones & cycle play such a major role in your fitness development has been really cool." },
  { name: "Alex Macphail", place: "Australia", image: alexMacphail, quote: "Since following this programming, the amount of progress I have seen with my own abilities has blown me away…" },
  { name: "JP Simpfendoerfer", place: "Germany", image: jpSimpfendoerfer, quote: "I’ve been following Will‘s programming for 7 months now and I am more than happy how I developed as an athlete, coach and box owner." },
  { name: "Lu Frey", place: "Germany", image: luFrey, quote: "Bambu Training crew stands out due to the amazing communication between coaches and athletes, whether it’s about mindset, nutrition, general questions or struggles." },
];

export const finalCta = {
  title: "Join the Program That Works.",
  body: "Mass-tested programming. Coaches you can see. Everything you need to train with confidence.",
  cta: "Start Free Trial",
  image: finalCtaImg,
};

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/bambutrainingprogram/", icon: "/social/facebook.svg" },
  { label: "Instagram", href: "https://www.instagram.com/bambutraining/", icon: "/social/instagram.svg" },
  { label: "YouTube", href: "https://youtube.com/@bambutraining", icon: "/social/youtube.svg" },
  { label: "Email", href: links.email, icon: "/social/mail.svg" },
];

export const footerLinks = [
  { label: "Manage Subscription", href: links.billingPortal },
  { label: "Contact", href: links.contact },
  { label: "Our Gym in Bali", href: links.gym },
  { label: "Terms & Conditions", href: links.terms },
];

/** Spread onto links that leave the site; `#new-tab` is a visually hidden note in the layout. */
export const external = { target: "_blank", rel: "noopener", "aria-describedby": "new-tab" } as const;
