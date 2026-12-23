export function User() {
    return (
        <div className="w-[20%]">
            <img className="object-cover rounded-full align-middle h-auto" src="https://avatars.githubusercontent.com/u/121607793?v=4" alt="" />
            <div>
                <div className="py-4">
                    <p className="text-2xl text-[#F0F6FC]">Melih Kostak</p>
                    <p className="text-xl text-[#9198a1]">melihkstk</p>
                </div>
                <button className="bg-[#212830] cursor-pointer hover:border-[#3d444d] hover:bg-[#262c36] transition-colors duration-300 ease-in-out rounded-md text-[#f0f6fc] w-full py-1.25 px-4 border border-[#3d444d]">Edit Profile</button>
            </div>
        </div>
    )
}