import { useEffect, useState } from "react"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { User } from "../components/User"
import { getLiked } from "../services/profile"
import { Repo } from "../components/Repo"
import { useSearchParams } from "react-router"
import { TypeMenu } from "../components/TypeMenu"
import { LanguagesMenu } from "../components/LanguagesMenu"
import { SortMenu } from "../components/SortMenu"

export function Stars() {

    const [liked, setLiked] = useState([]);

    useEffect(() => {
        getLiked("melihkostk").then(setLiked);
    }, [])

    const [q, setQ] = useState("");

    const [searchParams] = useSearchParams();
    const param = searchParams.get("q");

    const [typeMenuShown, setTypeMenuShown] = useState(false);

    const [languagesShown, setLanguagesShown] = useState(false);

    const [sortMenuShown, setSortMenuShown] = useState(false);

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header page="projects" />
            <div className="max-w-[80%] w-full mt-2">
                <div className="flex gap-10">
                    <User />
                    <div className="w-[80%]">
                        <div className="flex justify-between my-4">
                            <h2 className="text-xl text-[#f0f6fc] font-light">Lists <span className="text-[#9198a1]">(0)</span></h2>
                            <div className="flex">
                                <button className="bg-[#212830] mr-2 flex items-center rounded-md px-3 text-sm text-white h-8 font-medium border border-[#3d444d]">
                                    <span>Sort</span>
                                    <span className="ml-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6" /></svg>
                                    </span>
                                </button>
                                <button className="bg-[#238636] rounded-md px-3 text-sm text-white h-8 font-medium">
                                    <span>Create list</span>
                                </button>
                            </div>
                        </div>
                        <div className="py-20 px-10 border border-[#3d444d] rounded-md flex flex-col items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9198a1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide mb-2 lucide-star preview-icon"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></svg>
                            <h2 className="text-center mb-1 text-[#f0f6fc] text-xl font-medium">Create your first list</h2>
                            <div className="flex mt-4 text-sm text-[#f0f6fc] font-normal">
                                <span>Lists make it easier to organize and curate repositories that you have starred.</span>
                                <button className="text-[#4493f8] cursor-pointer hover:underline">Create your first list.</button>
                            </div>
                        </div>
                        <div className="mt-8">
                            <h2 className="text-xl text-[#f0f6fc] font-light">Stars</h2>
                            <div className="flex justify-between items-center mt-4">
                                <form method="get" action={`/stars?q=${q}`} className="flex flex-1 gap-2">
                                    <input name="q" value={q} onChange={(e) => setQ(e.target.value)} className="flex-1 border text-sm text-[#9198a1] pt-1.25 pr-2 pb-1.25 pl-8 border-[#3d444d] rounded-md" type="text" placeholder="Search stars" />
                                    <button className="bg-[#212830] cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out mr-2 flex items-center rounded-md px-3 text-sm text-white h-8 font-medium border border-[#3d444d]">Search</button>
                                </form>
                                <div className="flex flex-1 justify-end">
                                    <div className="relative">
                                        <button onClick={() => setTypeMenuShown(prev => !prev)} className="bg-[#212830] hover:bg-[#262c36] transition-colors duration-100 ease-in-out cursor-pointer flex items-center rounded-md px-3 text-sm text-white h-8 font-medium border border-[#3d444d]">
                                            Type: All
                                        </button>
                                        <TypeMenu setTypeMenuShown={setTypeMenuShown} typeMenuShown={typeMenuShown} />
                                    </div>
                                    <div className="relative ml-2">
                                        <button onClick={() => setLanguagesShown(prev => !prev)} className="py-1.25 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-md">Language</button>
                                        <LanguagesMenu setLanguagesShown={setLanguagesShown} languagesShown={languagesShown} liked={liked} />
                                    </div>
                                    <div className="relative">
                                        <button onClick={() => setSortMenuShown(prev => !prev)} className="bg-[#212830] hover:bg-[#262c36] transition-colors duration-100 ease-in-out  cursor-pointer ml-2 flex items-center rounded-md px-3 text-sm text-white h-8 font-medium border border-[#3d444d]">
                                            Sort by: Recently starred
                                        </button>
                                        <SortMenu sortMenuShown={sortMenuShown} setSortMenuShown={setSortMenuShown} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {liked?.length > 0 ?
                            <div>
                                {liked?.filter(item => !param || item.name.toLowerCase().includes(param.toLowerCase())).map(item => (
                                    <Repo
                                        key={item?.id}
                                        name={item?.name}
                                        language={item?.language}
                                        star={item?.stargazers_count}
                                    />
                                ))}
                            </div>
                            :
                            <div className="p-8 mt-8 flex flex-col items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9198a1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide mb-2 lucide-star preview-icon"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></svg>
                                <h3 className="text-xl mb-2 text-[#f0f6fc] font-medium">You don’t have any starred repositories yet.</h3>
                                <p className="mb-2.5 text-sm text-[#9198a1]">As you <a className="text-[#4493f8] underline cursor-pointer">explore GitHub</a>, star repositories to save them for later and they’ll show up here.</p>
                            </div>
                        }
                    </div>
                </div>
            </div>
            <div className="max-w-[80%] w-full">
                <Footer />
            </div>
        </div>
    )
}