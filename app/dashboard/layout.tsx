import Sidebar from "@/components/usages/Sidebar";

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 ml-[80px] pt-16 px-6 pb-6 flex justify-center">
                <div className="w-full max-w-[1400px]">
                    {children}
                </div>
            </div>
        </div>
    );
}