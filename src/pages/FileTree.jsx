import { Link, useParams } from "react-router"
import { Header } from "../components/Header"
import { FileCard } from "../components/FileCard"
import { useEffect, useState } from "react";
import { getTree } from "../services/profile";

export function FileTree() {

    const {name, "*": file} = useParams();

    const [treeFile, setTreeFile] = useState([]);

    useEffect(() => {
        getTree(name , file).then(setTreeFile);
    }, [name, file])

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header />
            <div className="max-w-[95%] w-full">
                <div className="flex justify-between items-center mt-4">
                    <div className="flex">
                        <Link className="text-[#4493f8] hover:underline font-medium text-base ">{name}</Link>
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
                </div>
                <div className="border border-[#3d444d] rounded-md">
                    <div className="flex justify-between border-b border-[#3d444d] items-center bg-[#151b23] rounded-t-md">
                        <div className="h-10 flex-1 text-start flex items-center pl-4 text-xs text-[#9198a1]">
                            Name
                        </div>
                        <div className="h-10 flex-1 text-center flex items-center justify-center pl-4 text-xs text-[#9198a1]">
                            Last commit message
                        </div>
                        <div className="h-10 flex-1 text-end flex items-center justify-end px-4 text-xs text-[#9198a1]">
                            Last commit date
                        </div>
                    </div>
                    <div>
                        {treeFile?.tree?.map(item => (
                            <FileCard key={item.sha} fileName={item?.path} name={name} type={item?.type} path={file} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}