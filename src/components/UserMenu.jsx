import { Link } from "react-router"
import { ContributorsCard } from "./ContributorsCard"
import { useEffect, useState } from "react";
import { getContributors } from "../services/profile";

export function UserMenu({ name, userShown }) {

    const [contributors, setContributors] = useState([]);

    useEffect(() => {
        getContributors(name).then(setContributors);
    }, [name])

    const [q, setQ] = useState("");

    return (
        <div className={`absolute bg-[#010409] ${userShown ? "visible" : "invisible"} rounded-md top-10 right-0 border border-[#3d444d] min-w-48 w-80`}>
            <div className="p-2">
                <input value={q} onChange={(e) => setQ(e.target.value)} className="bg-[#0d1117] w-full min-h-8 rounded-md text-[#f0f6fc] placeholder:text-sm placeholder:text-[#9198a1] px-2 py-px border border-[#3d444d]" type="text" placeholder="Find a user..." />
            </div>
            <div className="py-2 border-y border-[#3d444d]">
                {q.length > 0 && <div className="text-sm text-[#f0f6fc] py-1.5 px-2">
                    Filter on author {q}
                </div>}
                {contributors?.filter(item => item?.login?.toLowerCase().includes(q.toLowerCase())).map(item => (
                    <div className="px-2 py-1.5" key={item.id}>
                        <ContributorsCard name={item?.login} avatar={item?.avatar_url} />
                    </div>
                ))}
            </div>
            <div className="py-4 px-2 text-center">
                <Link to={`/melihkostk/${name}/commits/main`} className="h-max text-[#4493f8] text-sm font-medium underline hover:no-underline">View commits for all users</Link>
            </div>
        </div>
    )
}