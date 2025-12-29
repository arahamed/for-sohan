
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { Provider } from 'react-redux';
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router';
import store from './redux/store.js';
import Login from './page/auth/Login.jsx';
import Home from './page/Home.jsx';
import PrivateRoute from './page/User/PrivateRoute.jsx';
import AdminRoute from './page/admin/AdminRoute.jsx';
import Dashboard from './page/admin/Dashboard.jsx';
import Register from './page/auth/Register.jsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route index={true} path='/' element={<Home/>} />

      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path="" element={<PrivateRoute />}>

        
        <Route path="admin" element={<AdminRoute />}>
          <Route path="dashboard" element={<Dashboard />} />
        </Route>

      </Route>
  </Route>)
);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
