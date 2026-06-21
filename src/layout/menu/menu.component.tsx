/* eslint-disable no-unused-vars */
import { IMenu, IRoute } from 'common/common.interface'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import MenuHover from './menu-hover.component'
import Submenu from './submenu.component'
import { useDispatch } from 'react-redux'
import { setMenuHover } from 'layout/layout.slice'

export default function Menu({
    action,
    path,
    showName,
    icon,
    text,
    expandable,
    sub,
    openSideBar,
    Content,
}: IMenu & IRoute) {
    const dispatch = useDispatch()
    const [isHover, setIsHover] = useState(false)
    const [expand, setExpand] = useState(false)
    const [isSubModuleActive, setSubModuleActive] = useState(false)
    const location = useLocation()
    const currentURL = location.pathname

    // is module active?
    const active = isSubModuleActive
        ? isSubModuleActive
        : currentURL?.includes(path)
    const menuClass = active ? 'themes-menu-active' : 'themes-menu'
    const [showMenuNameClass, setShowMenuClass] = useState(
        showName ? '' : 'hide',
    )

    const [iconDisplay, setIconDisplay] = useState('')
    const [onClickHelper, setOnClickHelper] = useState(false)

    useEffect(() => {
        if (showName) {
            setShowMenuClass('')
            setIconDisplay(`flex justify-start pr-3 pl-3  `)
            return
        }
        setShowMenuClass('hide')

        const cls =
            'flex w-full transform transition-all  translate-x-[25%]  duration-[1s] pl-[2px] '
        setIconDisplay(cls)
        setTimeout(() => {
            setIconDisplay(cls + `   `)
        }, 500)
    }, [showName])

    useEffect(() => {
        const isSMActive = !sub?.map
            ? false
            : sub.find((x) => currentURL?.includes(x.path))
              ? true
              : false

        setSubModuleActive(isSMActive)
    }, [currentURL])

    const onClickHandler = () => {
        if (expandable) {
            if (Content) {
                action(path)
            }
            setExpand(!expand)
            if (!showName) {
                openSideBar && openSideBar()
                setOnClickHelper(true)
            }
        } else {
            action(path)
        }
    }

    useEffect(() => {
        if (!showName) {
            setExpand(false)
        } else {
            if (isSubModuleActive) setExpand(true)
            if (!active) setExpand(false)
        }
    }, [showName])

    useEffect(() => {
        // open sub module when some of content is selected
        if (isSubModuleActive) setExpand(true)
        if (!active) setExpand(false)
    }, [isSubModuleActive, active, currentURL])

    useEffect(() => {
        // onclick Helper:
        // if sidebar is closed, but clicked expandable clicked
        if (onClickHelper) {
            setExpand(true)
            setOnClickHelper(false)
            return
        }
    }, [onClickHelper])

    return (
        <div
            onMouseEnter={() => {
                setIsHover(true)
                dispatch(setMenuHover(true))
            }}
            onMouseLeave={() => {
                setIsHover(false)
                dispatch(setMenuHover(true))
            }}
            className={`cursor-pointer w-full flex select-none flex-col justify-center items-center last:mb-0`}
        >
            <MenuHover show={isHover && !showName} text={text} />
            <div
                onClick={onClickHandler}
                className={`${menuClass} w-full transition-all duration-200 flex items-center rounded-[0.5rem]`}
            >
                <div
                    className={`pt-[2px] 2k:pt-[10px] 3k:pt-[18px] 4k:pt-[24px] items-center min-h-[40px] text-size-L 2k:text-size-2K 3k:text-size-3K 4k:text-size-4K ${iconDisplay}`}
                >
                    <i className={`cursor-pointer ${icon}`} />
                </div>

                <div
                    className={`${showMenuNameClass} transition-all duration-200 text-size-M font-[400] tracking-tight text-animation whitespace-nowrap`}
                >
                    {text}
                </div>
            </div>

            <div
                className={`${
                    expand ? 'max-h-[240px] ' : 'max-h-[0px] invisible'
                }  transform duration-[0.5s] w-full z-50 overflow-hidden`}
            >
                {sub
                    ?.filter((route) => route.show === true)
                    .map((child, idx) => (
                        <Submenu
                            key={`${text}-${idx}`}
                            index={idx}
                            active={currentURL?.includes(child.path)}
                            showName={true}
                            action={action}
                            {...child}
                            isSubMenu={true}
                        />
                    ))}
            </div>
        </div>
    )
}
