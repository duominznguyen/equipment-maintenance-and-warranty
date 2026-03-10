import { createBrowserRouter, Navigate } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import PrivateRoute from "../components/PrivateRoute";
import AdminLayout from "../components/Layout/AdminLayout";
import TechnicianLayout from "../components/Layout/TechnicianLayout";
import CustomerLayout from "../components/Layout/CustomerLayout";
import UserListPage from "../pages/users/UserListPage";
import CustomerListPage from "../pages/customers/CustomerListPage";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  // Admin routes
  {
    path: "/",
    element: (
      <PrivateRoute roles={["admin"]}>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "users", element: <UserListPage /> },
      { path: "customers", element: <CustomerListPage /> },
      // Các route khác sẽ thêm dần vào đây
    ],
  },
  // Technician routes
  {
    path: "/tech",
    element: (
      <PrivateRoute roles={["technician"]}>
        <TechnicianLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/tech/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
    ],
  },
  // Customer routes
  {
    path: "/customer",
    element: (
      <PrivateRoute roles={["customer"]}>
        <CustomerLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/customer/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
    ],
  },
  {
    path: "/403",
    element: <div>403 - Không có quyền truy cập</div>,
  },
]);

export default router;
