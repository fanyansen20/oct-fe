import moment from 'moment'
import { MouseEvent, TouchEvent, useEffect, useRef, useState } from 'react'
import { IUseTable } from './table.interface'

export function useTable<T>({
    data,
    headers,
    checkboxVisible,
    tabFilterItem,
    resetCheckedInitialValue,
    useListView,
    checkboxDataHandling,
}: IUseTable<T>) {
    // initial
    const [sortBy, setSortBy] = useState('')
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
    const [generatedData, setGeneratedData] = useState<T[]>([])
    const [checkedData, setCheckedData] = useState<T[]>([])
    const [isCheckedAll, setIsCheckedAll] = useState<boolean>(false)
    const [showListView, setShowListView] = useState<boolean>(false)
    const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(
        null,
    )

    /* Tooltip Feature */
    const [tooltip, setTooltip] = useState({
        visible: false,
        text: '',
        rawX: 0,
        rawY: 0,
    })
    const [adjustedPos, setAdjustedPos] = useState<{ x: number; y: number }>({
        x: 0,
        y: 0,
    })
    const tooltipRef = useRef<HTMLDivElement>(null)
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)

    // useEffect ---------------------------------------------------------------
    useEffect(() => {
        if (!tabFilterItem) {
            return
        }
        setGeneratedData(generateData(generatedData))
    }, [])

    useEffect(() => {
        // setIsCheckedAll(false)
        setGeneratedData(generateData(data))
    }, [data])

    useEffect(() => {
        setCheckedData(resetCheckedInitialValue ?? [])
    }, [resetCheckedInitialValue])
    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
        }
    }, [])

    useEffect(() => {
        return () => {
            // Clean up timeout on unmount
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
        }
    }, [])

    useEffect(() => {
        if (!useListView) {
            return
        }
        const checkViewport = () => {
            // < 768 can use table list view
            if (window.innerWidth < 768) {
                setShowListView(true)
            } else {
                setShowListView(false)
            }
        }

        checkViewport() // initial check

        window.addEventListener('resize', checkViewport)
        return () => {
            window.removeEventListener('resize', checkViewport)
        }
    }, [])
    // End useEffect -----------------------------------------------------------

    // additional function -----------------------------------------------------
    function generateData(dt: T[]) {
        if ((typeof dt === 'object' && !Array.isArray(dt)) || !dt) {
            return []
        }

        let dt_: T[] = dt

        if (tabFilterItem) {
            if (tabFilterItem.value === 'all') {
                dt_ = data.filter((d: any) => {
                    return d
                })
            } else {
                dt_ = data.filter((d: any) => {
                    if (d[tabFilterItem.key] === tabFilterItem.value) {
                        return d
                    }
                })
            }
        }

        if (checkboxVisible) {
            setIsCheckedAll(false)
            dt_ = dt_.map((dt__: any) => {
                const newObj = Object.assign({ selected: false }, dt__)
                return newObj
            })
        }
        return dt_
    }

    function getDataByAccessor(data: Record<any, any>, accessor: string) {
        if (accessor.includes('.')) {
            const accessorArray = accessor.split('.')
            for (const key of accessorArray) {
                data = data?.[key]
            }
            return data
        } else {
            return data[accessor]
        }
    }

    function setSortColumn(accessor: string, isAscending: boolean) {
        const sortOrder = !isAscending ? 'asc' : 'desc'
        setSortOrder(sortOrder)
        setSortBy(accessor)

        const formatDate = headers.find(
            (header) => header.accessor === accessor,
        )?.formatDate

        // Cek apakah nilai bisa diparsing sebagai tanggal valid
        const isDate = (value: any): boolean =>
            moment(value, formatDate, true).isValid()

        // Konversi tanggal ke Unix Timestamp (ms)
        const dateToIntSortData = (date: moment.MomentInput) =>
            moment(date, formatDate, true).isValid()
                ? moment(date, formatDate).valueOf()
                : sortOrder === 'asc'
                  ? maxDateValue + 1
                  : 0

        // Ambil nilai maksimum dari timestamp tanggal
        const maxDateValue = Math.max(
            ...generatedData.map((item: any) => {
                const val = item[accessor]
                return moment(val, formatDate, true).isValid()
                    ? moment(val, formatDate).valueOf()
                    : 0
            }),
        )

        const sortedData = [...generatedData].sort((a: any, b: any) => {
            const valA = getDataByAccessor(a, accessor)
            const valB = getDataByAccessor(b, accessor)

            // Null/undefined handling
            if (valA == null && valB != null)
                return sortOrder === 'asc' ? 1 : -1
            if (valA != null && valB == null)
                return sortOrder === 'asc' ? -1 : 1
            if (valA == null && valB == null) return 0

            // Sorting Date
            if (isDate(valA) && isDate(valB)) {
                const intA = dateToIntSortData(valA)
                const intB = dateToIntSortData(valB)
                return sortOrder === 'asc' ? intA - intB : intB - intA
            }

            // Sorting String
            if (typeof valA === 'string' && typeof valB === 'string') {
                return sortOrder === 'asc'
                    ? valA.localeCompare(valB, undefined, {
                          sensitivity: 'base',
                      })
                    : valB.localeCompare(valA, undefined, {
                          sensitivity: 'base',
                      })
            }

            // Sorting Number or Other
            if (typeof valA === 'number' && typeof valB === 'number') {
                return sortOrder === 'asc' ? valA - valB : valB - valA
            }

            // Fallback: generic comparison
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1
            if (valA < valB) return sortOrder === 'asc' ? -1 : 1
            return 0
        })

        setGeneratedData(sortedData)
    }

    function checkboxAllHandling(isChecked: boolean) {
        let checkedData_: T[] = []
        let generatedData_: T[] = []
        if (isChecked) {
            generatedData_ = generatedData.map((dt: any) => {
                return { ...dt, selected: true }
            })
            checkedData_ = generatedData.map((dt: any) => {
                // eslint-disable-next-line no-unused-vars
                const { selected, ...values } = dt
                return values
            })
        } else {
            generatedData_ = generatedData.map((dt: any) => {
                return { ...dt, selected: false }
            })
        }
        setIsCheckedAll(isChecked)
        setCheckedData(checkedData_)
        setGeneratedData(generatedData_)
        checkboxDataHandling && checkboxDataHandling(checkedData_ as T[])
    }

    function checkboxSingleHandling(
        isChecked: boolean,
        data: any,
        index: number,
    ) {
        let checkedData_ = [...checkedData]
        let generatedData_ = [...generatedData]

        if (isChecked) {
            generatedData_[index] = { ...data, selected: true }
            setGeneratedData(generatedData_)

            const { ...values } = data
            checkedData_.push(values)
        } else {
            generatedData_[index] = { ...data, selected: false }
            setGeneratedData(generatedData_)
            const idx = checkedData_.findIndex((d: any) => d?.id === data?.id)
            checkedData_.splice(idx, 1)
        }
        setCheckedData(checkedData_)
        checkboxDataHandling && checkboxDataHandling(checkedData_ as T[])
    }

    /* Tooltip Features */

    const showTooltip = (text: string, x: number, y: number) => {
        setTooltip({ visible: true, text, rawX: x, rawY: y })

        // Allow DOM to update, then measure tooltip size
        setTimeout(() => {
            const tooltipEl = tooltipRef.current
            if (tooltipEl) {
                const { offsetWidth, offsetHeight } = tooltipEl
                const screenWidth = window.innerWidth
                const screenHeight = window.innerHeight

                let posX = x - offsetWidth / 2
                let posY = y - offsetHeight - 12

                // Clamp horizontally
                posX = Math.max(
                    5,
                    Math.min(posX, screenWidth - offsetWidth - 5),
                )

                // Flip vertically if too high
                if (posY < 0) posY = y + 24

                setAdjustedPos({ x: posX, y: posY })
            }
        }, 0)
    }

    const hideTooltip = () => {
        setTooltip((prev) => ({ ...prev, visible: false }))
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }

    const handleMouseMove = (
        e: MouseEvent<HTMLDivElement, globalThis.MouseEvent>,
        text: string,
    ) => {
        showTooltip(text, e.clientX, e.clientY)
    }

    const handleTouchStart = (e: TouchEvent<HTMLDivElement>, text: string) => {
        const touch = e.touches[0]
        showTooltip(text, touch.clientX, touch.clientY)

        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(hideTooltip, 2000)
    }
    // end function -------------------------------------------------

    // return function or variable
    const generatedHeaders = headers
    return {
        generatedData,
        generatedHeaders,
        sortBy,
        sortOrder,
        showListView,
        selectedRowIndex,
        checkedData,
        isCheckedAll,
        tooltip,
        tooltipRef,
        adjustedPos,
        setSortColumn,
        checkboxSingleHandling,
        checkboxAllHandling,
        setIsCheckedAll,
        setSelectedRowIndex,
        handleMouseMove,
        hideTooltip,
        handleTouchStart,
    }
}
