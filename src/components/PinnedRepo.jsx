export function PinnedRepo(){
    return(
        <div className="p-4 border border-[#3d444d] rounded-md flex flex-col gap-2 w-[49%]">
            <div className="flex">
                <div className="flex items-center gap-2">
                    <a className="text-[#4493f8] cursor-pointer text-sm font-medium hover:underline">Portfoy</a>
                    <div className="text-[#9198a1] border border-[#3d444d] rounded-full text-xs font-medium px-1 py-[0.12em]">Public</div>
                </div>
            </div>
            <span className="flex items-center gap-1 mt-2">
                <div className="w-3 h-3 rounded-full bg-[#e34c26]"></div>
                <span className="text-[#9198a1] text-xs">HTML</span>
            </span>
        </div>
    )
}