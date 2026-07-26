import { Navigate, Outlet, useLocation } from "react-router";
import authAPI from "../api/services/authAPI";

function ProtectedRoute() {
  const location = useLocation();

  if (!authAPI.isAuthenticated()) {
    // ku celi login-ka, isla markaana xasuuso meeshuu ka yimid
    // si aad u dib-ugu celiso mar haddii uu login gareeyo (ikhtiyaari)
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;