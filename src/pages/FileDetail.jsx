import { Link, useParams } from "react-router";
import { Header } from "../components/Header";
import { useEffect, useState } from "react";
import { viewFile } from "../services/profile";

export function FileDetail() {

    const { name, "*": file } = useParams();

    const [fileDetail, setFileDetail] = useState([])

    useEffect(() => {
        viewFile(name, file).then(setFileDetail)
    }, [name, file])

    const decodedContent = fileDetail?.content
        ? atob(fileDetail.content)
        : "";

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header />
            <div className="max-w-[95%] w-full">
                <div className="flex justify-between items-center mt-4">
                    <div className="flex">
                        <Link to={`/melihkostk/${name}`} className="text-[#4493f8] hover:underline font-medium text-base ">{name}</Link>
                        <span className="px-2 text-[#9198a1] text-base">/</span>
                        <p className="text-[#f0f6fc] font-medium text-base ">{file}</p>
                    </div>
                </div>
                <div className="mt-4">
                    <div className="p-2 rounded-md flex items-center justify-between border border-[#3d444d] mb-4">
                        <div className="flex items-center gap-2">
                            <img src="https://avatars.githubusercontent.com/u/121607793?v=4&size=40" alt="melihkostk" width={20} height={20} className="authorAvatarImage rounded-full" data-testid="github-avatar" aria-label="melihkostk" />
                            <p className="text-sm text-[#f0f6fc] font-medium">melihkostk</p>
                            <p className="text-sm text-[#9198a1] font-normal">first commit</p>
                        </div>
                        <div className="flex items-center h-7 px-2 rounded-md hover:bg-[#656c7633] transition-colors duration-300 ease-in-out cursor-pointer">
                            <span className="mr-1">
                                <svg
                                    viewBox="0 0 16 16"
                                    width="16"
                                    height="16"
                                    fill="#9198a1"
                                    className="inline-block align-text-bottom"
                                >
                                    <path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z" />
                                </svg>
                            </span>
                            <span className="text-[#f0f6fc] text-xs font-medium">
                                History
                            </span>
                        </div>
                    </div>
                    <div className="border border-[#3d444d] rounded-md">
                        <div className="text-xs text-[#9198a1] rounded-t-md p-2 bg-[#151b23] border-b border-[#3d444d] flex justify-between items-center">
                            <div>
                                13 lines (13 loc) · {fileDetail?.size} Bytes
                            </div>
                            <div className="flex items-center">
                                <a href={fileDetail?.download_url} className="border flex items-center justify-center border-[#3d444d] cursor-pointer h-7 text-[#f0f6fc] hover:bg-[#262c36] transition-colors duration-300 ease-in-out text-xs font-medium rounded-l-md px-2 bg-[#212830]">
                                    Raw
                                </a>
                                <button title="Copy raw file" className="border border-[#3d444d] cursor-pointer h-7 px-2 hover:bg-[#262c36] transition-colors duration-300 ease-in-out bg-[#212830]">
                                    <svg aria-hidden="true" focusable="false" className="octicon octicon-copy" viewBox="0 0 16 16" width={16} height={16} fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                        <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" />
                                        <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
                                    </svg>
                                </button>
                                <a download={fileDetail?.download_url} href={fileDetail?.download_url} title="Download raw file" className="border flex items-center justify-center border-[#3d444d] cursor-pointer hover:bg-[#262c36] transition-colors duration-300 ease-in-out h-7 rounded-r-md px-2 bg-[#212830]">
                                    <svg aria-hidden="true" focusable="false" className="octicon octicon-download" viewBox="0 0 16 16" width={16} height={16} fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                        <path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z" />
                                        <path d="M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div className="p-4">
                            <pre>
                                <code className="text-[#f0f6fc] text-wrap text-xs">{decodedContent}</code>
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}