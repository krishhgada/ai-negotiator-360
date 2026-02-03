import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';
import { NegotiationLayout } from '../layouts/NegotiationLayout';

// Import all page components
import { LandingPage } from '../components/LandingPage';
import { LoginPage } from '../components/auth/LoginPage';
import { SignupPage } from '../components/auth/SignupPage';
import { ForgotPasswordPage } from '../components/auth/ForgotPasswordPage';
import { PasswordResetPage } from '../components/auth/PasswordResetPage';
import { EmailVerificationPage } from '../components/auth/EmailVerificationPage';
import { ProfileCompletion } from '../components/auth/ProfileCompletion';
import { Dashboard } from '../components/Dashboard';
import { Settings } from '../components/Settings';
import { JobOfferForm } from '../components/JobOfferForm';
import { SpecialCircumstancesV2 } from '../components/SpecialCircumstancesV2';
import { NegotiationCommandCenter } from '../components/NegotiationCommandCenter';
import { ExecutionStrategy } from '../components/ExecutionStrategy';
import { CoachMode } from '../components/CoachMode';

export const router = createBrowserRouter([
    // Public Routes
    {
        path: '/',
        element: (
            <PublicRoute>
                <LandingPage />
            </PublicRoute>
        ),
    },
    {
        path: '/login',
        element: (
            <PublicRoute>
                <LoginPage />
            </PublicRoute>
        ),
    },
    {
        path: '/signup',
        element: (
            <PublicRoute>
                <SignupPage />
            </PublicRoute>
        ),
    },
    {
        path: '/forgot-password',
        element: (
            <PublicRoute>
                <ForgotPasswordPage />
            </PublicRoute>
        ),
    },
    {
        path: '/reset-password',
        element: (
            <PublicRoute>
                <PasswordResetPage />
            </PublicRoute>
        ),
    },
    {
        path: '/verify-email',
        element: (
            <PublicRoute>
                <EmailVerificationPage />
            </PublicRoute>
        ),
    },

    // Protected Routes
    {
        path: '/dashboard',
        element: (
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        ),
    },
    {
        path: '/settings',
        element: (
            <ProtectedRoute>
                <Settings />
            </ProtectedRoute>
        ),
    },
    {
        path: '/profile/complete',
        element: (
            <ProtectedRoute>
                <ProfileCompletion />
            </ProtectedRoute>
        ),
    },

    // Negotiation Routes (Nested)
    {
        path: '/negotiations/:id',
        element: (
            <ProtectedRoute>
                <NegotiationLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <Navigate to="intake" replace />,
            },
            {
                path: 'intake',
                element: <JobOfferForm />,
            },
            {
                path: 'circumstances',
                element: <SpecialCircumstancesV2 />,
            },
            {
                path: 'snapshot',
                element: <NegotiationCommandCenter />,
            },
            {
                path: 'strategy',
                element: <ExecutionStrategy />,
            },
            {
                path: 'coach',
                element: <CoachMode />,
            },
        ],
    },

    // Catch-all redirect
    {
        path: '*',
        element: <Navigate to="/" replace />,
    },
]);
