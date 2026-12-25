export function FileSearch({ files, q }) {
    return (
        <div className=" absolute w-100 top-0 z-10 overflow-y-auto left-50 h-auto max-h-[60vh] max-w-[100vw] bg-black rounded-md p-3 border border-[#3d444d]">
            {files.filter(item => item.name.toLowerCase().includes(q.toLowerCase())).length > 0 ? <div className="p-2">
                {files.filter(item => item.name.toLowerCase().includes(q.toLowerCase())).map(item => (
                    <div className="text-[#f0f6fc] text-sm flex items-center gap-2 px-2 py-1.5" key={item.sha}>
                        {item.type === "file" ? <svg
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-file color-fg-muted"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            fill="#9198a1"
                            style={{ verticalAlign: "text-bottom" }}
                        >
                            <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                        </svg> : <svg
                            aria-hidden="true"
                            focusable="false"
                            className="octicon octicon-file-directory-fill icon-directory"
                            viewBox="0 0 16 16"
                            width={16}
                            height={16}
                            fill="#9198a1"
                            style={{ verticalAlign: "text-bottom" }}
                        >
                            <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                        </svg>}
                        {item.name}
                    </div>
                ))}
            </div> : <div className="text-xs text-[#f0f6fc]">
                No matches found.
            </div>}
        </div>
    )
}