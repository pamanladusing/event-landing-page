"use client";
import { Button } from "@/components/ui/button";
import { eventConfig } from "@/data/config";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute inset-0 bg-background">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                >
                    <div className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-purple-300">
                        Workshop Event
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                        {eventConfig.title}
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-lg">
                        {eventConfig.description}
                    </p>

                    <div className="flex flex-col gap-4 py-4">
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <Calendar className="w-5 h-5 text-purple-400" />
                            <span>{eventConfig.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <Clock className="w-5 h-5 text-purple-400" />
                            <span>{eventConfig.time}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <MapPin className="w-5 h-5 text-purple-400" />
                            <span>{eventConfig.location}</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link href={eventConfig.googleFormUrl} target="_blank">
                            <Button size="lg" className="w-full sm:w-auto text-base">
                                {eventConfig.ctaText}
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative group"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                    <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                        {/* Use an actual img tag instead of Next/Image for external generic URLs to avoid config hassle for now, unless configured */}
                        <img
                            src={eventConfig.flyerImage}
                            alt="Event Flyer"
                            className="object-cover w-full h-full"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
