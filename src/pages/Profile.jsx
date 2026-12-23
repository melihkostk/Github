import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { PinnedRepo } from "../components/PinnedRepo";
import { User } from "../components/User";

export function Profile() {
    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header />
            <div className="max-w-[80%] w-full mt-2">
                <div className="flex gap-10">
                    <User />
                    <div className="w-[80%]">
                        <div className="flex justify-between items-center">
                            <h2 className="text-base text-[#F0F6FC] font-medium mb-2">Pinned</h2>
                            <p className="text-[#4493f8] text-xs hover:underline cursor-pointer">Customize your pins</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <PinnedRepo />
                            <PinnedRepo />
                            <PinnedRepo />
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-[80%] w-full">
                <Footer />
            </div>
        </div>
    )
}