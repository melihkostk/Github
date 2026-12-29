import { useState } from "react"
import { Link } from "react-router"

export function BranchMenu({ branches, setBranchShown }) {

    const [q, setQ] = useState("");

    return (
        <div className="absolute w-full bg-black rounded-md py-2 z-10 border border-[#3d444d]">
            <div className="pb-2 border-b border-[#3d444d]">
                <div className="px-2 pb-2 flex items-center justify-between">
                    <p className="text-sm text-[#f0f6fc] font-medium">Switch branches/tags</p>
                    <button onClick={() => setBranchShown(false)} className="w-7.5 h-7.5 rounded-md cursor-pointer flex items-center justify-center hover:bg-[#656c7633] transition-colors duration-300 ease-in-out">
                        <svg
                            data-component="Octicon"
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-x"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#9198a1"
                            style={{ verticalAlign: "text-bottom" }}
                        >
                            <path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z" />
                        </svg>
                    </button>
                </div>
                <div className="px-2">
                    <input value={q} onChange={(e) => setQ(e.target.value)} className="w-full px-2 bg-[#0d1117] text-sm text-[#f0f6fc] min-h-8 border border-[#3d444d] rounded-md" type="text" placeholder="Find a branch..." />
                </div>
            </div>
            <div className="border-b border-[#3d444d] p-2">
                {branches.filter(item => item.name.toLowerCase().includes(q.toLowerCase())).map(item => (
                    <div className="px-2 py-1.5 flex justify-between items-center hover:bg-[#0d1117] cursor-pointer rounded-md transition-colors duration-300 ease-in-out" key={item?.commit?.sha}>
                        <div className="flex items-center">
                            <span className="mr-2">
                                <svg
                                    data-component="Octicon"
                                    data-icon-visibility="visible"
                                    aria-hidden="true"
                                    focusable="false"
                                    className="octicon octicon-check RefItem-module_IzgH2W_ItemIcon"
                                    viewBox="0 0 16 16"
                                    width="16"
                                    height="16"
                                    fill="#9198a1"
                                    style={{ verticalAlign: "text-bottom" }}
                                >
                                    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                                </svg>
                            </span>
                            <span className="text-sm font-normal text-[#f0f6fc]">
                                {item?.name}
                            </span>
                        </div>
                        <div className="text-xs text-[#f0f6fc] font-medium rounded-full px-1.5 border border-[#3d444d]">
                            default
                        </div>
                    </div>
                ))}
            </div>
            <div className="mx-2 mt-2">
                <Link className="text-sm block w-full px-2 rounded-md py-1.5 text-[#f0f6fc] hover:bg-[#0d1117] cursor-pointer transition-colors duration-300 ease-in-out">View all branches</Link>
            </div>
        </div>
    )
}