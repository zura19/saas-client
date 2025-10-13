import MainLayout from "./layouts/MainLayout";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { Toaster } from "./components/ui/sonner";
import useUser from "./hooks/useUser";
import Posts from "./pages/Posts";
import Profile from "./pages/Profile";
import ChangePlan from "./pages/ChangePlan";
import Admin from "./pages/Admin";
import Notifications from "./pages/Notifications";
import UserPosts from "./pages/UserPosts";
import Bookmarks from "./pages/Bookmarks";
import Verify from "./pages/Verify";
import { EmptyComponent } from "./components/Empty";
import { Ban } from "lucide-react";

function App() {
  const { user } = useUser();
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/pricing/:plan" element={<ChangePlan />} />
          <Route
            path="/posts"
            element={user ? <Posts /> : <Navigate to="/login" />}
          />
          <Route
            path="/posts/:id"
            element={user ? <Posts /> : <Navigate to="/login" />}
          />

          <Route path="/profile" element={user ? <Profile /> : <Login />} />
          <Route
            path="/profile/posts"
            element={user ? <UserPosts /> : <Login />}
          />
          <Route
            path="/profile/notifications"
            element={user ? <Notifications /> : <Login />}
          />

          <Route
            path="/profile/bookmarks"
            element={user ? <Bookmarks /> : <Login />}
          />

          <Route
            path="/admin"
            element={user?.role === "ADMIN" ? <Admin /> : <Navigate to="/" />}
          />
          <Route
            path="*"
            element={
              <EmptyComponent
                title="404 Not Found"
                description="Page not found"
              >
                <Ban />
              </EmptyComponent>
            }
          />
        </Route>

        <Route>
          <Route
            path="/login"
            element={user ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/signup"
            element={user ? <Navigate to="/" /> : <Signup />}
          />
          <Route
            path="verify/:token"
            element={user ? <Navigate to="/login" /> : <Verify />}
          />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
