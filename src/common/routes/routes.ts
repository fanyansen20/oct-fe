import { IRoute } from 'common/common.interface'
import AssessorCoachingTracker from 'pages/assessor-coaching-tracker/assessor-coaching-tracker.component'
import AdminCoachingTracker from 'pages/admin-coaching-tracker/admin-coaching-tracker.component'
import DetailAssessment from 'pages/admin-coaching-tracker/detail-assessment/detail-assessment.component'
import AssessorDetailAssessment from 'pages/assessor-coaching-tracker/detail-assessment/assessor-detail-assessment.component'
import CoachingReport from 'pages/coaching-report/coaching-report.component'
import ManageUser from 'pages/manage-user/manage-user.component'
import SetupForm from 'pages/manage-user/setup-form/setup-admin.component'
import { store } from 'store'
import CareBuddyManageUser from 'pages/manage-user-care-buddy/manage-user-care-buddy.component'
import Case from 'pages/case/case.component'
import CaseDetails from 'pages/case/case-detail/case-detail.component'
import Attendance from 'pages/attendance/attendance.componennt'
import CrewCareReport from 'pages/crew-care-report/crew-care-report.component'
import { Dashboard } from 'pages/dashboard/dashboard.component'

export const getRoutes = (): IRoute[] => {
    const currentRole = store.getState().login.data?.role;
    const setModule = (currentRole: string) => {
        switch(currentRole){
            case 'assessor':
                return AssessorCoachingTracker
            case 'primary_admin':
                return AdminCoachingTracker
            case 'training_admin': 
                return AdminCoachingTracker
            case 'primary_admin_buddy':
                return Case
            case 'admin_buddy':
                return Case
            case 'care_buddy':
                return Case
            default:
                return Dashboard
        }
    }
    return [
        {
            path: '/',
            text: '',
            Content: setModule(currentRole ?? ''),
            show: false,
            icon: 'ri-dashboard-line',
            roles: ['training_admin', 'assessor', 'primary_admin', 'primary_admin_buddy', 'care_buddy', 'admin_buddy'],
        },

        // TRAINING ADMIN
        {
            path: '/coaching-tracker',
            text: 'Coaching Tracker',
            Content: AdminCoachingTracker,
            show: true,
            icon: 'ri-presentation-line',
            roles: ['training_admin', 'primary_admin'],
        },
        {
            path: '/coaching-tracker/:id',
            text: 'Coaching Tracker',
            Content: DetailAssessment,
            show: false,
            roles: ['training_admin', 'primary_admin'],
        },
        {
            path: '/coaching-tracker/create',
            text: 'Coaching Tracker',
            Content: DetailAssessment,
            show: false,
            roles: ['training_admin', 'primary_admin'],
        },

        // ASSESSOR
        {
            path: '/assessor-coaching-tracker',
            text: 'Coaching Tracker',
            Content: AssessorCoachingTracker,
            show: true,
            icon: 'ri-presentation-line',
            roles: ['assessor'],
        },
        {
            path: '/assessor-coaching-tracker/:id',
            text: 'Coaching Tracker',
            Content: AssessorDetailAssessment,
            show: false,
            icon: 'ri-presentation-line',
            roles: ['assessor'],
        },

        // MANAGE USER
        {
            path: '/manage-user',
            text: 'Manage User',
            Content: ManageUser,
            show: true,
            icon: 'ri-user-line',
            roles: ['training_admin', 'primary_admin'],
        },
        {
            path: 'manage-user/setup',
            text: 'Manage User',
            Content: SetupForm,
            show: false,
            roles: ['training_admin', 'primary_admin'],
        },

        // TRAINING REPORT
        {
            path: '/coaching-report',
            text: 'Report',
            Content: CoachingReport,
            show: true,
            icon: 'ri-file-2-line',
            roles: ['training_admin', 'primary_admin'],
        },

        // Catch-all route
        {
            path: '*',
            text: '404',
            show: false,
            roles: ['training-admin', 'assessor', 'primary-admin', 'primary_admin_buddy', 'admin_buddy', 'care_buddy',],
        },

        // CAREBUDDY MODULES
        // Care Buddy Manage User
        {
            path: '/case',
            text: 'Case List',
            Content: Case,
            show: true,
            icon: 'ri-health-book-line',
            roles: ['primary_admin_buddy', 'admin_buddy', 'care_buddy'],
        },
        {
            path: '/case/details/:id',
            text: 'Case Details',
            Content: CaseDetails,
            show: false,
            icon: 'ri-health-book-line',
            roles: ['primary_admin_buddy', 'admin_buddy', 'care_buddy'],
        },

         // ATTENDANCE
        {
            path: '/attendance',
            text: 'Attendance',
            Content: Attendance,
            show: true,
            icon: 'ri-list-check-3',
            roles: ['primary_admin_buddy', 'admin_buddy', 'care_buddy'],
        },
        {
            path: '/care-buddy-manage-user',
            text: 'Care Buddy Manage User',
            Content: CareBuddyManageUser,
            show: true,
            icon: 'ri-user-line',
            roles: ['primary_admin_buddy', 'admin_buddy',],
        },
        {
            path: '/crew-care-report',
            text: 'Crew Care Report',
            Content: CrewCareReport,
            show: true,
            icon: 'ri-file-2-line',
            roles: ['primary_admin_buddy', 'admin_buddy'],
        },
    ]
}

