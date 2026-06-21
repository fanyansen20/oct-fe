import { IPagination, ITabItem, ITableListViewColumn, IUseModal, IVariantButton } from 'loglines-component'
import moment from 'moment'
import { TranslationCode } from 'types/translation-code'

export type RowOptionOverlayProps<T = {}> = IRowOptionOverlay<T>
export interface IRowOptionOverlay<T = {}> {
    data: T
    rowOptionComponent: (data: T, closeHandling: () => void) => JSX.Element
    isLastRow?: boolean
    className?: string
    isPrefixOptionComponent?: boolean
}

export interface ITableColumn<T = {}> {
    label: string
    labelTranslation?: TranslationCode
    accessor: string
    sort?: boolean // default true
    showLabel?: boolean // default true
    exportColumn?: boolean // default true
    exportValue?: (rowData: T) => string
    customBuild?: (
        data: string,
        rowData?: T,
        additionalData1?: any,
        additionalData2?: any,
        setHandle?: any,
        idx?: number,
        value?: string
    ) => React.ReactElement | string
    customHeader?: (
        data?: any // only for expandable table
    ) => React.ReactElement | string
    headerClassName?: string
    className?: string
    tdClassName?: string
    ellipsis?: boolean
    width?: number
    minWidth?: number
    height?: number
    isComponent?: boolean
    disableRowClick?: boolean
    formatDate?: moment.MomentFormatSpecification
    textTooltip?: string
}

export interface ITable<T = {}> extends IPagination, IGenerateReport {
    data: T[]
    headers: ITableColumn<T>[]
    loading: boolean
    moduleTitle: string
    checkboxVisible?: boolean
    tabFilterItem?: ITabItem
    additionalButtonBottom?: JSX.Element
    containerClassname?: string
    resetCheckedInitialValue?: T[]
    usePagination?: boolean
    useFooter?: boolean
    exportButtonLoading?: boolean
    colorSort?: string
    disableErrorIllustration?: boolean
    exportButtonOnClick?: () => void
    onRowClick?: (data: T, idx: number) => void
    checkboxDataHandling?: (data: T[]) => void
    rowOptionComponent?: (rowData: T, closeHandling: () => void) => JSX.Element
    rowOptionOverlayProps?: React.HTMLProps<HTMLDivElement>
    isPrefixOptionComponent?: boolean
    classNameRowOptionOverlay?: string
    classNameonRowClick?: string

    // Empty result component
    customEmpityResultComponent?: JSX.Element
    emptyResultClassname?: string
    emptyResultImageVariant?: 'default' | 'orange'
    emptyResultImageClassname?: string

    // Use tooltip on header
    useTooltip?: boolean

    // use list view on small screen
    useListView?: boolean
    listViewHeader?: ITableListViewColumn<T>[]
    listViewOnRowClick?: (data: T, index: number) => void
}

export interface IGenerateReport {
    enableExport?: boolean
    exportModalService?: IUseModal
    labelButtonExport?: string
    variantButtonExport?: IVariantButton
}

export interface IUseTable<T>
    extends Pick<
        ITable<T>,
        | 'data'
        | 'headers'
        | 'checkboxVisible'
        | 'checkboxDataHandling'
        | 'tabFilterItem'
        | 'resetCheckedInitialValue'
        | 'useListView'
    > {}
