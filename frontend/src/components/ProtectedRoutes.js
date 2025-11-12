import { useNavigate } from "react-router-dom";

const ProtectedRoutes = ({children}) => {
    const Navigate = useNavigate()
    const token = localStorage.getItem("authToken")
  return token ? children : <Navigate to="/login" replace />
}

export default ProtectedRoutes
