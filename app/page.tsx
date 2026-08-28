import {Metadata} from "next";
import Header_Landing from "@/components/landing/Header_Landing";
import {KovaneLogo} from "@/components/usages/KovaneLogo";
// import {CurrentYear} from '@/components/landing/Currentyear'
// New V2 Components
import {HeroSection_V2} from "@/components/landing/HeroSection_V2";
import {SpeechToTextSection} from "@/components/landing/SpeechToTextSection";
import {FeatureEngineSection} from "@/components/landing/FeatureEngineSection";
import {MultiAccountSection} from "@/components/landing/MultiAccountSection";
import {AutomationSection} from "@/components/landing/AutomationSection";
import {SafeguardSection} from "@/components/landing/SafeguardSection";
import {IntegrationSection} from "@/components/landing/IntegrationSection";
import {GradingSection} from "@/components/landing/GradingSection";
import {VisionSection} from "@/components/landing/VisionSection";
import {FAQSection} from "@/components/landing/FAQSection";
import {AboutSection} from "@/components/landing/AboutSection";
import {ContactSection} from "@/components/landing/ContactSection";


export const metadata: Metadata = {
    title: "Kovane | Stop Blowing Prop Firm Challenges",
    description: "KOVANE automatically syncs your trades, tracks your risk metrics in real time, and forces you to stick to your edge across every account you manage.",
};


export default function LandingPage() {
    return (
        <div className="bg-[#050709] min-h-screen text-[#f4f7f9] font-body selection:bg-[#3fd6e0]/30 selection:text-white">
            <Header_Landing/>

            <main>
                <HeroSection_V2 />
                <FeatureEngineSection />
                <SpeechToTextSection />
                <MultiAccountSection />
                <AutomationSection />
                <SafeguardSection />
                <IntegrationSection />
                <GradingSection />
                <VisionSection />
                <FAQSection />
                <AboutSection />
                <ContactSection />
            </main>

            <footer className="py-12 bg-[#050709] text-center">
                <div className="container mx-auto px-6 flex flex-col items-center">
                    <KovaneLogo className="w-8 h-12 mb-6 opacity-60" />
                    <p className="text-[#f4f7f9]/35 text-sm">
                        {/*&copy; {CurrentYear} Kovane. All rights reserved.*/}
                    </p>
                </div>
            </footer>
        </div>
    );

}