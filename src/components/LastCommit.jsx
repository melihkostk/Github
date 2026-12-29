export function LastCommit({ message, author, avatar }) {
    return (
        <div className=" bg-black rounded-md border border-[#3d444db3] absolute top-6 left-0">
            <div className="text-[#f0f6fc] font-medium p-4">
                <pre>
                    <code>{message}</code>
                </pre>
            </div>
            <div className="border-t border-[#3d444db3] text-sm font-medium p-4 text-[#f0f6fc]">
                <div className="flex items-center gap-1">
                    <img className="w-4 h-4 rounded-full" src={avatar} alt="" />
                    <p>{author}</p>
                    <p></p>
                </div>
            </div>
        </div>
    )
}