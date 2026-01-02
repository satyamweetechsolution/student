import { Routes, Route, Navigate } from "react-router-dom";
import Login from './pages/Login';
import SignUp from './pages/Signup';
import VerifyOTP from './pages/VerifyOTP';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Services from './pages/Services';
import Offers from './pages/Offers';
import Tasks from './pages/Tasks';
import Ticket from './pages/Ticket';
import ProtectedRoute from './components/ProtectedRoute';
import Institute from "./pages/Institute/Institute";
import Favorites from "./pages/Favorites";
import ApplyAdmissions from "./pages/Admissions/ApplyAdmissions";
import AppliedAdmissions from "./pages/Admissions/AppliedAdmissions";
import AdmissionsForm from "./pages/Admissions/AdmissionsForm";
import InstituteDetails from "./pages/Institute/InstituteDetails";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/institute" element={<ProtectedRoute><Institute /></ProtectedRoute>} />
      <Route path="/institute/:id" element={<InstituteDetails />} />
      <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
      <Route path="/admissions/apply" element={<ProtectedRoute><ApplyAdmissions /></ProtectedRoute>} />
      <Route path="/admissions/apply/:admissionOpenId" element={<ProtectedRoute><AdmissionsForm /></ProtectedRoute>} />
      <Route path="/admissions/applied" element={<ProtectedRoute><AppliedAdmissions /></ProtectedRoute>} />
      <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
      <Route path="/add-services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
      <Route path="/offers" element={<ProtectedRoute><Offers /></ProtectedRoute>} />
      <Route path="/tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
      <Route path="/ticket" element={<ProtectedRoute><Ticket /></ProtectedRoute>} />

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
