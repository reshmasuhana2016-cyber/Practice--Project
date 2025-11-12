import { useNavigate } from "react-router-dom";
const PublicRoutes = ({ children }) => {
    const Navigate = useNavigate();
    const token = localStorage.getItem("authToken");
  return token ? <Navigate to="/homepage" replace /> : children
}

export default PublicRoutes
