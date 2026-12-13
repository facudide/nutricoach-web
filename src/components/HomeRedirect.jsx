import { Navigate } from "react-router";
import { useSelector } from "react-redux";

// esto decide a que pantalla va cada usuario en base a su rol. 
const HomeRedirect = () => {

    const role = useSelector((state) => state.auth.user.role);

    if (role === 'trainer') {
        return <Navigate to="/trainer" replace />
    }

    if (role === 'admin') {
        return <Navigate to="/admin" replace />
    }

    return <Navigate to="/dashboard" replace />
}

export default HomeRedirect
