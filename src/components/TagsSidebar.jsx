export function TagsSidebar() {
    return (
        <div className="p-2 flex flex-col h-screen w-74 border-r border-b border-[#3d444d]">
            <div className="h-full">
                <div className="flex items-center h-7">
                    <span className="mr-2">
                        <svg
                            data-component="Octicon"
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-release"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#9198a1"
                            style={{ verticalAlign: "text-bottom" }}
                        >
                            <path d="M5 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
                            <path d="M0 6.775V1.75C0 .784.784 0 1.75 0h5.025c.464 0 .91.184 1.238.513l7.76 7.76a.75.75 0 0 1-1.061 1.06l-7.76-7.76a.25.25 0 0 0-.177-.073H1.75a.25.25 0 0 0-.25.25v5.025c0 .066.026.13.073.177l3.768 3.768a.75.75 0 0 1-1.061 1.06L.513 8.013A1.75 1.75 0 0 1 0 6.775m7 5.475a.75.75 0 0 1 .75-.75h7.5a.75.75 0 1 1 0 1.5h-7.5a.75.75 0 0 1-.75-.75m.75 2.25h4.5a.75.75 0 1 1 0 1.5h-4.5a.75.75 0 1 1 0-1.5" />
                        </svg>
                    </span>
                    <span className="text-sm text-[#f0f6fc]">Releases</span>
                </div>
                <div className="flex items-center h-7">
                    <span className="mr-2">
                        <svg
                            data-component="Octicon"
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-tag"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#9198a1"
                            style={{ verticalAlign: "text-bottom" }}
                        >
                            <path d="M1 7.775V2.75C1 1.784 1.784 1 2.75 1h5.025c.464 0 .91.184 1.238.513l6.25 6.25a1.75 1.75 0 0 1 0 2.474l-5.026 5.026a1.75 1.75 0 0 1-2.474 0l-6.25-6.25A1.752 1.752 0 0 1 1 7.775Zm1.5 0c0 .066.026.13.073.177l6.25 6.25a.25.25 0 0 0 .354 0l5.025-5.025a.25.25 0 0 0 0-.354l-6.25-6.25a.25.25 0 0 0-.177-.073H2.75a.25.25 0 0 0-.25.25ZM6 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
                        </svg>
                    </span>
                    <span className="text-sm text-[#f0f6fc]">Tags</span>
                </div>
            </div>
            <div className="flex items-center border-t border-[#3d444d] sticky pt-3 pb-2 bottom-0">
                <span
                    data-component="leadingVisual"
                    className="prc-Button-Visual-YNt2F mr-2 prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq"
                >
                    <svg
                        data-component="Octicon"
                        aria-hidden="true"
                        focusable="false"
                        className="octicon octicon-sidebar-expand"
                        viewBox="0 0 16 16"
                        width="16"
                        height="16"
                        fill="#9198a1"
                        style={{ verticalAlign: "text-bottom" }}
                    >
                        <path d="m4.177 7.823 2.396-2.396A.25.25 0 0 1 7 5.604v4.792a.25.25 0 0 1-.427.177L4.177 8.177a.25.25 0 0 1 0-.354Z" />
                        <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25H9.5v-13Zm12.5 13a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25H11v13Z" />
                    </svg>
                </span>
                <span className="text-sm text-[#f0f6fc]">
                    Collapse sidebar
                </span>
            </div>
        </div>
    )
}