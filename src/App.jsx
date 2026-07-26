import { createBrowserRouter, RouterProvider } from "react-router";
import { useState, useEffect } from "react";
import Layout from "./components/Layout/Layout";
import Billing from "./Pages/Billing/Billing";
// import Services from "./Pages/services/Services";
import LoginPage from "./Pages/LoginPage";
import Apartment from "./Pages/apartments/apartments/Apartments";
import Resident from "./Pages/Residents/Resident (1)";
import ServiceRequests from "./Pages/service-requests/ServiceRequests";
import Dashboard from "./Pages/Dashboard/Dashboard";
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <div>Home</div>
      },
      {
        path: "/login",
        element:<LoginPage/>
      },
      {
        path: "/dashboard",
        element: <Dashboard />
      },
      {
        path:'/apartments',
        element:<Apartment/>
      },
      {
        path: "/residents",
        element:<Resident/>
      },
      {
        path: "/billing",
        element: <Billing />
      },
      {
        path: "/services",
        element: <ServiceRequests />
      },
      {
        path: "*",
        element: <div>Not Found</div>
      }
    ]
  }
])



const App = () => {




  return (
    <>
      <RouterProvider router={router} />
    </>
  )

}

export default App;