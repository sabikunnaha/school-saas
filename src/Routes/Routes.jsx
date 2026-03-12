
import { createBrowserRouter } from "react-router";
import DashboardLayout from "../layout/DashboardLayout";
import SchoolDashboard from "../pages/school/schoolDashboard";


 export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout></DashboardLayout>,
    children: [
      {
        index: true, element: <SchoolDashboard></SchoolDashboard>
      }
    ]
  },
]);