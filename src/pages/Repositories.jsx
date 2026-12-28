import { useEffect, useState } from "react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Repo } from "../components/Repo";
import { User } from "../components/User";
import { getRepo } from "../services/profile";
import { LanguagesMenu } from "../components/LanguagesMenu";
import { TypeMenu } from "../components/TypeMenu";
import { SortMenu } from "../components/SortMenu";
import { useSearchParams } from "react-router";

export function Repositories() {

    const [repos, setRepos] = useState([]);

    useEffect(() => {
        getRepo("melihkostk").then(setRepos)
    }, [])

    const [q, setQ] = useState("");

    const [languagesShown, setLanguagesShown] = useState(false);
    const [typeMenuShown, setTypeMenuShown] = useState(false);
    const [sortMenuShown, setSortMenuShown] = useState(false);

    const [searchParams] = useSearchParams();
    const language = searchParams.get("language")
    

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header repos={repos} />
            <div className="max-w-[80%] w-full mt-2">
                <div className="flex gap-10">
                    <User />
                    <div className="w-[80%]">
                        <div className="flex py-4 gap-2 items-center border-b border-[#3d444db3]">
                            <div className="flex-1 mr-2">
                                <input value={q} onChange={(e) => setQ(e.target.value)} className="border focus:outline-none focus:ring-0 focus:border-[#f0f6fc] text-[#f0f6fc] font-light px-3 py-1.25 w-full h-full bg-[#0d1117] appearance-none border-[#3d444d] rounded-md" type="text" placeholder="Find a repository..." />
                            </div>
                            <div className="flex gap-2">
                                <div className="relative">
                                    <button onClick={() => setTypeMenuShown(prev => !prev)} className="py-1.25 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-md">Type</button>
                                    <TypeMenu typeMenuShown={typeMenuShown} setTypeMenuShown={setTypeMenuShown} />
                                </div>
                                <div className="relative">
                                    <button onClick={() => setLanguagesShown(prev => !prev)} className="py-1.25 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-md">Language</button>
                                    <LanguagesMenu setLanguagesShown={setLanguagesShown} languagesShown={languagesShown} repos={repos} />
                                </div>
                                <div className="relative">
                                    <button onClick={() => setSortMenuShown(prev => !prev)} className="py-1.25 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-md">Sort</button>
                                    <SortMenu sortMenuShown={sortMenuShown} setSortMenuShown={setSortMenuShown} />
                                </div>
                            </div>
                            <div>
                                <button className="bg-[#238636] min-h-8 cursor-pointer hover:bg-[#29903b] transition-colors duration-100 ease-in-out py-1.25 px-4 text-sm font-semibold text-[#f0f6fc] rounded-md">New</button>
                            </div>
                        </div>
                        <div>
                            {repos.filter(item => !language || item.language === language).map(item => (
                                <Repo
                                    key={item?.id}
                                    name={item?.name}
                                    language={item?.language}
                                    star={item?.stargazers_count}
                                    updated={item.updated_at}
                                />
                            ))}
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