interface ISortButton {
    sortOrder: 'asc' | 'desc'
    columnKey: string
    sortKey: string

    // eslint-disable-next-line no-unused-vars
    onClick: (accessor: string) => void
}

const SortButton = ({
    sortOrder,
    columnKey,
    sortKey,
    onClick,
}: ISortButton) => {
    const isActive = sortKey === columnKey
    return (
        <div
            onClick={() => onClick(columnKey)}
            className={`sort-button css-sort-button flex justify-between items-center  ${
                !isActive ? 'border-color' : 'border-color-active'
            }`}
        >
            <i
                className={`${
                    sortKey !== columnKey
                        ? 'ri-subtract-line pt-[4px] ml-[1px]'
                        : sortKey === columnKey && sortOrder === 'desc'
                          ? 'ri-arrow-down-s-line pt-[3px] active'
                          : 'hidden'
                }`}
            ></i>
            <i
                className={`${
                    sortKey !== columnKey
                        ? 'hidden'
                        : sortKey === columnKey && sortOrder === 'desc'
                          ? 'hidden'
                          : 'ri-arrow-up-s-line pt-[3px] active'
                }`}
            ></i>
        </div>
    )
}

export default SortButton
