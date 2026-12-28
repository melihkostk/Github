import { useState } from "react"
import { updateProfile } from "../services/profile";

export function User() {

    const [editShown, setEditShown] = useState(false);

    function handleEditUser(e){
        e.preventDefault();
        updateProfile(name).finally(() => setEditShown(false))
    }

    const [name, setName] = useState("");
    const [bio, setBio] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");
    const [blog, setBlog] = useState("");

    return (
        <div className="w-[20%]">
            <img className="object-cover rounded-full align-middle h-auto" src="https://avatars.githubusercontent.com/u/121607793?v=4" alt="" />
            {!editShown && <div>
                <div className="py-4">
                    <p className="text-2xl text-[#F0F6FC]">Melih Kostak</p>
                    <p className="text-xl text-[#9198a1]">melihkostk</p>
                </div>
                <button onClick={() => setEditShown(true)} className="bg-[#212830] font-medium cursor-pointer hover:border-[#3d444d] hover:bg-[#262c36] transition-colors duration-300 ease-in-out rounded-md text-[#f0f6fc] w-full py-1.25 px-4 border border-[#3d444d]">Edit Profile</button>
            </div>}
            {editShown && <div>
                <form onSubmit={handleEditUser}>
                    <div className="mb-2">
                        <label className="text-sm mb-1 block text-[#f0f6fc] font-medium">Name</label>
                        <input value={name} onChange={(e) => setName(e.target.value)} className="block text-sm text-[#f0f6fc] w-full px-3 py-1.25 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Name" />
                    </div>
                    <div>
                        <label className="text-sm mb-1 block text-[#f0f6fc] font-medium" htmlFor="">Bio</label>
                        <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="block mb-1 text-sm text-[#f0f6fc] w-full rounded-md border py-2 px-3 border-[#3d444d] bg-[#0d1117]" name="" id="" placeholder="Add a bio"></textarea>
                        <p className="text-xs mt-1 mb-0.5 text-[#9198a1]">You can <strong>@mention</strong> other users and organizations to link to them.</p>
                    </div>
                    <div className="mt-1 mb-4">
                        <label className="text-sm mb-1 block text-[#f0f6fc] font-medium" htmlFor="">Pronouns</label>
                        <select className="w-full appearance-none text-sm text-[#f0f6fc] border border-[#3d444d] bg-[#0d1117] rounded-md py-1.25 px-3" name="" id="">
                            <option className="bg-[#0d1117]" value="">Don't specify</option>
                            <option className="bg-[#0d1117]" value="">they/them</option>
                            <option className="bg-[#0d1117]" value="">she/her</option>
                            <option className="bg-[#0d1117]" value="">he/him</option>
                        </select>
                    </div>
                    <div className="flex items-center mt-2">
                        <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="#9198a1" className="octicon octicon-organization" style={{ width: "16px" }}><path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75Zm4 3A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75ZM7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75ZM7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5Z" /></svg>
                        <input value={company} onChange={(e) => setCompany(e.target.value)} className="block text-sm text-[#f0f6fc] w-full px-3 py-0.75 ml-2 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Company" />
                    </div>
                    <div className="flex items-center mt-2">
                        <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="#9198a1" className="octicon octicon-location" style={{ width: "16px" }}><path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z" /></svg>
                        <input value={location} onChange={(e) => setLocation(e.target.value)} className="block text-sm text-[#f0f6fc] w-full px-3 py-0.75 ml-2 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Location" />
                    </div>
                    <div className="flex items-center mt-2">
                        <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="#9198a1" className="octicon octicon-link" style={{ width: "16px" }}><path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" /></svg>
                        <input value={blog} onChange={(e) => setBlog(e.target.value)} className="block text-sm text-[#f0f6fc] w-full px-3 py-0.75 ml-2 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Website" />
                    </div>
                    <div className="mt-2 mb-4">
                        <label className="text-sm text-[#f0f6fc] font-medium block mb-1" htmlFor="">Social accounts</label>
                        <div className="flex items-center mt-2">
                            <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="#9198a1" className="octicon octicon-link" style={{ width: "16px" }}><path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" /></svg>
                            <input className="block text-sm text-[#f0f6fc] w-full px-3 py-0.75 ml-2 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Link to social profile 1" />
                        </div>
                        <div className="flex items-center mt-2">
                            <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="#9198a1" className="octicon octicon-link" style={{ width: "16px" }}><path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" /></svg>
                            <input className="block text-sm text-[#f0f6fc] w-full px-3 py-0.75 ml-2 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Link to social profile 2" />
                        </div>
                        <div className="flex items-center mt-2">
                            <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="#9198a1" className="octicon octicon-link" style={{ width: "16px" }}><path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" /></svg>
                            <input className="block text-sm text-[#f0f6fc] w-full px-3 py-0.75 ml-2 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Link to social profile 3" />
                        </div>
                        <div className="flex items-center mt-2">
                            <svg aria-hidden="true" height="16" width="16" viewBox="0 0 16 16" fill="#9198a1" className="octicon octicon-link" style={{ width: "16px" }}><path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" /></svg>
                            <input className="block text-sm text-[#f0f6fc] w-full px-3 py-0.75 ml-2 rounded-md border border-[#3d444d] bg-[#0d1117]" type="text" placeholder="Link to social profile 4" />
                        </div>
                    </div>
                    <div className="my-4">
                        <button type="submit" className="text-xs cursor-pointer h-7 bg-[#238636] hover:bg-[#29903b] transition-colors duration-300 ease-in-out border border-[#ffffff26] text-white font-medium px-2 rounded-md">Save</button>
                        <button onClick={() => setEditShown(false)} className="text-xs hover:bg-[#262c36] transition-colors duration-300 ease-in-out cursor-pointer ml-1 h-7 bg-[#212830] border border-[#3d444d] text-white font-medium px-2 rounded-md">Cancel</button>
                    </div>
                </form>
            </div>}
        </div>
    )
}