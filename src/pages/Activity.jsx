import { useParams } from "react-router"
import { Header } from "../components/Header"
import { ActivityCard } from "../components/ActivityCard";
import { useEffect, useState } from "react";
import { getActivity } from "../services/profile";
import { Footer } from "../components/Footer";

export function Activity() {

    const { name } = useParams();

    const [activity, setActivity] = useState([]);

    useEffect(() => {
        getActivity(name).then(setActivity);
    }, [name])

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header name={name} />
            <div className="max-w-[80%] w-full py-4 border-b border-[#3d444d] mb-4">
                <div>
                    <h1 className="text-xl mt-2 text-[#f0f6fc]">Activity</h1>
                </div>
            </div>
            <div className="max-w-[80%] w-full">
                <div className="flex items-center justify-between">
                    <div className="flex gap-2 items-center">
                        <button className="text-sm text-[#f0f6fc] font-medium rounded-md px-3 h-8 border border-[#3d444d] bg-[#212830] hover:bg-[#262c36] cursor-pointer">
                            All branches
                        </button>
                        <button className="text-sm text-[#f0f6fc] font-medium rounded-md px-3 h-8 border border-[#3d444d] bg-[#212830] hover:bg-[#262c36] cursor-pointer">
                            All activity
                        </button>
                        <button className="text-sm text-[#f0f6fc] font-medium rounded-md px-3 h-8 border border-[#3d444d] bg-[#212830] hover:bg-[#262c36] cursor-pointer">
                            All users
                        </button>
                        <button className="text-sm text-[#f0f6fc] font-medium rounded-md px-3 h-8 border border-[#3d444d] bg-[#212830] hover:bg-[#262c36] cursor-pointer">
                            All time
                        </button>
                    </div>
                    <div>
                        <p className="text-sm text-[#9198a1] hover:text-[#4493f8] cursor-pointer">Showing most recent first</p>
                    </div>
                </div>
                <div className="mt-4">
                    {activity?.map((item, index) => (
                        <ActivityCard
                            key={item.id}
                            avatar={item.actor.avatar_url}
                            author={item.actor.login}
                            type={item.type}
                            index={index}
                            length={activity.length}
                        />
                    ))}
                </div>
            </div>
            <div className="max-w-[80%] w-full mt-6">
                <div>
                    <a className="text-sm text-[#4493f8] hover:underline cursor-pointer" href="">Share feedback about this page</a>
                </div>
                <div className="flex justify-center">
                    <button>
                        Previous
                    </button>
                    <button>
                        Next
                    </button>
                </div>
            </div>
            <div className="max-w-[80%] w-full">
                <Footer />
            </div>
        </div>
    )
}