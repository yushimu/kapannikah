/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { AdminRoute } from "./components/auth/AdminRoute";
import { ErrorBoundary } from "./components/layout/ErrorBoundary";
import { Loading } from "./components/ui/Loading";

// Eagerly loaded for performance
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Lazy loaded modules
const DashboardLayout = lazy(() => import("./layouts/DashboardLayout"));
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const Overview = lazy(() => import("./pages/dashboard/Overview"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const ProjectList = lazy(() => import("./pages/dashboard/projects/ProjectList"));
const ProjectDetail = lazy(() => import("./pages/dashboard/projects/ProjectDetail"));
const TemplateList = lazy(() => import("./pages/dashboard/templates/TemplateList"));
const LandingPageBuilder = lazy(() => import("./pages/dashboard/builder/LandingPageBuilder"));
const AICopywriter = lazy(() => import("./pages/dashboard/ai/AICopywriter"));
const GuestList = lazy(() => import("./pages/dashboard/guests/GuestList"));
const RSVPManager = lazy(() => import("./pages/dashboard/guests/RSVPManager"));
const GiftManager = lazy(() => import("./pages/dashboard/gift/GiftManager"));
const GalleryManager = lazy(() => import("./pages/dashboard/gallery/GalleryManager"));
const AnalyticsDashboard = lazy(() => import("./pages/dashboard/analytics/AnalyticsDashboard"));
const Settings = lazy(() => import("./pages/dashboard/settings/Settings"));
const NotFound = lazy(() => import("./pages/error/NotFound"));
const ErrorPage = lazy(() => import("./pages/error/ErrorPage"));
const SuccessPage = lazy(() => import("./pages/success/SuccessPage"));
const AdminOverview = lazy(() => import("./pages/admin/AdminOverview"));
const Users = lazy(() => import("./pages/admin/Users"));
const GenericAdminPage = lazy(() => import("./pages/admin/GenericAdminPage"));

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<Loading fullScreen size="lg" text="Loading..." />}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              
              <Route path="/success" element={<SuccessPage />} />
              <Route path="/error" element={<ErrorPage />} />
              
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminOverview />} />
                  <Route path="users" element={<Users />} />
                  <Route path="projects" element={<GenericAdminPage title="Projects" description="Manage all platform projects" />} />
                  <Route path="templates" element={<GenericAdminPage title="Templates" description="Manage global templates" />} />
                  <Route path="revenue" element={<GenericAdminPage title="Revenue" description="View financial reports" />} />
                  <Route path="logs" element={<GenericAdminPage title="System Logs" description="View system and error logs" />} />
                  <Route path="ai-usage" element={<GenericAdminPage title="AI Usage" description="Monitor AI usage and quotas" />} />
                  <Route path="api-usage" element={<GenericAdminPage title="API Usage" description="Monitor API requests" />} />
                  <Route path="reports" element={<GenericAdminPage title="Reports" description="Generate system reports" />} />
                  <Route path="settings" element={<GenericAdminPage title="Settings" description="Platform configuration" />} />
                </Route>
              </Route>

              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<Overview />} />
                  <Route path="projects" element={<ProjectList />} />
                  <Route path="projects/:id" element={<ProjectDetail />} />
                  <Route path="templates" element={<TemplateList />} />
                  <Route path="builder" element={<LandingPageBuilder />} />
                  <Route path="ai" element={<AICopywriter />} />
                  <Route path="guests" element={<GuestList />} />
                  <Route path="rsvp" element={<RSVPManager />} />
                  <Route path="gifts" element={<GiftManager />} />
                  <Route path="gallery" element={<GalleryManager />} />
                  <Route path="analytics" element={<AnalyticsDashboard />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Route>
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
