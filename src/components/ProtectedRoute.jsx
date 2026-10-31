import { Navigate } from 'react-router-dom'
import Loader from './Loader'
import { useAuth } from '../Context/useAuth.js'

const ProtectedRoute = ({ children }) => {
    const { isLoading, isAuthenticated } = useAuth();
    if (isLoading) {
        return <Loader />
    }
    if (!isAuthenticated) {
        console.log("User is not authenticated, redirecting to login page.");
        return <Navigate to='/login' replace />
    }
    return children;
};

export default ProtectedRoute
