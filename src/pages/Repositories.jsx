import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Repo } from "../components/Repo";
import { User } from "../components/User";

export function Repositories() {
    return (
        <div className="flex flex-col items-center bg-[#0d1117]">
            <Header />
            <div className="max-w-[80%] w-full mt-2">
                <div className="flex gap-10">
                    <User />
                    <div className="w-[80%]">
                        <div className="flex py-4 border-b border-[#3d444db3]">
                            <div className="flex-1">
                                <input className="border focus:outline-none focus:ring-0 focus:border-[#f0f6fc] text-[#f0f6fc] font-light px-3 py-1.25 w-full h-full bg-[#0d1117] appearance-none border-[#3d444d] rounded-md" type="text" placeholder="Find a repository..." />
                            </div>
                            <div>
                                <button className="py-1.25 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-md">Type</button>
                                <button className="py-1.25 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-md">Language</button>
                                <button className="py-1.25 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-md">Sort</button>
                            </div>
                            <div>
                                <button className="bg-[#238636] cursor-pointer hover:bg-[#29903b] transition-colors duration-100 ease-in-out py-1.25 px-4 text-sm font-medium text-[#f0f6fc] rounded-md">New</button>
                            </div>
                        </div>
                        <div>
                            <Repo />
                            <Repo />
                            <Repo />
                            <Repo />
                            <Repo />
                            <Repo />
                            <Repo />
                            <Repo />
                            <Repo />
                            <Repo />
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