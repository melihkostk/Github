export function CodeMenu({ name }) {
    return (
        <div className="absolute bg-black right-full rounded-xl border border-[#3d444d] min-w-48 w-100">
            <div className="px-2 pt-2 border-b border-[#3d444d]">
                <button className="text-sm text-[#f0f6fc] py-1.5 px-2 mb-2">
                    Local
                </button>
                <button className="text-sm text-[#f0f6fc] py-1.5 px-2 mb-2">
                    Codespaces
                </button>
            </div>
            <div className="m-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <span className="mr-2">
                            <svg
                                data-component="Octicon"
                                aria-hidden="true"
                                focusable="false"
                                className="octicon octicon-terminal"
                                viewBox="0 0 16 16"
                                width="16"
                                height="16"
                                fill="#f0f6fc"
                                style={{ verticalAlign: "text-bottom" }}
                            >
                                <path d="M0 2.75C0 1.784.784 1 1.75 1h12.5c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 14.25 15H1.75A1.75 1.75 0 0 1 0 13.25Zm1.75-.25a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V2.75a.25.25 0 0 0-.25-.25ZM7.25 8a.749.749 0 0 1-.22.53l-2.25 2.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L5.44 8 3.72 6.28a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215l2.25 2.25c.141.14.22.331.22.53Zm1.5 1.5h3a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1 0-1.5Z" />
                            </svg>
                        </span>
                        <span className="text-[#f0f6fc] text-sm font-medium">Clone</span>
                    </div>
                    <div>
                        <svg
                            data-component="Octicon"
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-question mr-1"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#f0f6fc"
                            style={{ verticalAlign: "text-bottom" }}
                        >
                            <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.92 6.085h.001a.749.749 0 1 1-1.342-.67c.169-.339.436-.701.849-.977C6.845 4.16 7.369 4 8 4a2.756 2.756 0 0 1 1.637.525c.503.377.863.965.863 1.725 0 .448-.115.83-.329 1.15-.205.307-.47.513-.692.662-.109.072-.22.138-.313.195l-.006.004a6.24 6.24 0 0 0-.26.16.952.952 0 0 0-.276.245.75.75 0 0 1-1.248-.832c.184-.264.42-.489.692-.661.103-.067.207-.132.313-.195l.007-.004c.1-.061.182-.11.258-.161a.969.969 0 0 0 .277-.245C8.96 6.514 9 6.427 9 6.25a.612.612 0 0 0-.262-.525A1.27 1.27 0 0 0 8 5.5c-.369 0-.595.09-.74.187a1.01 1.01 0 0 0-.34.398ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
                        </svg>
                    </div>
                </div>
                <div className="mt-3 mb-2">
                    <ul className="text-[#f0f6fc] flex items-center border border-[#3d444d] max-w-fit rounded-md">
                        <li className="px-3 py rounded-md text-sm bg-[#010409]">HTTPS</li>
                        <li className="px-3 py text-sm">SSH</li>
                        <li className="px-3 py text-sm">GitHub CLI</li>
                    </ul>
                </div>
                <div className="border-b border-[#3d444d]">
                    <div className="flex items-center">
                        <div className="bg-[#151b23] text-[#f0f6fc] flex-1 text-xs min-h-8 flex items-center rounded-md border px-4 py-0.75 border-[#3d444d]">
                            <code>{`https://github.com/melihkostk/${name}.git`}</code>
                        </div>
                        <button className="w-8 h-8 ml-2 flex items-center justify-center rounded-md hover:bg-[#656c7633] transition-colors duration-300 ease-in-out cursor-pointer">
                            <svg
                                data-component="Octicon"
                                aria-hidden="true"
                                focusable="false"
                                className="octicon octicon-copy"
                                viewBox="0 0 16 16"
                                width="16"
                                height="16"
                                fill="#9198a1"
                                style={{ verticalAlign: "text-bottom" }}
                            >
                                <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" />
                                <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
                            </svg>
                        </button>
                    </div>
                    <p className="text-sm text-[#9198a1] mt-2 mb-2.5">Clone using the web URL.</p>
                </div>
                <div className="text-[#f0f6fc] text-sm py-2">
                    <div className="py-1.5">
                        <span>Open in GitHub Copilot app</span>
                    </div>
                    <div className="py-1.5">
                        <span>Open with GitHub Desktop</span>
                    </div>
                    <div className="py-1.5">
                        <span>Download ZIP</span>
                    </div>
                </div>
            </div>
            <div>

            </div>
        </div>
    )
}