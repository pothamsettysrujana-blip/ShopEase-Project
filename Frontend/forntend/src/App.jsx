import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyOtp from './pages/VerifyOtp';
import Navbar from './pages/Navbar';
import ProtectedRoute from './pages/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import AddProduct from './pages/AddProduct';
import AdminProducts from './pages/AdminProducts';
import SingleProduct from './pages/SingleProduct';
import EditProduct from './pages/EditProduct';
import PageNotFound from './pages/PageNotFound';

// USER PASSWORD ROUTES
import ForgotPassword from './pages/ForgotPassword';
import NewPassword from './pages/NewPassword';

// ADMIN PASSWORD ROUTES
import AdminForgotPassword from './pages/AdminForgotPassword';
import AdminNewPassword from './pages/AdminNewPassword';

// USER ROUTES
import UserDashboard from './pages/User/UserDashboard';
import UserProtectedRoute from './pages/User/UserProtectedRoute';
import Cart from './pages/User/Cart';
import UserProduce from './pages/User/UserProduce';
import Payment from './pages/User/Payment';
import MyOrders from './pages/User/MyOrders';
import OrderDetails from './pages/User/OrderDetails';

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* OTP */}
        <Route
          path="/verify-otp"
          element={<VerifyOtp />}
        />

        {/* USER FORGOT PASSWORD */}
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* USER NEW PASSWORD */}
        <Route
          path="/new-password"
          element={<NewPassword />}
        />

        {/* ADMIN FORGOT PASSWORD */}
        <Route
          path="/admin-forgot-password"
          element={<AdminForgotPassword />}
        />

        {/* ADMIN NEW PASSWORD */}
        <Route
          path="/admin-new-password"
          element={<AdminNewPassword />}
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* ADMIN PRODUCTS */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-product"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-products"
          element={
            <ProtectedRoute>
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/single/:id"
          element={
            <ProtectedRoute>
              <SingleProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <EditProduct />
            </ProtectedRoute>
          }
        />

        {/* USER DASHBOARD */}
        <Route
          path="/user-dashboard"
          element={
            <UserProtectedRoute>
              <UserDashboard />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/produce"
          element={
            <UserProtectedRoute>
              <UserProduce />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <UserProtectedRoute>
              <Cart />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <UserProtectedRoute>
              <Payment />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <UserProtectedRoute>
              <MyOrders />
            </UserProtectedRoute>
          }
        />

        <Route
          path="/order/:orderid"
          element={
            <UserProtectedRoute>
              <OrderDetails />
            </UserProtectedRoute>
          }
        />

        {/* PAGE NOT FOUND */}
        <Route
          path="*"
          element={<PageNotFound />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;