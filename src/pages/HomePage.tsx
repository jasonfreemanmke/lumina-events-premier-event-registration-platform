import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Users, Clock, ChevronDown, Star, Zap, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { RegistrationWizard } from '@/components/registration/RegistrationWizard';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AppLayout } from '@/components/layout/AppLayout';
// --- Mock Data ---
const SPEAKERS = [
  { id: 1, name: "Elena Fisher", role: "Chief AI Officer", company: "NeuralNet", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
  { id: 2, name: "David Chen", role: "VP of Engineering", company: "CloudScale", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
  { id: 3, name: "Sarah Jones", role: "Product Director", company: "Innovate", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" },
  { id: 4, name: "Michael Ross", role: "Founder", company: "TechFlow", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" },
];
const AGENDA = [
  { time: "09:00 AM", title: "Opening Keynote: The Future of Tech", speaker: "Elena Fisher" },
  { time: "10:30 AM", title: "Scaling Distributed Systems", speaker: "David Chen" },
  { time: "12:00 PM", title: "Networking Lunch", speaker: "" },
  { time: "01:30 PM", title: "Product Design Workshop", speaker: "Sarah Jones" },
  { time: "03:00 PM", title: "Closing Remarks", speaker: "Michael Ross" },
];
const FAQS = [
  { q: "Where is the event located?", a: "Lumina Events 2025 will be held at the Grand Convention Center in downtown San Francisco." },
  { q: "Is there parking available?", a: "Yes, the venue has a dedicated parking garage. We also recommend using public transport or rideshare." },
  { q: "Can I get a refund?", a: "Tickets are refundable up to 30 days before the event. Please contact support for assistance." },
  { q: "Is lunch provided?", a: "Yes, a gourmet lunch and refreshments throughout the day are included with all ticket types." },
];
export function HomePage() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  return (
    <AppLayout>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <ThemeToggle />
        <RegistrationWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
        {/* --- Hero Section --- */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-mesh opacity-30 dark:opacity-20 pointer-events-none" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
          <motion.div 
            style={{ y: heroY, opacity: heroOpacity }}
            className="container px-4 mx-auto relative z-10 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
                <Star className="w-3 h-3 fill-current" /> Oct 15-17, 2025 • San Francisco
              </span>
              <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-6 text-balance">
                The Future of <br />
                <span className="text-gradient">Digital Experiences</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
                Join 5,000+ developers, designers, and creators for three days of inspiration, learning, and connection.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="btn-gradient text-lg px-8 py-6 rounded-full w-full sm:w-auto group"
                  onClick={() => setIsWizardOpen(true)}
                >
                  Register Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-6 rounded-full w-full sm:w-auto backdrop-blur-sm bg-background/50"
                >
                  View Agenda
                </Button>
              </div>
            </motion.div>
          </motion.div>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
          >
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </section>
        {/* --- Stats Section --- */}
        <section className="py-20 border-y bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: "Attendees", value: "5,000+", icon: Users },
                { label: "Speakers", value: "40+", icon: Globe },
                { label: "Workshops", value: "25+", icon: Zap },
                { label: "Hours", value: "72", icon: Clock },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6"
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary opacity-80" />
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* --- Speakers Section --- */}
        <section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">World-Class Speakers</h2>
              <p className="text-xl text-muted-foreground">Learn from the industry's brightest minds.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {SPEAKERS.map((speaker, i) => (
                <motion.div
                  key={speaker.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-muted mb-4 relative">
                    <img 
                      src={speaker.image} 
                      alt={speaker.name}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="text-white">
                        <p className="font-bold text-lg">{speaker.company}</p>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold">{speaker.name}</h3>
                  <p className="text-primary font-medium">{speaker.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* --- Agenda Section --- */}
        <section className="py-24 bg-muted/30 relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Event Schedule</h2>
              <p className="text-xl text-muted-foreground">A packed agenda designed to inspire.</p>
            </div>
            <div className="space-y-6">
              {AGENDA.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-background rounded-2xl p-6 shadow-sm border border-border/50 flex flex-col md:flex-row gap-6 items-start md:items-center hover:shadow-md transition-shadow"
                >
                  <div className="min-w-[100px] px-4 py-2 bg-primary/10 text-primary rounded-lg text-center font-bold">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    {item.speaker && (
                      <p className="text-muted-foreground flex items-center gap-2">
                        <User className="w-4 h-4" /> {item.speaker}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* --- FAQ Section --- */}
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-display font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-lg font-medium text-left">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
        {/* --- CTA Section --- */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-primary opacity-90" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Ready to join us?</h2>
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto">
              Secure your spot today. Tickets are selling fast!
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-10 py-8 rounded-full shadow-2xl hover:scale-105 transition-transform text-primary font-bold"
              onClick={() => setIsWizardOpen(true)}
            >
              Get Your Ticket
            </Button>
          </div>
        </section>
        <footer className="bg-background py-12 border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500" />
              <span className="font-display font-bold text-xl">Lumina</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Built with ❤️ by Aurelia | Your AI Co-founder
            </p>
            <div className="flex gap-6 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
              <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            </div>
          </div>
        </footer>
      </div>
    </AppLayout>
  );
}