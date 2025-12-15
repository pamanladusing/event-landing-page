"use client";
import { eventConfig } from "@/data/config";
import { CheckCircle2 } from "lucide-react";

export function EventDetails() {
    return (
        <section className="py-24 bg-black/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">What You Will Experince</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {eventConfig.features.map((feature, idx) => (
                        <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
                            <CheckCircle2 className="w-10 h-10 text-purple-500 mb-4" />
                            <h3 className="font-semibold text-lg">{feature}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
