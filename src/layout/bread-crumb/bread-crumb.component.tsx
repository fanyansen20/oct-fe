import { IBreadCrumb } from './bread-crumb.interface'
import './bread-crumb.style.css'
import { useLocation } from 'react-router-dom'
import { useBreadCrumb } from './bread-crumb.service'

const BreadCrumb = ({ paths }: IBreadCrumb) => {
    const location = useLocation()
    const currentPath = paths?.length === 0 ? '/' : location.pathname

    const { route } = useBreadCrumb(currentPath)
    const customBreadcrumbText =
        route.customBreadcrumbText && route.customBreadcrumbText(location.state)

    return (
        <div className="bread-crumb flex items-center">
            <div className="sm:mt-1 themes-breadcrumb text-white text-lg font-normal">
                {customBreadcrumbText || route.breadcrumbText || route.text}
            </div>
        </div>
    )
}

export default BreadCrumb
