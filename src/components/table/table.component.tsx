import { EmptyResult, TableListView, Checkbox, SortButton, SpinnerTable, Pagination, Button } from 'loglines-component'
import { ITable } from './table.interface'
import { useTable } from './table.service'
import { useTranslation } from 'react-i18next'
import './table.style.css'
import RowOptionOverlay from './component/row-option-overlay.component'

function Table<T>({
    usePagination = true,
    useFooter = true,
    colorSort = 'themes-text-gray-v5',
    ...props
}: ITable<T>) {
    const { t } = useTranslation()
    const {
        sortBy,
        sortOrder,
        generatedData,
        generatedHeaders,
        isCheckedAll,
        selectedRowIndex,
        tooltip,
        tooltipRef,
        adjustedPos,
        showListView,
        setSortColumn,
        checkboxSingleHandling,
        checkboxAllHandling,
        setSelectedRowIndex,
        handleMouseMove,
        hideTooltip,
        handleTouchStart,
    } = useTable<T>({
        data: props.data,
        headers: props.headers,
        checkboxVisible: props.checkboxVisible,
        checkboxDataHandling: props.checkboxDataHandling,
        tabFilterItem: props.tabFilterItem,
        resetCheckedInitialValue: props.resetCheckedInitialValue,
        useListView: props.useListView,
    })
    const loadingMessage = `Loading ${props.moduleTitle} Data . . .`
    const notFoundMessage = `No data found`
    const dataTestIdComponent = props?.dataTestId
        ? `${props.dataTestId}_TABLE`
        : ''

    const lastThreeIndices =
        generatedData.length > 3
            ? generatedData
                  .slice(-3)
                  .map((_, idx) => generatedData.length - 3 + idx)
            : generatedData.map((_, idx) => idx)

    const empityResultComponent = props.customEmpityResultComponent ? (
        props.customEmpityResultComponent
    ) : (
        <EmptyResult
            className={props.emptyResultClassname}
            disableIllustration={props.disableErrorIllustration}
            message={notFoundMessage}
            imgVariant={props.emptyResultImageVariant || 'default'}
            imgClassName={props.emptyResultImageClassname || ''}
        />
    )

    const listView =
        showListView && props.listViewHeader ? (
            <>
                <TableListView<T>
                    loading={props.loading}
                    data={props.data}
                    headers={props.listViewHeader}
                    onRowClick={(data, index) => {
                        if (props.listViewOnRowClick) {
                            props.listViewOnRowClick(data, index)
                            return
                        }

                        if (props.onRowClick) {
                            props.onRowClick(data, index)
                            return
                        }
                    }}
                    moduleTitle={props.moduleTitle}
                    emptyResultImageVariant={props.emptyResultImageVariant}
                />
            </>
        ) : (
            <></>
        )

    const table = (
        <table
            className={`table-master css-table-master table-auto ${
                props.loading || props.data.length < 1 ? ' h-full' : ''
            }`}
            id="table-master"
        >
            <thead className="thead-master">
                <tr className="tr-master">
                    {props.rowOptionComponent &&
                        props?.isPrefixOptionComponent === true && (
                            <th
                                key={'header-empty'}
                                className={`th-expandable`}
                            ></th>
                        )}

                    {!props.checkboxVisible ? (
                        <></>
                    ) : (
                        <th className="th-master css-th-master sticky-column checkboxEnable w-[10px]">
                            <Checkbox
                                onChecked={(x: boolean) => {
                                    checkboxAllHandling(x)
                                }}
                                useFormik
                                isChecked={isCheckedAll}
                            />
                        </th>
                    )}

                    {generatedHeaders.map((data, idx) => {
                        const classColumnActive =
                            sortBy === data.accessor ? 'sort-active' : ''
                        const sortEnable =
                            data.sort === undefined ? true : data.sort
                        const label = data.labelTranslation
                            ? t(data.labelTranslation)
                            : data.label
                        const header =
                            data.showLabel === false ? (
                                <></>
                            ) : data.customHeader ? (
                                data.customHeader()
                            ) : (
                                label
                            )

                        const width = data.width ? data.width + 'px' : ''

                        const minWidth = data.minWidth
                            ? data.minWidth + 'px'
                            : ''

                        return (
                            <th
                                key={'header-' + idx}
                                className={`th-master css-th-master`}
                                style={{
                                    width: width,
                                    minWidth: minWidth,
                                }}
                            >
                                <div
                                    key={data.accessor}
                                    className={`${classColumnActive} 
                                ${data?.headerClassName || ''}
                                ${
                                    sortBy === data.accessor
                                        ? colorSort
                                        : 'themes-text-gray-v5'
                                }
                                css-th-master-div`}
                                >
                                    {header}
                                    {!sortEnable ? null : (
                                        <SortButton
                                            key={'sortButton-' + idx}
                                            columnKey={data.accessor}
                                            sortKey={sortBy}
                                            sortOrder={sortOrder}
                                            onClick={(accessor) => {
                                                setSortColumn(
                                                    accessor,
                                                    sortOrder === 'asc'
                                                )
                                            }}
                                        />
                                    )}
                                    {data.textTooltip &&
                                        data.textTooltip !== '' && (
                                            <div
                                                className="ri-information-fill"
                                                aria-describedby="tooltip"
                                                onMouseMove={(e) =>
                                                    handleMouseMove(
                                                        e,
                                                        data.textTooltip ?? ''
                                                    )
                                                }
                                                onMouseLeave={hideTooltip}
                                                onTouchStart={(e) =>
                                                    handleTouchStart(
                                                        e,
                                                        data.textTooltip ?? ''
                                                    )
                                                }
                                                onTouchEnd={() => {}} // no-op, hiding handled via timeout
                                            ></div>
                                        )}
                                </div>
                            </th>
                        )
                    })}

                    {props.rowOptionComponent &&
                        !props.isPrefixOptionComponent && (
                            <th
                                key={'header-empty'}
                                className={`th-expandable`}
                            ></th>
                        )}
                </tr>
            </thead>
            <tbody>
                {props.loading === true ? (
                    <tr>
                        <td
                            colSpan={
                                generatedHeaders.length +
                                (props.checkboxVisible ? 1 : 0) +
                                (props.rowOptionComponent ? 1 : 0)
                            }
                        >
                            <SpinnerTable message={loadingMessage} />
                        </td>
                    </tr>
                ) : !props.data.length ? (
                    <tr>
                        <td
                            colSpan={
                                generatedHeaders.length +
                                (props.checkboxVisible ? 1 : 0) +
                                (props.rowOptionComponent ? 1 : 0)
                            }
                        >
                            {empityResultComponent}
                        </td>
                    </tr>
                ) : (
                    generatedData.map((row: any, rowIdx) => {
                        const selectedClass =
                            row['selected'] === true ? 'tr-selected' : ''
                        const cursor = props.onRowClick ? 'cursor-pointer' : ''
                        const selectedChBg =
                            row['selected'] === false
                                ? 'themes-bg-white'
                                : 'themes-bg-brand-v2'

                        const isLastRow =
                            generatedData.length >= 10 &&
                            lastThreeIndices.includes(rowIdx)
                        return (
                            <tr
                                key={'row-' + rowIdx}
                                className={`${selectedClass} ${cursor} tr-master `}
                            >
                                {props?.rowOptionComponent &&
                                    props?.isPrefixOptionComponent === true && (
                                        <RowOptionOverlay<T>
                                            {...(props?.rowOptionOverlayProps ||
                                                {})}
                                            data={row}
                                            isLastRow={isLastRow}
                                            rowOptionComponent={
                                                props.rowOptionComponent
                                            }
                                            className={`${props.classNameRowOptionOverlay}`}
                                            isPrefixOptionComponent={
                                                props?.isPrefixOptionComponent
                                            }
                                        />
                                    )}

                                {!props.checkboxVisible ? (
                                    <></>
                                ) : (
                                    <td
                                        className={`td-master css-td-master sticky-column ${selectedChBg} checkboxEnable`}
                                    >
                                        <Checkbox
                                            isChecked={row['selected']}
                                            onChecked={(isChecked: boolean) => {
                                                checkboxSingleHandling(
                                                    isChecked,
                                                    row,
                                                    rowIdx
                                                )
                                            }}
                                        />
                                    </td>
                                )}
                                {props.headers.map((col, idx) => {
                                    const accessor = col.accessor
                                    let data: any = null
                                    if (accessor.includes('.')) {
                                        const accessorArray =
                                            accessor.split('.')
                                        data = row
                                        for (const key of accessorArray) {
                                            data = data?.[key]
                                        }
                                    } else {
                                        data = row[accessor]
                                    }

                                    const width = col.width
                                        ? col.width + 'px'
                                        : ''
                                    const minWidth = col.minWidth
                                        ? col.minWidth + 'px'
                                        : ''
                                    const height = col.height
                                        ? col.height + 'px'
                                        : ''
                                    const cursor = !col.disableRowClick
                                        ? ''
                                        : '!cursor-default'
                                    return (
                                        <td
                                            className={`td-master css-td-master 
                                    ${col?.tdClassName} 
                                    ${cursor} 
                                    ${
                                        selectedRowIndex === rowIdx
                                            ? `${props.classNameonRowClick}`
                                            : ''
                                    }`}
                                            key={'col-' + idx}
                                            onClick={() => {
                                                const { selected, ...values } =
                                                    row

                                                setSelectedRowIndex(rowIdx)

                                                props.onRowClick &&
                                                    !col.disableRowClick &&
                                                    props.onRowClick(
                                                        values,
                                                        rowIdx
                                                    )
                                            }}
                                            style={{
                                                height: height,
                                                width: col.ellipsis
                                                    ? width
                                                    : '',
                                                minWidth: minWidth,
                                            }}
                                        >
                                            <div
                                                className={`${
                                                    col?.className || ''
                                                } 
                                        ${
                                            sortBy === accessor
                                                ? colorSort
                                                : 'themes-text-gray-v5'
                                        }
                                         max-w-[250px] overflow-hidden text-ellipsis flex items-center`}
                                            >
                                                {!col.customBuild
                                                    ? data !== ''
                                                        ? data
                                                        : '-'
                                                    : col.customBuild(
                                                          data,
                                                          row,
                                                          undefined,
                                                          undefined,
                                                          undefined,
                                                          rowIdx
                                                      )}
                                            </div>
                                        </td>
                                    )
                                })}

                                {/* If use row options */}
                                {props?.rowOptionComponent &&
                                    !props.isPrefixOptionComponent && (
                                        <RowOptionOverlay<T>
                                            {...(props?.rowOptionOverlayProps ||
                                                {})}
                                            data={row}
                                            isLastRow={isLastRow}
                                            rowOptionComponent={
                                                props.rowOptionComponent
                                            }
                                            className={
                                                props.classNameRowOptionOverlay
                                            }
                                        />
                                    )}
                            </tr>
                        )
                    })
                )}
            </tbody>
        </table>
    )

    const renderData = () => {
        if (showListView) return listView
        else return table
    }

    return (
        <>
            <div
                className={`${props.className} h-full flex flex-col overflow-auto`}
            >
                <div className={`flex-1 ${props?.containerClassname}`}>
                    {/* Tooltip */}
                    {props.useTooltip && tooltip.visible && (
                        <div
                            ref={tooltipRef}
                            role="tooltip"
                            className="fixed z-50 themes-bg-gray-v6 themes-text-gray-v1 text-[10px] w-[100px] rounded px-2 py-1 pointer-events-none shadow-md"
                            style={{
                                top: `${adjustedPos.y}px`,
                                left: `${adjustedPos.x + 10}px`,
                            }}
                        >
                            {tooltip.text}
                        </div>
                    )}

                    {/* {props.loading === true ? (
                        <SpinnerTable message={loadingMessage} />
                    ) : !props.data.length ? (
                        empityResultComponent
                    ) : (
                        renderData()
                    )} */}

                    {renderData()}
                </div>
            </div>

            {usePagination ? (
                <div className="css-table-master-footer border-t themes-border-color flex items-center justify-between">
                    <Pagination
                        meta={props.meta}
                        meta2={props.meta2}
                        meta3={props.meta3}
                        btnClassName={props.btnClassName}
                        previousHandling={(page) => {
                            props?.previousHandling &&
                                props.previousHandling(page)
                        }}
                        nextHandling={(page) => {
                            props?.nextHandling && props.nextHandling(page)
                        }}
                        dataTestId={dataTestIdComponent}
                    />
                    <div className="m-2 flex gap-2">
                        {props.additionalButtonBottom}
                        {props.enableExport ? (
                            <Button
                                isLoading={
                                    props.exportButtonLoading &&
                                    props.exportButtonLoading
                                }
                                label={
                                    props.labelButtonExport ||
                                    t('action.generate_report').toUpperCase()
                                }
                                onClick={() => {
                                    props.exportModalService &&
                                        props.exportModalService.openModalHandling()
                                    props.exportButtonOnClick &&
                                        props.exportButtonOnClick()
                                }}
                                variant={props.variantButtonExport || 'default'}
                                data-testid={
                                    dataTestIdComponent &&
                                    `${dataTestIdComponent}_GENERATE_REPORT`
                                }
                            />
                        ) : (
                            ''
                        )}
                    </div>
                </div>
            ) : (
                useFooter && (
                    <div className="css-table-master-footer border-t themes-border-color flex items-center justify-end">
                        <div className="m-2 flex gap-2">
                            {props.additionalButtonBottom}
                            {props.enableExport ? (
                                <Button
                                    isLoading={
                                        props.exportButtonLoading &&
                                        props.exportButtonLoading
                                    }
                                    label={
                                        props.labelButtonExport ||
                                        t(
                                            'action.generate_report'
                                        ).toUpperCase()
                                    }
                                    onClick={() => {
                                        props.exportModalService &&
                                            props.exportModalService.openModalHandling()
                                        props.exportButtonOnClick &&
                                            props.exportButtonOnClick()
                                    }}
                                    variant={
                                        props.variantButtonExport || 'default'
                                    }
                                    data-testid={
                                        dataTestIdComponent &&
                                        `${dataTestIdComponent}_GENERATE_REPORT`
                                    }
                                />
                            ) : (
                                ''
                            )}
                        </div>
                    </div>
                )
            )}
        </>
    )
}

export default Table
