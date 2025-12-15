import { Button } from "@/components/ui/button";
import { eventConfig } from "@/data/config";
import Link from "next/link";

export function Navbar() {
    return (
        <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="text-xl font-bold tracking-tighter text-white">
                    {eventConfig.title}
                </div>
                <div className="flex items-center gap-4">
                    <Link href={eventConfig.googleFormUrl} target="_blank">
                        <Button size="sm" className="hidden sm:flex">
                            {eventConfig.ctaText}
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
