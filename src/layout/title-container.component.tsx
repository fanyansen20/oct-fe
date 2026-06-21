
export default function Title({
    title,
    className,
    useBorderBottom = true,
}: any) {
    return (
        <div
            className={`${useBorderBottom ? 'border-b' : ''}themes-border-color ${className}`}
        >
            <div className="p-4">{title}</div>
        </div>
    )
}
