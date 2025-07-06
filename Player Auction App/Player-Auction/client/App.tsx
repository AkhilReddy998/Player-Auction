import React, { Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Login, Register } from "./src/pages/AuthPages";
import { AdminDashboard } from "./src/pages/AdminDashboard";
import "./src/index.css";

const CreateTeam = React.lazy(() => import("./src/pages/CreateTeam"));
const PlayersList = React.lazy(() => import("./src/pages/PlayersList"));
const Settings = React.lazy(() => import("./src/pages/Settings"));
const ViewReports = React.lazy(() => import("./src/pages/ViewReports"));
const CreateAuction = React.lazy(() => import("./src/pages/AuctionPage"));
const LiveBidding = React.lazy(() => import("./src/pages/LiveBidding"));
const AuctionPanel = React.lazy(() => import("./src/pages/AuctionPanel"));
const Leaderboard = React.lazy(() => import("./src/pages/LeaderBoard"));
const PlayerUpload = React.lazy(() => import("./src/pages/PlayerUpload"));
const Analytics = React.lazy(() => import("./src/pages/AnalyticsPage"));
const UserManagement = React.lazy(
  () => import("./src/pages/AdminUserManagement")
);
const AuctionSummary = React.lazy(() => import("./src/pages/AuctionSummary"));

const Auctions = () => (
  <div className="container mt-5">
    <h2>Auctions</h2>
    <p>Auction listing and management will be implemented here.</p>
  </div>
);

const Players = () => (
  <div className="container mt-5">
    <h2>Players</h2>
    <p>Player management will be implemented here.</p>
  </div>
);

const Bids = () => (
  <div className="container mt-5">
    <h2>Bids</h2>
    <p>Bid management and history will be implemented here.</p>
  </div>
);

const Reports = () => (
  <div className="container mt-5">
    <h2>Reports</h2>
    <p>Reports and analytics will be implemented here.</p>
  </div>
);

const Profile = () => (
  <div className="container mt-5">
    <h2>Profile</h2>
    <p>Profile management will be implemented here.</p>
  </div>
);

// Protected Route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const userEmail = localStorage.getItem("userEmail");
  return userEmail ? <>{children}</> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <div className="App">
        <Suspense fallback={<div className="text-center mt-5">Loading...</div>}>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/create-team"
              element={
                <ProtectedRoute>
                  <CreateTeam />
                </ProtectedRoute>
              }
            />
            <Route
              path="/players-list"
              element={
                <ProtectedRoute>
                  <PlayersList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/view-reports"
              element={
                <ProtectedRoute>
                  <ViewReports />
                </ProtectedRoute>
              }
            />
            {/* Existing placeholder/protected routes */}
            <Route
              path="/live-bidding"
              element={
                <ProtectedRoute>
                  <LiveBidding />
                </ProtectedRoute>
              }
            />
            <Route
              path="/auction-panel"
              element={
                <ProtectedRoute>
                  <AuctionPanel />
                </ProtectedRoute>
              }
            />
            <Route
              path="/leaderboard"
              element={
                <ProtectedRoute>
                  <Leaderboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/player-upload"
              element={
                <ProtectedRoute>
                  <PlayerUpload />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user-management"
              element={
                <ProtectedRoute>
                  <UserManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/auction-summary"
              element={
                <ProtectedRoute>
                  <AuctionSummary />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/auctions"
              element={
                <ProtectedRoute>
                  <Auctions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/auctions/create"
              element={
                <ProtectedRoute>
                  <CreateAuction />
                </ProtectedRoute>
              }
            />
            <Route
              path="/players"
              element={
                <ProtectedRoute>
                  <Players />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bids"
              element={
                <ProtectedRoute>
                  <Bids />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              }
            />

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Suspense>
        {/* Toast notifications */}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </Router>
  );
}

export default App;
