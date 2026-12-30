import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ContributorsCard } from "../components/ContributorsCard";
import { getStargazers } from "../services/profile";


export function Stargazers() {

    const { name } = useParams()

    const [stargazers, setStargazers] = useState([]);

    useEffect(() => {
        getStargazers(name).then(setStargazers);
    }, [name])

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header name={name} />
            <div className="max-w-[80%] w-full py-4 border-b border-[#3d444d] mb-4">
                <div>
                    <h1 className="text-2xl mt-2 text-[#f0f6fc]">Stargazers</h1>
                </div>
            </div>
            <div className="max-w-[80%] w-full">
                {stargazers.map(item => (
                    <ContributorsCard
                        key={item.id}
                        name={item.login}
                        avatar={item.avatar_url}
                        page="watchers"
                    />
                ))}
            </div>
            <div className="max-w-[80%] w-full">
                <Footer />
            </div>
        </div>
    )
}