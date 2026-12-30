import { Link } from "react-router"

export function ContributorsCard({ name, avatar, page }) {
    return (
        <div  className={`flex items-center ${page === "watchers" ? "pb-4 border-b border-[#3d444d]" : ""}`}>
            <img data-component="Avatar" className="mr-2 shrink-0 prc-Avatar-Avatar-0xaUi rounded-full" alt={name} width={page === "watchers" ? 48 : 24} height={24} style={{ "--avatarSize-regular": "24px" }} src={avatar} data-testid="github-avatar" />
            <Link to={`/${name}`} className={`font-medium ${page === "watchers" ? "text-base text-[#4493f8] hover:underline" : "text-sm text-[#f0f6fc]"}`}>{name}</Link>
        </div>
    )
}