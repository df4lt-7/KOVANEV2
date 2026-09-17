import { Suspense } from "react";
import Sidebar from "@/components/usages/Sidebar";

export default function MenuLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#0A0B0D] text-white">
            <Suspense fallback={<div className="w-0 md:w-20" />}>
                <Sidebar />
            </Suspense>
            <div className="flex-1 ml-0 md:ml-[80px] pt-16 md:pt-12 px-3 sm:px-6 pb-24 md:pb-8 flex justify-center w-full min-w-0">
                <div className="w-full max-w-[1400px] min-w-0">
                    <Suspense fallback={<div className="text-text-muted p-8">Loading...</div>}>
                        {children}
                    </Suspense>
                </div>
            </div>
        </div>

    );
}
