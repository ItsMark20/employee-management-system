
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import ProtectedLayout from '@/components/Layout/ProtectedLayout'
import ProtectedRoute from '@/components/Authentication/ProtectedRoute'
import AdminRoute from '@/components/Authentication/AdminRoute'

import Login from '@/pages/Authentication/Login'
import SetupAccount from '@/pages/SetupAccount'

import Dashboard from '@/pages/Protected/Dashboard'
import Employees from '@/pages/Protected/Employees'
import Users from '@/pages/Protected/Users'

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/setup-account" element={<SetupAccount />} />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<ProtectedLayout />}>
                        {/* Dashboard */}
                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                        {/* Employee management */}
                        <Route
                            path="/employees"
                            element={<Employees />}
                        />

                        {/* Admin-only routes */}
                        <Route element={<AdminRoute />}>
                            <Route
                                path="/users"
                                element={<Users />}
                            />
                        </Route>
                    </Route>
                </Route>

                {/* Default routes */}
                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/dashboard" replace />}
                />
            </Routes>
        </BrowserRouter>
    )
}
