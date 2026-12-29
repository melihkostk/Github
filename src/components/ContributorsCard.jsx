export function ContributorsCard({ name, avatar }) {
    return (
        <div className="flex items-center">
            <img data-component="Avatar" className="mr-2 shrink-0 prc-Avatar-Avatar-0xaUi rounded-full" alt={name} width={24} height={24} style={{ "--avatarSize-regular": "24px" }} src={avatar} data-testid="github-avatar" />
            <p className="text-sm text-[#f0f6fc] font-medium">{name}</p>
        </div>
    )
}