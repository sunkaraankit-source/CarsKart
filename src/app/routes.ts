import { createBrowserRouter } from "react-router";
import Landing from "./pages/Landing";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";
import NewCars from "./pages/NewCars";
import UsedCars from "./pages/UsedCars";
import ReviewsNews from "./pages/ReviewsNews";
import CarDetail from "./pages/CarDetail";
import CompareCars from "./pages/CompareCars";
import UserDashboard from "./pages/UserDashboard";
import SellCar from "./pages/SellCar";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/user-login",
    Component: UserLogin,
  },
  {
    path: "/admin-login",
    Component: AdminLogin,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/user-dashboard",
    Component: UserDashboard,
  },
  {
    path: "/admin-panel",
    Component: AdminPanel,
  },
  {
    path: "/new-cars",
    Component: NewCars,
  },
  {
    path: "/used-cars",
    Component: UsedCars,
  },
  {
    path: "/reviews-news",
    Component: ReviewsNews,
  },
  {
    path: "/car/:id",
    Component: CarDetail,
  },
  {
    path: "/compare",
    Component: CompareCars,
  },
  {
    path: "/sell-car",
    Component: SellCar,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
