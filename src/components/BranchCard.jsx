export function BranchCard({ name }) {
    return (
        <tr>
            <td className="py-2 pl-4 pr-3">
                <div className="h-8 flex gap-2 items-center">
                    <div className="text-xs text-[#4493f8] px-1.5 py-0.5 rounded-md bg-[#388bfd1a]">
                        {name}
                    </div>
                    <button className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-[#656c7633] transition-colors duration-300 ease-in-out cursor-pointer">
                        <svg
                            data-component="Octicon"
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-copy"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#9198a1"
                            style={{ verticalAlign: 'text-bottom' }}
                        >
                            <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" />
                            <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
                        </svg>
                    </button>
                </div>
            </td>
            <td className="py-2 px-3 text-xs text-[#f0f6fc]">
                <div className="flex items-center">
                    <img src="https://avatars.githubusercontent.com/u/121607793?s=32&v=4" alt="melihkostk" width={16} height={16} className="github-avatar mr-2 rounded-full" />
                    <p>1 hours ago</p>
                </div>
            </td>
            <td className="py-2 px-3"></td>
            <td className="py-2 px-3">
                <div className="text-xs font-medium text-[#f0f6fc] px-1.5 rounded-full border border-[#3d444d] max-w-fit">
                    Default
                </div>
            </td>
            <td className="py-2 px-3"></td>
            <td className="py-2 pl-3 pr-4">
                <div className="flex items-center">
                    <button className="w-7 h-7 flex items-center justify-center cursor-pointer rounded-md hover:bg-[#656c7633] transition-colors duration-300 ease-in-out">
                        <svg
                            data-component="Octicon"
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-trash"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#9198a1"
                            style={{ verticalAlign: 'text-bottom' }}
                        >
                            <path d="M11 1.75V3h2.25a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1 0-1.5H5V1.75C5 .784 5.784 0 6.75 0h2.5C10.216 0 11 .784 11 1.75ZM4.496 6.675l.66 6.6a.25.25 0 0 0 .249.225h5.19a.25.25 0 0 0 .249-.225l.66-6.6a.75.75 0 0 1 1.492.149l-.66 6.6A1.748 1.748 0 0 1 10.595 15h-5.19a1.75 1.75 0 0 1-1.741-1.575l-.66-6.6a.75.75 0 1 1 1.492-.15ZM6.5 1.75V3h3V1.75a.25.25 0 0 0-.25-.25h-2.5a.25.25 0 0 0-.25.25Z" />
                        </svg>
                    </button>
                    <button className="w-7 h-7 flex items-center justify-center cursor-pointer rounded-md hover:bg-[#656c7633] transition-colors duration-300 ease-in-out">
                        <svg
                            data-component="Octicon"
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-kebab-horizontal"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#9198a1"
                            style={{ verticalAlign: 'text-bottom' }}
                        >
                            <path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    )
}