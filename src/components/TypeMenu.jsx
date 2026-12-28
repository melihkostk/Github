export function TypeMenu({ typeMenuShown, setTypeMenuShown }) {
    return (
        <div className={`${typeMenuShown ? "visible" : "invisible"} rounded-md bg-black absolute border border-[#3d444d] w-75 right-0 top-10`}>
            <div className="border-b border-[#3d444d] flex items-center w-full justify-between pl-4 pt-1.75 pb-1.75 pr-1.75">
                <p className="text-xs text-[#f0f6fc] font-medium">Select type</p>
                <button onClick={() => setTypeMenuShown(false)} className="p-2 cursor-pointer text-[#9198a1] hover:text-[#f0f6fc]">
                    <svg aria-label="Close menu" role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor" className="octicon octicon-x"><path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z" /></svg>
                </button>
            </div>
            <div className="text-xs text-[#f0f6fc]">
                <button className="block cursor-pointer hover:bg-[#656c7633] px-4 py-1.75 border-b border-[#3d444d] w-full text-start">All</button>
                <button className="block cursor-pointer hover:bg-[#656c7633] px-4 py-1.75 border-b border-[#3d444d] w-full text-start">Sources</button>
                <button className="block cursor-pointer hover:bg-[#656c7633] px-4 py-1.75 border-b border-[#3d444d] w-full text-start">Forks</button>
                <button className="block cursor-pointer hover:bg-[#656c7633] px-4 py-1.75 border-b border-[#3d444d] w-full text-start">Archived</button>
                <button className="block cursor-pointer hover:bg-[#656c7633] px-4 py-1.75 border-b border-[#3d444d] w-full text-start">Can be sponsored</button>
                <button className="block cursor-pointer hover:bg-[#656c7633] px-4 py-1.75 border-b border-[#3d444d] w-full text-start">Mirrors</button>
                <button className="block cursor-pointer hover:bg-[#656c7633] px-4 py-1.75 w-full text-start">Templates</button>
            </div>
        </div>
    )
}