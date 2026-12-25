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
                            {branches.filter(item => item.name.toLowerCase().includes(q.toLowerCase())).length > 0 ? <div>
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
                            </div> : <div className="p-4 rounded-md border border-[#3d444d] flex flex-col items-center">
                                <span className="mb-2">
                                    <svg
                                        aria-hidden="true"
                                        focusable="false"
                                        className="octicon octicon-git-branch"
                                        viewBox="0 0 24 24"
                                        width="32"
                                        height="32"
                                        fill="#9198a1"
                                        display="inline-block"
                                        overflow="visible"
                                        style={{ verticalAlign: "text-bottom" }}
                                    >
                                        <path d="M15 4.75a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0ZM2.5 19.25a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0Zm0-14.5a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0ZM5.75 6.5a1.75 1.75 0 1 0-.001-3.501A1.75 1.75 0 0 0 5.75 6.5Zm0 14.5a1.75 1.75 0 1 0-.001-3.501A1.75 1.75 0 0 0 5.75 21Zm12.5-14.5a1.75 1.75 0 1 0-.001-3.501A1.75 1.75 0 0 0 18.25 6.5Z" />
                                        <path d="M5.75 16.75A.75.75 0 0 1 5 16V8a.75.75 0 0 1 1.5 0v8a.75.75 0 0 1-.75.75Z" />
                                        <path d="M17.5 8.75v-1H19v1a3.75 3.75 0 0 1-3.75 3.75h-7a1.75 1.75 0 0 0-1.75 1.75H5A3.25 3.25 0 0 1 8.25 11h7a2.25 2.25 0 0 0 2.25-2.25Z" />
                                    </svg>
                                </span>
                                <h2 className="mb-1 text-[#f0f6fc] text-base font-medium">No branches</h2>
                                <p className="text-[#9198a1] text-sm">No branches match the search</p>
                            </div>}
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