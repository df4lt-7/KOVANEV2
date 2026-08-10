import {Metadata} from "next";
import Header_Landing from "@/components/landing/Header_Landing";
import {HeroSection} from "@/components/landing/HeroSection";
import {DashboardPreviewSection} from "@/components/landing/DashboardPreviewSection";
import {ProblemSection} from "@/components/landing/ProblemSection";
import {ValueStackSection} from "@/components/landing/ValueStackSection";
import {TestimonialSection} from "@/components/landing/TestimonialSection";
import {PricingSection} from "@/components/landing/PricingSection";
import {KovaneLogo} from "@/components/KovaneLogo";


export const metadata: Metadata = {
    title: "Kovane | Stop failing prop-firm challenges",
    description: "Kovane is an automated account-intelligence platform for retail prop-firm traders. There's no field to fake.",
};

export default function LandingPage() {
    return (
        <div className="bg-[#050709] min-h-screen text-[#f4f7f9] font-body selection:bg-[#3fd6e0]/30 selection:text-white">

            <Header_Landing/>
            <main>
                <HeroSection />
                <DashboardPreviewSection />
                <ProblemSection />
                <ValueStackSection />
                <TestimonialSection />
                <PricingSection />
            </main>
            
            <footer className="py-12 border-t border-[#f4f7f9]/[0.05] bg-[#050709] text-center">
                <div className="container mx-auto px-6 flex flex-col items-center">
                    <KovaneLogo className="w-8 h-12 mb-6 opacity-60" />
                    <p className="text-[#f4f7f9]/35 text-sm">
                        &copy; {new Date().getFullYear()} Kovane. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}