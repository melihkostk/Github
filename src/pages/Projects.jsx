import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { User } from "../components/User"

export function Projects() {
    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header page="projects" />
            <div className="max-w-[80%] w-full mt-2">
                <div className="flex gap-10">
                    <User />
                    <div className="w-[80%]">
                        <div className="rounded-md border border-[#3d444d]">
                            <div className="p-4 flex bg-[#151b23] rounded-t-md border-b border-[#3d444d]">
                                <div className="flex flex-1">
                                    <div className="text-[#f0f6fc] font-medium flex items-center">
                                        <span>Open</span>
                                        <div className="text-xs px-1.5 rounded-full bg-[#656c7633] ml-1">0</div>
                                    </div>
                                    <div className="text-[#9198a1] font-normal flex items-center ml-4">
                                        <span>Closed</span>
                                        <div className="text-xs px-1.5 rounded-full bg-[#656c7633] ml-1">1</div>
                                    </div>
                                </div>
                                <div>
                                    <button className="text-[#f0f6fc] text-sm font-medium px-2 rounded-md flex items-center gap-1 hover:bg-[#656c7633] transition-colors duration-300 ease-in-out cursor-pointer h-8">
                                        Sort
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9198a1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6"/></svg>
                                    </button>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex flex-col items-center p-8">
                                    <svg className="mb-2" viewBox="0 0 16 16" width="24" height="24" fill="#9198a1" aria-hidden="true">
                                        <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z" />
                                    </svg>
                                    <p className="text-base text-[#f0f6fc] font-medium">No open projects</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-[80%] w-full">
                <Footer />
            </div>
        </div>
    )
}