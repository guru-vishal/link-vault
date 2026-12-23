import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Bookmarks from "./pages/Bookmarks";
import Collections from "./pages/Collections";
import SharedCollections from "./pages/SharedCollections";
import SharedCollection from "./pages/SharedCollection";
import Tags from "./pages/Tags";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import GuestRoute from "./components/auth/GuestRoute";
import AppLayout from "./components/layout/AppLayout";

const App = () => {
  return (
    <Routes>
      {/* Guest-only routes */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Public shared collections directory & detail view */}
      <Route path="/shared" element={<SharedCollections />} />
      <Route path="/shared/:shareId" element={<SharedCollection />} />

      {/* Authenticated application routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/collections" element={<Collections />} />
          <Route
            path="/shared-collections"
            element={<SharedCollections embedded />}
          />
          <Route
            path="/shared-collections/:shareId"
            element={<SharedCollection embedded />}
          />
          <Route path="/tags" element={<Tags />} />
        </Route>
      </Route>

      {/* Default routes */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default App;
