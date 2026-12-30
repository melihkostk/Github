export function FileMenu() {
    return <div className="absolute z-10 top-9 w-40 left-0 bg-black rounded-xl py-2 border border-[#3d444d]">
        <div className="flex items-center px-2 py-1.5 mr-2">
            <span className="mr-2">
                <svg
                    data-component="Octicon"
                    aria-hidden="true"
                    focusable="false"
                    className="octicon octicon-plus"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="#9198a1"
                    style={{ verticalAlign: "text-bottom" }}
                >
                    <path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z" />
                </svg>
            </span>
            <span className="text-[#f0f6fc] text-sm">Create new file</span>
        </div>
        <div className="flex items-center px-2 py-1.5 mr-2">
            <span className="mr-2">
                <svg
                    data-component="Octicon"
                    aria-hidden="true"
                    focusable="false"
                    className="octicon octicon-upload"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="#9198a1"
                    style={{ verticalAlign: "text-bottom" }}
                >
                    <path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z" />
                    <path d="M11.78 4.72a.749.749 0 1 1-1.06 1.06L8.75 3.811V9.5a.75.75 0 0 1-1.5 0V3.811L5.28 5.78a.749.749 0 1 1-1.06-1.06l3.25-3.25a.749.749 0 0 1 1.06 0l3.25 3.25Z" />
                </svg>
            </span>
            <span className="text-[#f0f6fc] text-sm">Upload files</span>
        </div>
    </div>
}