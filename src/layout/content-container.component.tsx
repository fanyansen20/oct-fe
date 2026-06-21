import './layout.style.css'

export default function ContentContainer({
    children,
}: {
    children: React.ReactElement
}): React.ReactElement {
    return (
        <div className="container-global content-full-height flex">
            <div className="flex flex-grow flex-col w-[calc(100svw-20rem)] sm:w-[calc(100svw-4rem)]">
                {children}
            </div>
        </div>
    )
}