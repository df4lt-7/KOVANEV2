import { Suspense } from "react";
import Sidebar from "@/components/usages/Sidebar";

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <Suspense fallback={<div className="w-20" />}>
                <Sidebar />
            </Suspense>
            <div className="flex-1 ml-[80px] pt-16 px-6 pb-6 flex justify-center">
                <div className="w-full max-w-[1400px]">
                    <Suspense fallback={<div className="text-text-muted p-8">Loading...</div>}>
                        {children}
                    </Suspense>
                </div>
            </div>
        </div>
    );
}