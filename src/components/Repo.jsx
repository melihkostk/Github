import { Link } from "react-router"
import { ListMenu } from "./ListMenu"
import { useState } from "react"
import { starRepo, unstarRepo } from "../services/profile";

export function Repo({ name, language, star, updated }) {

    const color = {
        "HTML": "#E34C26",
        "CSS":"#663399",
        "JavaScript":"#F1E05A"
    }

    const [listShown, setListShown] = useState(false);

    function handleStar(){
        starRepo(name).then(data => console.log(data))
    }

    function handleUnstar(){
        unstarRepo(name).then(data => console.log(data))
    }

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
                        <div style={{ backgroundColor: color[language] }} className="w-3 h-3 rounded-full"></div>
                        <span className="text-[#9198a1] text-xs">
                            {language}
                        </span>
                    </div>
                    {star === 1 && <div className="flex items-center text-[#9198a1] text-xs hover:text-[#4493f8] transition-colors duration-300 ease-in-out cursor-pointer">
                        <svg aria-label="star" role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor" className="octicon mr-1 octicon-star"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z"/></svg>
                        {star}
                    </div>}
                    {updated && <p className="text-[#9198a1] text-xs">Updated on {updated.split("T")[0]}</p>}
                </div>
            </div>
            <div>
                <div className="flex items-center relative">
                    <button onClick={star === 1 ? handleUnstar : handleStar} className="py-1.25 flex items-center text-xs cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-l-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={star > 0 ? "#e3b341" : "none"} stroke={star > 0 ? "#e3b341" : "#9198a1"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide mr-2 lucide-star preview-icon"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></svg>
                        {star === 1 ? "Starred" : "Star"}
                    </button>
                    <button onClick={() => setListShown(prev => !prev)} className="py-1.25 flex items-center justify-center cursor-pointer hover:bg-[#262c36] transition-colors duration-100 ease-in-out px-4 text-sm font-medium border border-[#3d444d] bg-[#212830] text-[#f0f6fc] rounded-r-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9198a1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    {listShown && <ListMenu setListShown={setListShown} />}
                </div>
            </div>
        </div>
    )
}