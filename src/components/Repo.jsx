import { Link } from "react-router"

export function Repo({ name, language, star }) {
    return (
        <div className="py-6 border-b border-[#3d444db3] flex justify-between">
            <div>
                <h3>
                    <Link to={`/melihkostk/${name}`} className="text-[#4493f8] text-xl cursor-pointer font-medium hover:underline transition-all duration-300 ease-in-out">
                        {name}
                    </Link>
                    <span className="text-[#9198a1] border border-[#3d444d] px-1.5 rounded-full text-xs ml-1">
                        Public
                    </span>
                </h3>
                <div className="flex gap-4 mt-2">
                    <div className="flex items-center gap-0.5">
                        <div className="bg-[#663399] w-3 h-3 rounded-full"></div>
                        <span className="text-[#9198a1] text-xs">
                            {language}
                        </span>
                    </div>
                    <p className="text-[#9198a1] text-xs">Updated 17 hours ago</p>
                </div>
            </div>
            <div>
                <div className="flex items-center">
                    <button className="py-1.25 flex items-center text-xs cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-l-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={star > 0 ? "#e3b341" : "none"} stroke={star > 0 ? "#e3b341" : "#9198a1"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide mr-2 lucide-star preview-icon"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></svg>
                        {star > 0 ? "Starred" : "Star"}
                    </button>
                    <button className="py-1.25 flex items-center justify-center w-8.5 cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-r-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9198a1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                </div>
            </div>
        </div>
    )
}