import { useState } from "react"
import { Link } from "react-router"

export function CommitCard({ message, sha, author, date, name }) {

    const [tool, setTool] = useState(false)
    const [copy, setCopy] = useState(false);
    const [browser, setBrowser] = useState(false);

    return (
        <div className="border border-[#3d444db3] hover:bg-[#151b23] transition-colors duration-300 ease-in-out rounded-md flex justify-between items-center p-3 mb-2">
            <div>
                <Link to={`/melihkostk/${name}/commits/${sha}`} className="text-[#f0f6fc] font-medium hover:underline cursor-pointer">{message}</Link>
                <div className="mt-1">
                    <p className="text-xs text-[#9198a1]">
                        {author} committed on {date.split("T")[0]}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-1">
                <div onMouseLeave={() => setTool(false)} onMouseEnter={() => setTool(true)} className="relative">
                    <Link to={`/melihkostk/${name}/commits/${sha}`} className="text-xs text-[#f0f6fc] font-medium">{sha?.substring(0, 7)}</Link>
                    {tool && <div className="absolute px-2 left-1/2 -translate-x-1/2 py-1 rounded-md text-xs bg-[#3d444d] w-max text-white">View commit details</div>}
                </div>
                <div onMouseLeave={() => setCopy(false)} onMouseEnter={() => setCopy(true)} className="relative">
                    <button className="h-7 px-2 rounded-md cursor-pointer">
                        <svg data-component="Octicon" aria-hidden="true" focusable="false" className="octicon octicon-copy" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: 'text-bottom' }}><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" />
                            <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
                        </svg>
                    </button>
                    {copy && <div className="absolute px-2 left-1/2 -translate-x-1/2 py-1 rounded-md text-xs bg-[#3d444d] w-max text-white">Copy full SHA for {sha?.substring(0, 7)}</div>}
                </div>
                <div onMouseLeave={() => setBrowser(false)} onMouseEnter={() => setBrowser(true)} className="relative">
                    <button className="h-7 px-2 rounded-md cursor-pointer">
                        <svg data-component="Octicon" aria-hidden="true" focusable="false" className="octicon octicon-code" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: 'text-bottom' }}>
                            <path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z" />
                        </svg>
                    </button>
                    {browser && <div className="absolute px-2 left-1/2 -translate-x-1/2 py-1 rounded-md text-xs bg-[#3d444d] w-max text-white">Browser repository at this point</div>}
                </div>
            </div>
        </div>
    )
}