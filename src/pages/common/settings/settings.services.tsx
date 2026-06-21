import { ThemeType } from 'common/common.interface'
import { currentThemeSelector, setTheme } from 'config/config.slice'
import { IDropdownItem } from 'loglines-component'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'

export const availableThemes: IDropdownItem<ThemeType>[] = [
    { label: 'Dark Sapphire Blue', value: 'dark-sapphire-blue-themes' },
    { label: 'Dark Teal', value: 'dark-teal-themes' },
    { label: 'Bright Sky Blue', value: 'bright-sky-blue-themes' },
]

export const useThemes = () => {
    const dispatch = useDispatch()

    const currentThemes = useSelector(currentThemeSelector)

    const [themes] = useState<IDropdownItem<ThemeType>[]>(availableThemes)
    const [selectedThemes, setSelectedThemes] =
        useState<IDropdownItem<ThemeType>>()

    useEffect(() => {
        themes.forEach((d) => {
            if (currentThemes && d.value === currentThemes) {
                setSelectedThemes(d)
            }
        })
    }, [currentThemes])

    const themesChangesHandling = (val: IDropdownItem<ThemeType>) => {
        dispatch(setTheme(val.value as ThemeType))
    }

    return {
        themes,
        selectedThemes,
        themesChangesHandling,
    }
}
