import { Link, useParams } from "react-router"
import { Header } from "../components/Header"
import { FileCard } from "../components/FileCard";
import { useEffect, useState } from "react";
import { getBranches, getCommits, getContributors, getFiles, getLanguages, getReadMe } from "../services/profile";
import { BranchMenu } from "../components/BranchMenu";
import { FileMenu } from "../components/FileMenu";
import { CodeMenu } from "../components/CodeMenu";
import { FileSearch } from "../components/FileSearch";
import { ContributorsCard } from "../components/ContributorsCard";
import { LastCommit } from "../components/LastCommit";

export function RepositoryDetail() {

    const { name } = useParams();

    const [files, setFiles] = useState([]);

    useEffect(() => {
        getFiles(name).then(setFiles)
    }, [name])

    const [readme, setReadme] = useState(null);

    useEffect(() => {
        getReadMe(name).then(setReadme).catch(() => setReadme(null))
    }, [name])

    const [commits, setCommits] = useState([]);

    useEffect(() => {
        getCommits(name).then(setCommits);
    }, [name])

    const [branches, setBranches] = useState([]);

    useEffect(() => {
        getBranches(name).then(setBranches);
    }, [name])

    const [branchShown, setBranchShown] = useState(false);
    const [fileShown, setFileShown] = useState(false);
    const [codeShown, setCodeShown] = useState(false);

    const [q, setQ] = useState("");

    const [languages, setLanguages] = useState([]);

    useEffect(() => {
        getLanguages(name).then(setLanguages);
    }, [name])

    const [contributors, setContributors] = useState([]);

    useEffect(() => {
        getContributors(name).then(setContributors);
    }, [name])

    const [commitShown, setCommitShown] = useState(false);

    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header name={name} />
            <div className="max-w-[80%] w-full p-4 border-b border-[#3d444d]">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <img data-component="Avatar" className="mr-2 shrink-0 prc-Avatar-Avatar-0xaUi rounded-full" alt="melihkostk" width={24} height={24} style={{ "--avatarSize-regular": "24px" }} src="https://avatars.githubusercontent.com/u/121607793?s=60&v=4" data-testid="github-avatar" />
                        <p className="text-xl mr-2 text-[#f0f6fc] font-medium">{name}</p>
                        <div className="text-xs text-[#9198a1] rounded-full px-1.5 border border-[#3d444db3] max-w-fit">Public</div>
                    </div>
                    <div>
                        <button className="flex items-center bg-[#212830] px-2 rounded-md border border-[#3d444d] h-8">
                            <span className="w-4 h-4 mr-1">
                                <svg aria-hidden="true" focusable="false" className="octicon octicon-pin" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                    <path d="m11.294.984 3.722 3.722a1.75 1.75 0 0 1-.504 2.826l-1.327.613a3.089 3.089 0 0 0-1.707 2.084l-.584 2.454c-.317 1.332-1.972 1.8-2.94.832L5.75 11.311 1.78 15.28a.749.749 0 1 1-1.06-1.06l3.969-3.97-2.204-2.204c-.968-.968-.5-2.623.832-2.94l2.454-.584a3.08 3.08 0 0 0 2.084-1.707l.613-1.327a1.75 1.75 0 0 1 2.826-.504ZM6.283 9.723l2.732 2.731a.25.25 0 0 0 .42-.119l.584-2.454a4.586 4.586 0 0 1 2.537-3.098l1.328-.613a.25.25 0 0 0 .072-.404l-3.722-3.722a.25.25 0 0 0-.404.072l-.613 1.328a4.584 4.584 0 0 1-3.098 2.537l-2.454.584a.25.25 0 0 0-.119.42l2.731 2.732Z" />
                                </svg>
                            </span>
                            <span className="text-xs text-[#f0f6fc] font-medium">Pin</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-[80%] w-full flex">
                <div className="w-[75%]">
                    <div className="p-4">
                        <div className="pt-2 pb-4 flex justify-between items-center">
                            <div className="flex gap-2 relative" >
                                <div>
                                    <button onClick={() => setBranchShown(true)} className="flex cursor-pointer items-center bg-[#212830] px-2 rounded-md border border-[#3d444d] h-8">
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
                                    {branchShown && <BranchMenu branches={branches} setBranchShown={setBranchShown} />}
                                </div>
                                <Link to={`/melihkostk/${name}/branches`} className="flex px-1 h-7.5 rounded-md items-center cursor-pointer hover:bg-[#656c7633] transition-colors duration-300 ease-in-out">
                                    <span>
                                        <svg aria-hidden="true" focusable="false" className="octicon octicon-git-branch mr-2" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                            <path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" />
                                        </svg>
                                    </span>
                                    <span className="text-[#9198a1] font-medium"><span className="text-[#f0f6fc]">{branches.length}</span> Branch</span>
                                </Link>
                                <Link to={`/melihkostk/${name}/tags`} className="flex px-1 h-7.5 rounded-md items-center cursor-pointer hover:bg-[#656c7633] transition-colors duration-300 ease-in-out">
                                    <span>
                                        <svg aria-hidden="true" focusable="false" className="octicon octicon-tag mr-2" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                            <path d="M1 7.775V2.75C1 1.784 1.784 1 2.75 1h5.025c.464 0 .91.184 1.238.513l6.25 6.25a1.75 1.75 0 0 1 0 2.474l-5.026 5.026a1.75 1.75 0 0 1-2.474 0l-6.25-6.25A1.752 1.752 0 0 1 1 7.775Zm1.5 0c0 .066.026.13.073.177l6.25 6.25a.25.25 0 0 0 .354 0l5.025-5.025a.25.25 0 0 0 0-.354l-6.25-6.25a.25.25 0 0 0-.177-.073H2.75a.25.25 0 0 0-.25.25ZM6 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
                                        </svg>
                                    </span>
                                    <span className="text-[#9198a1] font-medium"><span className="text-[#f0f6fc]">0</span> Tags</span>
                                </Link>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="relative h-8">
                                    <input value={q} onChange={(e) => setQ(e.target.value)} className="rounded-md h-full border border-[#3d444d] text-[#f0f6fc] px-2" type="text" placeholder="Go to file" />
                                    {q && <FileSearch files={files} q={q} />}
                                </div>
                                <div className="relative">
                                    <button onClick={() => setFileShown(prev => !prev)} className="flex cursor-pointer items-center bg-[#212830] px-2 rounded-md border border-[#3d444d] h-8">
                                        <span className="text-sm text-[#f0f6fc] font-medium">Add file</span>
                                        <span className="ml-2">
                                            <svg aria-hidden="true" focusable="false" className="octicon octicon-triangle-down" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                                <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                            </svg>
                                        </span>
                                    </button>
                                    {fileShown && <FileMenu />}
                                </div>
                                <div className="relative">
                                    <button onClick={() => setCodeShown(prev => !prev)} className="flex cursor-pointer items-center bg-[#238636] px-2 rounded-md border border-[#238636] h-8">
                                        <span className="prc-Button-Visual-YNt2F mr-2 prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq">
                                            <svg aria-hidden="true" focusable="false" className="octicon octicon-code hide-sm" viewBox="0 0 16 16" width="16" height="16" fill="#f0f6fc" style={{ verticalAlign: "text-bottom" }}>
                                                <path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z" />
                                            </svg>
                                        </span>
                                        <span className="text-sm text-[#f0f6fc] font-medium">Code</span>
                                        <span className="ml-2">
                                            <svg aria-hidden="true" focusable="false" className="octicon octicon-triangle-down" viewBox="0 0 16 16" width="16" height="16" fill="#f0f6fc" style={{ verticalAlign: "text-bottom" }}>
                                                <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                            </svg>
                                        </span>
                                    </button>
                                    {codeShown && <CodeMenu name={name} />}
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="border border-[#3d444d] rounded-md">
                                <div className="flex items-center p-3 border-b border-[#3d444d] justify-between bg-[#151b23] rounded-t-md">
                                    <div className="flex items-center">
                                        <img data-component="Avatar" className="mr-2 shrink-0 prc-Avatar-Avatar-0xaUi rounded-full" alt="melihkostk" width={24} height={24} style={{ "--avatarSize-regular": "24px" }} src="https://avatars.githubusercontent.com/u/121607793?s=60&v=4" data-testid="github-avatar" />
                                        <p className="mr-2 text-sm text-[#f0f6fc] font-medium hover:underline cursor-pointer">melihkostk</p>
                                        <div onMouseEnter={() => setCommitShown(true)} onMouseLeave={() => setCommitShown(false)} className="relative">
                                            <Link to={`/melihkostk/${name}/commits/${commits?.[0]?.sha}`} className="text-[#9198a1] text-sm hover:underline cursor-pointer hover:text-[#4493f8]">{commits?.[0]?.commit?.message}</Link>
                                            {commitShown && <LastCommit message={commits?.[0]?.commit?.message} author={commits?.[0]?.commit?.author?.name} avatar={commits?.[0]?.author?.avatar_url} />}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="text-xs text-[#9198a1]">
                                            <Link to={`/melihkostk/${name}/commits/${commits?.[0]?.sha}`} className="hover:underline cursor-pointer relative hover:text-[#4493f8]">
                                                {commits?.[0]?.sha.slice(0, 7)}
                                            </Link>
                                            <escape> · </escape>
                                            <span>
                                                {commits?.[0]?.commit?.committer?.date.split("T")[0]}
                                            </span>
                                        </div>
                                        <div className="flex items-center hover:bg-[#656c7633] transition-colors duration-300 ease-in-out p-1 rounded-md">
                                            <span className="mr-1">
                                                <svg data-component="Octicon" aria-hidden="true" focusable="false" className="octicon octicon-history" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: 'text-bottom' }}>
                                                    <path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z" />
                                                </svg>
                                            </span>
                                            <Link to={`/melihkostk/${name}/commits/main`} className="text-[#f0f6fc] text-xs font-medium cursor-pointer">
                                                <span>{commits?.length}</span> Commits
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    {files.map(item => (
                                        <FileCard
                                            key={item.id}
                                            fileName={item.name}
                                            type={item.type}
                                            name={name}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4">
                        <div id="readme" className="border border-[#3d444d] rounded-md">
                            <div className="pt-2 px-2 border-b border-[#3d444d]">
                                <div className="flex items-center px-2 py-1.5 mb-2">
                                    <span className="mr-2">
                                        <svg aria-hidden="true" focusable="false" className="octicon octicon-book" viewBox="0 0 16 16" width="16" height="16" fill="#9198a1" style={{ verticalAlign: "text-bottom" }}>
                                            <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z" />
                                        </svg>
                                    </span>
                                    <span className="text-sm text-[#f0f6fc] font-medium">
                                        README
                                    </span>
                                </div>
                            </div>
                            <div className={`p-8 text-[#f0f6fc] ${!readme ? "flex items-center justify-center" : ""}`}>
                                {readme ? <pre>
                                    <code className="text-wrap">{readme?.content ? atob(readme.content.replace(/\n/g, '')) : ''}</code>
                                </pre> : <div className="flex flex-col items-center">
                                    <span className="mb-2">
                                        <svg viewBox="0 0 24 24" width="32" height="32" fill="#9198a1" aria-hidden="true"><path d="M0 3.75A.75.75 0 0 1 .75 3h7.497c1.566 0 2.945.8 3.751 2.014A4.495 4.495 0 0 1 15.75 3h7.5a.75.75 0 0 1 .75.75v15.063a.752.752 0 0 1-.755.75l-7.682-.052a3 3 0 0 0-2.142.878l-.89.891a.75.75 0 0 1-1.061 0l-.902-.901a2.996 2.996 0 0 0-2.121-.879H.75a.75.75 0 0 1-.75-.75Zm12.75 15.232a4.503 4.503 0 0 1 2.823-.971l6.927.047V4.5h-6.75a3 3 0 0 0-3 3ZM11.247 7.497a3 3 0 0 0-3-2.997H1.5V18h6.947c1.018 0 2.006.346 2.803.98Z" /></svg>
                                    </span>
                                    <h2 className="text-base text-[#f0f6fc] mb-1 font-medium">Add a README</h2>
                                    <p className="text-sm text-[#9198a1]">Help people interested in this repository understand your project.</p>
                                    <button className="bg-[#238636] hover:bg-[#29903b] transition-colors duration-300 ease-in-out cursor-pointer mt-4 h-8 text-sm text-white font-medium rounded-md px-3">Add a README</button>

                                </div>}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="p-6 w-[25%]">
                    <div className="py-3 border-b border-[#3d444d]">
                        <span className="text-base text-[#f0f6fc] font-medium">About</span>
                        <div className="text-base my-3 text-[#9198a1] italic">No description, website, or topics provided.</div>
                        <div>
                            <a className="block text-[#9198a1] hover:text-[#4493f8] text-sm mt-2" href="#readme">
                                <span>
                                    <svg aria-hidden="true" focusable="false" className="mr-2 inline-block align-text-bottom" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                                        <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z" />
                                    </svg>
                                </span>
                                <span>
                                    Readme
                                </span>
                            </a>
                            <Link to={`/melihkostk/${name}/activity`} className="block text-[#9198a1] hover:text-[#4493f8] text-sm mt-2" href="">
                                <span>
                                    <svg aria-hidden="true" focusable="false" className="mr-2 inline-block align-text-bottom" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                                        <path d="M6 2c.306 0 .582.187.696.471L10 10.731l1.304-3.26A.751.751 0 0 1 12 7h3.25a.75.75 0 0 1 0 1.5h-2.742l-1.812 4.528a.751.751 0 0 1-1.392 0L6 4.77 4.696 8.03A.75.75 0 0 1 4 8.5H.75a.75.75 0 0 1 0-1.5h2.742l1.812-4.529A.751.751 0 0 1 6 2Z" />
                                    </svg>
                                </span>
                                <span>
                                    Activity
                                </span>
                            </Link>
                            <Link to={`/melihkostk/${name}/stargazers`} className="block text-[#9198a1] hover:text-[#4493f8] text-sm mt-2" href="">
                                <span>
                                    <svg aria-hidden="true" focusable="false" className="mr-2 inline-block align-text-bottom" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                                        <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                                    </svg>
                                </span>
                                <span>
                                    1 star
                                </span>
                            </Link>
                            <Link to={`/melihkostk/${name}/watchers`} className="block text-[#9198a1] hover:text-[#4493f8] text-sm mt-2" href="">
                                <span>
                                    <svg aria-hidden="true" focusable="false" className="mr-2 inline-block align-text-bottom" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                                        <path d="M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.981 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.931 2.637-3.022C4.33 2.992 6.019 2 8 2ZM1.679 7.932a.12.12 0 0 0 0 .136c.411.622 1.241 1.75 2.366 2.717C5.176 11.758 6.527 12.5 8 12.5c1.473 0 2.825-.742 3.955-1.715 1.124-.967 1.954-2.096 2.366-2.717a.12.12 0 0 0 0-.136c-.412-.621-1.242-1.75-2.366-2.717C10.824 4.242 9.473 3.5 8 3.5c-1.473 0-2.825.742-3.955 1.715-1.124.967-1.954 2.096-2.366 2.717ZM8 10a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 10Z" />
                                    </svg>
                                </span>
                                <span>
                                    0 watching
                                </span>
                            </Link>
                            <a className="block text-[#9198a1] hover:text-[#4493f8] text-sm mt-2" href="">
                                <span>
                                    <svg aria-hidden="true" focusable="false" className="mr-2 inline-block align-text-bottom" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                                        <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
                                    </svg>
                                </span>
                                <span>
                                    0 forks
                                </span>
                            </a>
                        </div>
                    </div>
                    <div className="py-4 border-b border-[#3d444d]">
                        <h2 className="mb-3 text-[#f0f6fc] font-medium text-base">Releases</h2>
                        <p className="text-xs text-[#9198a1]">No releases published</p>
                        <p className="text-[#4493f8] text-xs underline hover:no-underline">Create a new release</p>
                    </div>
                    <div className="py-4 border-b border-[#3d444d]">
                        <h2 className="mb-2 text-[#f0f6fc] font-medium text-base">Packages</h2>
                        <p className="text-xs text-[#9198a1]">No packages published</p>
                        <Link to={"/packages"} className="text-[#4493f8] text-xs underline hover:no-underline">Publish your first package</Link>
                    </div>
                    <div className="py-4 border-b border-[#3d444d]">
                        <h2 className="mb-2 text-base font-medium text-[#f0f6fc]">Contributors</h2>
                        {contributors.map(item => (
                            <ContributorsCard key={item.id} name={item.login} avatar={item.avatar_url} />
                        ))}
                    </div>
                    <div className="py-4">
                        <h2 className="mb-2 text-base font-medium text-[#f0f6fc]">Languages</h2>
                        <div className="w-full rounded-full h-2 bg-[#f1e05a]"></div>
                        <div className="flex items-center text-xs font-medium gap-2 mt-2 text-[#f0f6fc]">
                            {Object.entries(languages).map(([name, bytes], _, all) => {
                                const total = all.reduce((sum, [, b]) => sum + b, 0);
                                return (
                                    (((bytes / total) * 100).toFixed(1) > 0 && <p key={name}>
                                        {name} {((bytes / total) * 100).toFixed(1)}%
                                    </p>)
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}