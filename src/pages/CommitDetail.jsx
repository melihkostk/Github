import { Link, useParams } from "react-router"
import { Header } from "../components/Header"
import { useEffect, useState } from "react";
import { getCommitDetail } from "../services/profile";

export function CommitDetail() {

    const { sha, name } = useParams();

    const [commitDetail, setCommitDetail] = useState([]);

    useEffect(() => {
        getCommitDetail(name, sha).then(setCommitDetail)
    }, [name, sha])

    const [fileShown, setFileShown] = useState(true);

    const [sidebarShown, setSidebarShown] = useState(true);

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header />
            <div className="max-w-full w-full mt-2">
                <div className="p-6 border-b border-[#3d444d]">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl text-[#f0f6fc]">Commit <span className="p-1 bg-[#151b23] rounded-md">{sha.slice(0, 7)}</span></h1>
                        <button className="text-sm h-8 border border-[#3d444d] text-[#f0f6fc] flex bg-[#212830] px-3 rounded-md items-center">
                            <svg className="mr-2" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="M4 1.75C4 .784 4.784 0 5.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v8.586A1.75 1.75 0 0 1 14.25 15h-9a.75.75 0 0 1 0-1.5h9a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 10 4.25V1.5H5.75a.25.25 0 0 0-.25.25v2.5a.75.75 0 0 1-1.5 0Zm1.72 4.97a.75.75 0 0 1 1.06 0l2 2a.75.75 0 0 1 0 1.06l-2 2a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734l1.47-1.47-1.47-1.47a.75.75 0 0 1 0-1.06ZM3.28 7.78 1.81 9.25l1.47 1.47a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018l-2-2a.75.75 0 0 1 0-1.06l2-2a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Zm8.22-6.218V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" /></svg>
                            <span>Browse files</span>
                        </button>
                    </div>
                    <div className="pt-2 flex flex-col gap-2">
                        <div>
                            <div className="flex items-center">
                                <img className="mr-2 w-5 h-5 object-cover rounded-full" src={commitDetail?.author?.avatar_url} alt="" />
                                <p className="text-sm text-[#f0f6fc] font-medium">{commitDetail?.author?.login}</p>
                                <p className="text-[#9198a1] text-sm pl-2">commited on {commitDetail?.commit?.author?.date?.split("T")[0]}</p>
                            </div>
                        </div>
                        <div className="mt-2 border border-[#3d444d] rounded-md">
                            <div className="py-2 min-h-11 flex items-center px-3 text-sm text-[#f0f6fc] border-b border-[#3d444d]">
                                <code className="leading-normal wrap-break-word">{commitDetail?.commit?.message}</code>
                            </div>
                            <div className="flex items-center justify-between py-2 px-3 min-h-11 border-b border-[#3d444d]">
                                <div className="flex items-center gap-1">
                                    <svg className="mr-1" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" /></svg>
                                    <div className="text-xs text-[#4493f8] bg-[#388bfd1a] py-0.5 px-1.5 rounded-md">main</div>
                                </div>
                                <div className="min-w-0">
                                    <pre className="text-xs text-[#9198a1] whitespace-pre-wrap wrap-break-word">
                                        <span>{commitDetail?.parents?.length} parent </span>
                                        <Link className="text-[#f0f6fc] underline">{commitDetail?.parents?.[0]?.sha?.slice(0, 7)}</Link>
                                        <span> commit </span>
                                        <Link className="text-[#f0f6fc] underline">{commitDetail?.sha?.slice(0, 7)}</Link>
                                    </pre>
                                </div>
                            </div>
                            <div className="flex justify-between py-2 px-3">
                                <p className="text-sm text-[#f0f6fc] font-medium">
                                    {commitDetail?.files?.length} files changed
                                </p>
                                <div>
                                    <span className="text-xs text-[#3fb950] font-medium mr-1">+{commitDetail?.stats?.additions}</span>
                                    <span className="text-xs text-[#f85149] font-medium">-{commitDetail?.stats?.deletions}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-full w-full">
                <div className="flex w-full">
                    {sidebarShown && <div className="p-6 w-74 shrink-0 border-r border-[#3d444d] h-screen sticky top-0 flex flex-col gap-2 overflow-y-auto">
                        <div className="flex items-center gap-2">
                            <input className="bg-[#0d1117] flex-1 px-2 text-sm placeholder:text-[#9198a1] min-h-8 border border-[#3d444d] rounded-md" type="text" placeholder="Filter files" />
                            <button className="rounded-md flex items-center justify-center bg-[#212830] w-8 h-8 border border-[#3d444d] text-[#9198a1]">
                                <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M.75 3h14.5a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1 0-1.5ZM3 7.75A.75.75 0 0 1 3.75 7h8.5a.75.75 0 0 1 0 1.5h-8.5A.75.75 0 0 1 3 7.75Zm3 4a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z" /></svg>
                            </button>
                        </div>
                        <div>
                            {commitDetail?.files?.map(item => (
                                <div key={item?.sha}>
                                    <div className="flex items-center cursor-pointer py-1.5 w-full hover:bg-[#656c7633] rounded-md">
                                        <svg viewBox="0 0 12 12" width="12" height="12" fill="#9198a1"><path d="M6 8.825c-.2 0-.4-.1-.5-.2l-3.3-3.3c-.3-.3-.3-.8 0-1.1.3-.3.8-.3 1.1 0l2.7 2.7 2.7-2.7c.3-.3.8-.3 1.1 0 .3.3.3.8 0 1.1l-3.2 3.2c-.2.2-.4.3-.6.3Z" /></svg>
                                        <div className="flex items-center gap-2 px-2 min-w-0">
                                            <svg className="shrink-0" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="M.513 1.513A1.75 1.75 0 0 1 1.75 1h3.5c.55 0 1.07.26 1.4.7l.9 1.2a.25.25 0 0 0 .2.1H13a1 1 0 0 1 1 1v.5H2.75a.75.75 0 0 0 0 1.5h11.978a1 1 0 0 1 .994 1.117L15 13.25A1.75 1.75 0 0 1 13.25 15H1.75A1.75 1.75 0 0 1 0 13.25V2.75c0-.464.184-.91.513-1.237Z" /></svg>
                                            <p className="text-sm text-[#f0f6fc] font-medium wrap-break-word min-w-0">{item?.filename.split("/")[0]}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex items-center py-1.5 w-full pl-2 cursor-pointer hover:bg-[#656c7633] rounded-md">
                                            <svg viewBox="0 0 12 12" width="12" height="12" fill="#9198a1"><path d="M6 8.825c-.2 0-.4-.1-.5-.2l-3.3-3.3c-.3-.3-.3-.8 0-1.1.3-.3.8-.3 1.1 0l2.7 2.7 2.7-2.7c.3-.3.8-.3 1.1 0 .3.3.3.8 0 1.1l-3.2 3.2c-.2.2-.4.3-.6.3Z" /></svg>
                                            <div className="flex items-center gap-2 px-2 min-w-0">
                                                <svg className="shrink-0" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="M.513 1.513A1.75 1.75 0 0 1 1.75 1h3.5c.55 0 1.07.26 1.4.7l.9 1.2a.25.25 0 0 0 .2.1H13a1 1 0 0 1 1 1v.5H2.75a.75.75 0 0 0 0 1.5h11.978a1 1 0 0 1 .994 1.117L15 13.25A1.75 1.75 0 0 1 13.25 15H1.75A1.75 1.75 0 0 1 0 13.25V2.75c0-.464.184-.91.513-1.237Z" /></svg>
                                                <p className="text-sm text-[#f0f6fc] font-medium wrap-break-word min-w-0">{item?.filename.split("/")[1]}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 py-1.5 w-full pl-4 cursor-pointer hover:bg-[#656c7633] rounded-md min-w-0">
                                            <svg className="shrink-0" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="M1 1.75C1 .784 1.784 0 2.75 0h7.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16H2.75A1.75 1.75 0 0 1 1 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25V4.664a.25.25 0 0 0-.073-.177l-2.914-2.914a.25.25 0 0 0-.177-.073ZM8 3.25a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0V7h-1.5a.75.75 0 0 1 0-1.5h1.5V4A.75.75 0 0 1 8 3.25Zm-3 8a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Z" /></svg>
                                            <p className="text-sm text-[#f0f6fc] wrap-break-word min-w-0">{item?.filename.split("/")[2]}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>}
                    <div className={`px-6 pb-6 w-full ${sidebarShown ? " max-w-[calc(100%-296px)]" : " max-w-full" }`}>
                        <div className="pt-6 pb-2 flex items-center gap-2">
                            <button onClick={() => setSidebarShown(prev => !prev)} className="rounded-md w-8 h-8 bg-[#656c7640] flex items-center justify-center cursor-pointer">
                                <svg viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="m4.177 7.823 2.396-2.396A.25.25 0 0 1 7 5.604v4.792a.25.25 0 0 1-.427.177L4.177 8.177a.25.25 0 0 1 0-.354Z" /><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25H9.5v-13Zm12.5 13a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25H11v13Z" /></svg>
                            </button>
                            <input className="bg-[#0d1117] flex-1 px-2 text-sm placeholder:text-[#9198a1] min-h-8 border border-[#3d444d] rounded-md" type="text" placeholder="Search within code" />
                        </div>
                        <div className="full">
                            {commitDetail?.files?.map((file) => (
                                <div key={file.filename} className="mb-4 w-full border border-[#3d444d] rounded-md overflow-hidden">
                                    <div className="px-3 flex border-b border-[#3d444d] justify-between items-center gap-2 py-2 text-sm text-[#f0f6fc] bg-[#151b23]">
                                        <div className="flex items-center">
                                            <button onClick={() => setFileShown(prev => !prev)} className="w-7 h-7 flex items-center justify-center mr-1 rounded-md cursor-pointer hover:bg-[#656c7633]">
                                                <svg viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"/></svg>
                                            </button>
                                            <div className="truncate min-w-0 text-xs">
                                                {file.filename}
                                            </div>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#3fb950]">+{file.additions}</span>{" "}
                                            <span className="text-[#f85149]">-{file.deletions}</span>
                                        </div>
                                    </div>
                                    {fileShown && <pre className="text-xs text-[#f0f6fc] overflow-x-none w-full">
                                        {file.patch?.split("\n").map((line, i) => (
                                            <div
                                                key={i}
                                                className={
                                                    line.startsWith("+") ? "px-3 bg-[#3fb9504d]"
                                                        : line.startsWith("-") ? "px-3 bg-[#f851494d]"
                                                            : line.startsWith("@@") ? "px-3 text-[#9198a1] bg-[#0c2d6b]"
                                                                : "px-3"
                                                }
                                            >
                                                {line || " "}
                                            </div>
                                        )) ?? <p className="px-3 py-2">No preview available</p>}
                                    </pre>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}