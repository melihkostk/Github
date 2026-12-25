import { useEffect, useState } from "react";
import { BranchCard } from "../components/BranchCard";
import { BranchSidebar } from "../components/BranchSidebar";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { useParams } from "react-router";
import { getBranches } from "../services/profile";

export function Branches() {

    const { name } = useParams();

    const [branches, setBranches] = useState([]);

    useEffect(() => {
        getBranches(name).then(setBranches);
    }, [name])

    const [q, setQ] = useState("");

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header />
            <div className="w-full">
                <div className="flex">
                    <BranchSidebar />
                    <div className="flex-1 flex flex-col items-center border-b border-[#3d444d]">
                        <div className="w-full max-w-7xl flex justify-between items-center pt-6 px-6">
                            <h1 className="text-xl text-[#f0f6fc] font-medium">Branches</h1>
                            <button className="text-sm text-white font-medium rounded-md bg-[#238636] h-8 cursor-pointer px-3 hover:bg-[#29903b] transition-colors duration-300 ease-in-out">New branch</button>
                        </div>
                        <div className="w-full max-w-7xl px-6 pt-2 pb-6">
                            <div className="mb-4">
                                <input value={q} onChange={(e) => setQ(e.target.value)} className="w-full text-[#f0f6fc] border text-sm px-3 border-[#3d444d] h-8 rounded-md" type="text" placeholder="Search branches..." />
                            </div>
                            <div>
                                <h2 className="text-sm text-[#f0f6fc] font-medium">Default</h2>
                                <table className="w-full mt-2 border border-[#3d444d]">
                                    <thead>
                                        <tr className="text-xs text-[#9198a1] font-normal border border-[#3d444d] bg-[#0d1117]">
                                            <th className="py-2 pl-4 pr-3 bg-[#151b23] rounded-tl-md text-start">Branch</th>
                                            <th className="py-2 px-3 bg-[#151b23] text-start">Updated</th>
                                            <th className="py-2 px-3 bg-[#151b23] text-start">Check status</th>
                                            <th className="py-2 px-3 bg-[#151b23] text-start">Behind | Ahead</th>
                                            <th className="py-2 pl-3 pr-4 bg-[#151b23] text-start">Pull request</th>
                                            <th className="py-2 px-3 bg-[#151b23] text-start"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {branches.filter(item => item.name.toLowerCase().includes(q.toLowerCase())).map(item => (
                                            <BranchCard key={item.commit.sha} name={item.name} />
                                        ))}
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full">
                <Footer />
            </div>
        </div>
    )
}