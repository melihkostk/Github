import { Header } from "../components/Header"
import { TagsSidebar } from "../components/TagsSidebar"

export function Tags() {
    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header />
            <div className="w-full flex">
                <TagsSidebar />
                <div className="flex-1 flex flex-col items-center">
                    <div className="w-full max-w-7xl">
                        <div className="w-full">
                            <div className="pt-6">
                                <h1 className="text-xl text-[#f0f6fc] font-medium">Tags</h1>
                            </div>
                            <div className="flex justify-center items-center pt-2">
                                <div className="flex flex-col items-center justify-center max-w-136 p-8">
                                    <h2 className="text-2xl mb-1 text-[#f0f6fc] font-medium">There aren’t any releases here</h2>
                                    <p className="text-sm text-center text-[#9198a1]">You can create a release to package software, along with release notes and links to binary files, for other people to use. Learn more about releases in <a className="text-[#4493f8] underline" href="https://docs.github.com/repositories/releasing-projects-on-github/about-releases">our docs.</a></p>
                                    <button className="my-3 text-[#f0f6fc] text-sm font-medium rounded-md px-4 py-1.25 bg-[#238636] hover:bg-[#29903b] transition-colors duration-300 ease-in-out cursor-pointer">Create a new release</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}