import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Welcome from "./pages/Welcome";
import Dashboard from "./pages/Dashboard";
import Bookmarks from "./pages/Bookmarks";
import Collections from "./pages/Collections";
import SharedCollections from "./pages/SharedCollections";
import SharedCollection from "./pages/SharedCollection";
import Tags from "./pages/Tags";
import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";
import Unauthorized from "./pages/Unauthorized";
import BadRequest from "./pages/BadRequest";
import Conflict from "./pages/Conflict";
import Gone from "./pages/Gone";
import BadGateway from "./pages/BadGateway";
import ServerError from "./pages/ServerError";
import TooManyRequests from "./pages/TooManyRequests";
import Maintenance from "./pages/Maintenance";
import SessionExpired from "./pages/SessionExpired";
import Offline from "./pages/Offline";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import GuestRoute from "./components/auth/GuestRoute";
import AppLayout from "./components/layout/AppLayout";

const App = () => {
  return (
    <Routes>
      {/* Public showcase */}
      <Route path="/welcome" element={<Welcome />} />

      {/* Guest-only routes */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Public shared collections directory & detail view */}
      <Route path="/shared" element={<SharedCollections />} />
      <Route path="/shared/:shareId" element={<SharedCollection />} />

      {/* Error & system status pages */}
      <Route path="/bad-request" element={<BadRequest />} />
      <Route path="/400" element={<BadRequest />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/401" element={<Unauthorized />} />
      <Route path="/forbidden" element={<Forbidden />} />
      <Route path="/403" element={<Forbidden />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="/conflict" element={<Conflict />} />
      <Route path="/409" element={<Conflict />} />
      <Route path="/gone" element={<Gone />} />
      <Route path="/410" element={<Gone />} />
      <Route path="/rate-limited" element={<TooManyRequests />} />
      <Route path="/429" element={<TooManyRequests />} />
      <Route path="/session-expired" element={<SessionExpired />} />
      <Route path="/server-error" element={<ServerError />} />
      <Route path="/500" element={<ServerError />} />
      <Route path="/bad-gateway" element={<BadGateway />} />
      <Route path="/502" element={<BadGateway />} />
      <Route path="/504" element={<BadGateway />} />
      <Route path="/maintenance" element={<Maintenance />} />
      <Route path="/503" element={<Maintenance />} />
      <Route path="/offline" element={<Offline />} />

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

      {/* Default & fallback routes */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
