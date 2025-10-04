
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Orders from "../pages/orders/page";
import Profile from "../pages/profile/page";
import Welcome from "../pages/welcome/page";
import Login from "../pages/login/page";
import Signup from "../pages/signup/page";
import Restaurant from "../pages/restaurant/page";
import Restaurants from "../pages/restaurants/page";
import Rewards from "../pages/rewards/page";
import Checkout from "../pages/checkout/page";
import OrderConfirmation from "../pages/order-confirmation/page";
import VendorDashboard from "../pages/vendor/dashboard/page";
import VendorMenu from "../pages/vendor/menu/page";
import VendorOrders from "../pages/vendor/orders/page";
import VendorAnalytics from "../pages/vendor/analytics/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/orders",
    element: <Orders />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/welcome",
    element: <Welcome />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/restaurant",
    element: <Restaurant />,
  },
  {
    path: "/restaurants",
    element: <Restaurants />,
  },
  {
    path: "/rewards",
    element: <Rewards />,
  },
  {
    path: "/checkout",
    element: <Checkout />,
  },
  {
    path: "/order-confirmation",
    element: <OrderConfirmation />,
  },
  {
    path: "/vendor/dashboard",
    element: <VendorDashboard />,
  },
  {
    path: "/vendor/menu",
    element: <VendorMenu />,
  },
  {
    path: "/vendor/orders",
    element: <VendorOrders />,
  },
  {
    path: "/vendor/analytics",
    element: <VendorAnalytics />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
