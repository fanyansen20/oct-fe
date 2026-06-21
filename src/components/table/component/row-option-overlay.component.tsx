import { Button, Overlay, useOverlay } from 'loglines-component'
import { RowOptionOverlayProps } from '../table.interface'

const RowOptionOverlay = <T,>({
    rowOptionComponent,
    data,
    className,
    isLastRow = false,
    ...props
}: RowOptionOverlayProps<T>) => {
    const overlayService = useOverlay()
    return (
        <>
            <td className="sticky z-[1] right-0 w-5 text-right">
                <Button
                    onClick={() => {
                        overlayService?.openOverlayHandling()
                    }}
                    icon="ri-more-2-line"
                    className="border-none w-btnIconWidth themes-bg-white"
                />
                <Overlay
                    overlayService={overlayService}
                    className={`${
                        className ? className : '!w-[10rem]'
                    } ${props.isPrefixOptionComponent ? 'row-option-overlay' : ''} css-overlay p-1 !absolute mr-[10px] ${
                        isLastRow ? 'top-[-55px]' : ''
                    }`}
                >
                    <div>
                        {rowOptionComponent(
                            data,
                            overlayService.closeOverlayHandling
                        )}
                    </div>
                </Overlay>
            </td>
        </>
    )
}

export default RowOptionOverlay
