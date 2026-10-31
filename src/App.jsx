import ApiKeys from "./pages/ApiKeys";
import ApiSandbox from "./pages/ApiSandbox";
import Dashboard from "./pages/Dashboard";
import Service from "./pages/Service";
import ServiceAnalytics from "./pages/ServiceAnalytics";
import KeyAnalytics from "./pages/KeyAnalytics";
import Login from "./pages/Login";
import LandingPage from "./pages/LandingPage";
import {Routes, Route} from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import NotFound from "./pages/NotFound.jsx"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <div className="min-h-screen bg-[#050508]">
      <ToastContainer />
      <AuthProvider>
      <Routes>
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<ProtectedRoute><Service /></ProtectedRoute>} />
        <Route path="/services/:serviceId/analytics" element={<ProtectedRoute><ServiceAnalytics /></ProtectedRoute>} />
        <Route path="/api-keys" element={<ProtectedRoute><ApiKeys /></ProtectedRoute>} />
        <Route path="/api-keys/:keyId/analytics" element={<ProtectedRoute><KeyAnalytics /></ProtectedRoute>} />
        <Route path="/api-sandbox" element={<ProtectedRoute><ApiSandbox /></ProtectedRoute>} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
      </AuthProvider>
    </div>
  );
}

export default App;
