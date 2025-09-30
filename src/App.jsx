import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Users from "./pages/Users";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <div className="min-h-screen bg-light text-dark">
      {/* Contenedor principal */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route
            path="/users"
            element={
              <PrivateRoute>
                <Users />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>

      {/* Notificaciones */}
      <ToastContainer
        position="top-right"
        toastClassName="bg-primary text-white rounded-lg shadow-lg"
        bodyClassName="text-sm"
      />
    </div>
  );
}

export default App;
