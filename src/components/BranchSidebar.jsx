export function BranchSidebar() {
    return (
        <div className="p-2 h-screen w-64 flex flex-col border-b border-r border-[#3d444d]">
            <div className="flex-1 overflow-y-auto">
            <div className="text-sm text-[#f0f6fc] h-8 flex gap-2 items-center px-2">
                <svg data-component="Octicon" aria-hidden="true" focusable="false" className="octicon octicon-git-branch" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" style={{ verticalAlign: 'text-bottom' }}>
                    <path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" />
                </svg>
                <span>Branches</span>
            </div>
            <div className="text-sm text-[#f0f6fc] h-8 flex gap-2 items-center px-2">
                <svg
                    data-component="Octicon"
                    aria-hidden="true"
                    focusable="false"
                    className="octicon octicon-person"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="currentColor"
                    style={{ verticalAlign: 'text-bottom' }}
                >
                    <path d="M10.561 8.073a6.005 6.005 0 0 1 3.432 5.142.75.75 0 1 1-1.498.07 4.5 4.5 0 0 0-8.99 0 .75.75 0 0 1-1.498-.07 6.004 6.004 0 0 1 3.431-5.142 3.999 3.999 0 1 1 5.123 0ZM10.5 5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z" />
                </svg>
                <span>Yours</span>
            </div>
            <div className="text-sm text-[#f0f6fc] h-8 flex gap-2 items-center px-2">
                <svg
                    data-component="Octicon"
                    aria-hidden="true"
                    focusable="false"
                    className="octicon octicon-clock"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="currentColor"
                    style={{ verticalAlign: 'text-bottom' }}
                >
                    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm7-3.25v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5a.75.75 0 0 1 1.5 0Z" />
                </svg>
                <span>Active</span>
            </div>
            <div className="text-sm text-[#f0f6fc] h-8 flex gap-2 items-center px-2">
                <svg
                    data-component="Octicon"
                    aria-hidden="true"
                    focusable="false"
                    className="octicon octicon-history"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="currentColor"
                    style={{ verticalAlign: 'text-bottom' }}
                >
                    <path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z" />
                </svg>
                <span>Stale</span>
            </div>
            <div className="text-sm text-[#f0f6fc] h-8 flex gap-2 items-center px-2">
                <svg
                    data-component="Octicon"
                    aria-hidden="true"
                    focusable="false"
                    className="octicon octicon-list-unordered"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="currentColor"
                    style={{ verticalAlign: 'text-bottom' }}
                >
                    <path d="M5.75 2.5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5Zm0 5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5Zm0 5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5ZM2 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm1-6a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM2 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
                </svg>
                <span>All</span>
            </div>
            </div>
            <div className="text-sm text-[#f0f6fc] h-8 flex gap-2 items-center px-2 sticky bottom-0 border-t border-[#3d444d] pt-2">
                <span>
                    <svg
                        data-component="Octicon"
                        aria-hidden="true"
                        focusable="false"
                        className="octicon octicon-sidebar-expand"
                        viewBox="0 0 16 16"
                        width="16"
                        height="16"
                        fill="#9198a1"
                        style={{ verticalAlign: 'text-bottom' }}
                    >
                        <path d="m4.177 7.823 2.396-2.396A.25.25 0 0 1 7 5.604v4.792a.25.25 0 0 1-.427.177L4.177 8.177a.25.25 0 0 1 0-.354Z" />
                        <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25H9.5v-13Zm12.5 13a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25H11v13Z" />
                    </svg>
                </span>
                <span>
                    Collapse sidebar
                </span>
            </div>
        </div>
    )
}