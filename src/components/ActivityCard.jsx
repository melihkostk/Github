export function ActivityCard({ avatar, author, index, length, type }) {
    return (
        <div className={`py-2 px-3 border border-[#3d444d] ${index === 0 ? "rounded-t-md" : ""} ${index === length - 1 ? "rounded-b-md" : ""}`}>
            <div className="text-sm text-[#f0f6fc] font-medium mb-1">Package card content taken from props</div>
            <div className="flex items-center">
                <div className="text-xs hover:underline font-medium cursor-pointer text-[#f0f6fc] flex items-center">
                    <img className="mr-2 w-5 h-5 rounded-full" src={avatar} alt="" />
                    {author}
                </div>
                <div>
                    {type}
                </div>
            </div>
        </div>
    )
}