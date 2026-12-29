import { useEffect, useState } from "react"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { getCommitCount, getCommits } from "../services/profile";
import { useParams } from "react-router";
import { CommitCard } from "../components/CommitCard";

export function Commits() {

    const [commits, setCommits] = useState([]);

    const { name } = useParams()

    const [page, setPage] = useState(1);

    useEffect(() => {
        getCommits(name, page).then(setCommits);
    }, [name, page])

    const [commitCount, setCommitCount] = useState(null);

    useEffect(() => {
        getCommitCount(name)
            .then(setCommitCount)
            .catch((error) => console.log(error.response?.status));
    }, [name]);

    const totalPage = Math.ceil(commitCount / 35);

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header name={name} />
            <div className="max-w-[80%] w-full border-b border-[#3d444d] pt-6 mb-4">
                <h1 className="text-[#f0f6fc] pb-2 text-2xl font-normal">Commits</h1>
            </div>
            <div className="max-w-[80%] w-full">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <button className="flex cursor-pointer items-center bg-[#212830] px-2 rounded-md border border-[#3d444d] h-8">
                            <svg aria-hidden="true" focusable="false" className="octicon octicon-git-branch mr-2" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                <path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"
                                />
                            </svg>
                            <span className="text-[#f0f6fc] text-sm font-medium">main</span>
                            <span className="ml-2">
                                <svg aria-hidden="true" focusable="false" className="octicon octicon-triangle-down" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                    <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                </svg>
                            </span>
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex cursor-pointer items-center bg-[#212830] px-2 rounded-md border border-[#3d444d] h-8">
                            <span className="mr-2">
                                <svg data-component="Octicon" aria-hidden="true" focusable="false" className="octicon octicon-people fgColor-muted" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: 'text-bottom' }}>
                                    <path d="M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4 4 0 0 0-7.9 0 .75.75 0 0 1-1.482-.236A5.507 5.507 0 0 1 3.102 8.05 3.493 3.493 0 0 1 2 5.5ZM11 4a3.001 3.001 0 0 1 2.22 5.018 5.01 5.01 0 0 1 2.56 3.012.749.749 0 0 1-.885.954.752.752 0 0 1-.549-.514 3.507 3.507 0 0 0-2.522-2.372.75.75 0 0 1-.574-.73v-.352a.75.75 0 0 1 .416-.672A1.5 1.5 0 0 0 11 5.5.75.75 0 0 1 11 4Zm-5.5-.5a2 2 0 1 0-.001 3.999A2 2 0 0 0 5.5 3.5Z" />
                                </svg>
                            </span>
                            <span className="text-sm text-[#f0f6fc] font-medium">All users</span>
                            <span className="ml-2">
                                <svg aria-hidden="true" focusable="false" className="octicon octicon-triangle-down" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                    <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                </svg>
                            </span>
                        </button>
                        <button className="flex cursor-pointer items-center bg-[#212830] px-2 rounded-md border border-[#3d444d] h-8">
                            <span className="mr-2">
                                <svg data-component="Octicon" aria-hidden="true" focusable="false" className="octicon octicon-people fgColor-muted" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: 'text-bottom' }}>
                                    <path d="M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4 4 0 0 0-7.9 0 .75.75 0 0 1-1.482-.236A5.507 5.507 0 0 1 3.102 8.05 3.493 3.493 0 0 1 2 5.5ZM11 4a3.001 3.001 0 0 1 2.22 5.018 5.01 5.01 0 0 1 2.56 3.012.749.749 0 0 1-.885.954.752.752 0 0 1-.549-.514 3.507 3.507 0 0 0-2.522-2.372.75.75 0 0 1-.574-.73v-.352a.75.75 0 0 1 .416-.672A1.5 1.5 0 0 0 11 5.5.75.75 0 0 1 11 4Zm-5.5-.5a2 2 0 1 0-.001 3.999A2 2 0 0 0 5.5 3.5Z" />
                                </svg>
                            </span>
                            <span className="text-sm text-[#f0f6fc] font-medium">All time</span>
                            <span className="ml-2">
                                <svg aria-hidden="true" focusable="false" className="octicon octicon-triangle-down" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                    <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                </svg>
                            </span>
                        </button>
                    </div>
                </div>
                <div>
                    {commits.map(item => (
                        <CommitCard
                            key={item?.node_id}
                            message={item?.commit?.message}
                            sha={item?.sha}
                            author={item?.commit?.author?.name}
                            date={item?.commit?.author?.date}
                            name={name}
                        />
                    ))}
                </div>
            </div>
            <div className="w-full max-w-[80%] text-center flex items-center justify-center">
                <button disabled={page <= 1} onClick={() => setPage(prev => prev - 1)} className="py-2 flex items-center px-1.5 rounded-md disabled:text-[#656c76] disabled:cursor-auto text-[#4493f8] text-sm enabled:hover:bg-[#656c7633] transition-colors duration-300 ease-in-out cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg>
                    Previous
                </button>
                <button disabled={page >= totalPage} onClick={() => setPage(prev => prev + 1)} className="py-2 flex items-center px-1.5 rounded-md disabled:text-[#656c76] disabled:cursor-auto text-[#4493f8] text-sm enabled:hover:bg-[#656c7633] transition-colors duration-300 ease-in-out cursor-pointer">
                    Next
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right preview-icon"><path d="m9 18 6-6-6-6" /></svg>
                </button>
            </div>
            <div className="w-full max-w-[80%]">
                <Footer />
            </div>
        </div>
    )
}