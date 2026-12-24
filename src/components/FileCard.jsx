export function FileCard() {
    return (
        <div className="flex items-center justify-between border-b border-[#3d444d] py-2">
            <div className="flex items-center pl-4 gap-2">
                <span>
                    <svg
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
                    </svg>
                </span>
                <span className="text-sm text-[#f0f6fc]">public</span>
            </div>
            <div className="text-[#9198a1] text-sm">
                <p>first commit</p>
            </div>
            <div className="pr-2 text-[#9198a1] text-sm">
                <p>2 days ago</p>
            </div>
        </div>
    )
}