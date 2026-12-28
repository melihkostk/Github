export function ListMenu({ setListShown }) {
    return (
        <div className="bg-[#010409] z-30 rounded-xl border border-[#3d444db3] w-80 min-w-48 absolute top-8 right-0">
            <div className="px-2 pt-2 flex gap-2 items-center justify-between">
                <div className="text-sm text-[#f0f6fc] font-medium flex-1 py-1.5 pl-2">Lists</div>
                <button onClick={() => setListShown(false)} className="w-8 h-8 rounded-md text-[#9198a1] hover:text-white transition-colors duration-300 ease-in-out cursor-pointer bg-[#262c36] flex items-center justify-center">
                    <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="currentColor" className="octicon octicon-x"><path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z" /></svg>
                </button>
            </div>
            <div className="p-2">
                <div className="px-2 py-1.5 text-sm text-[#f0f6fc] flex items-center hover:bg-[#656c7633] rounded-md cursor-pointer">
                    <div className="w-4 h-4 rounded-md bg-[#0d1117] border border-[#3d444d] mr-2"></div>
                    <span data-view-component="true" class="ActionListItem-label">
                        🔮 Future ideas
                    </span>
                </div>
                <div className="px-2 py-1.5 text-sm text-[#f0f6fc] flex items-center hover:bg-[#656c7633] rounded-md cursor-pointer">
                    <div className="w-4 h-4 rounded-md bg-[#0d1117] border border-[#3d444d] mr-2"></div>
                    <span data-view-component="true" class="ActionListItem-label">
                        🚀 My stack
                    </span>
                </div>
                <div className="px-2 py-1.5 text-sm text-[#f0f6fc] flex items-center hover:bg-[#656c7633] rounded-md cursor-pointer">
                    <div className="w-4 h-4 rounded-md bg-[#0d1117] border border-[#3d444d] mr-2"></div>
                    <span>
                        ✨ Inspiration
                    </span>
                </div>
            </div>
            <div className="px-4 pb-4">
                <button className="w-full text-sm h-7.5 text-white font-semibold cursor-pointer bg-[#238636] rounded-md">+ Create list</button>
            </div>
        </div>
    )
}