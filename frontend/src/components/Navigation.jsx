import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router';
import { logout } from '../redux/features/auth/authSlice';
import { useLogoutMutation } from '../redux/api/userApiSlice';

const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutApi] = useLogoutMutation();

  const [menuOpen, setMenuOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      await logoutApi().unwrap();
      dispatch(logout());
      navigate('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <header className='bg-gradient-to-r from-yellow-600 to-blue-950 shadow-lg shadow-yellow-500/50'>
      <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between'>
        {/* Logo */}
        <Link to='/' className='text-white text-2xl font-bold tracking-wide'>
          LOGO
        </Link>

        {/* Desktop Menu */}
        <nav className='hidden md:flex items-center gap-6 text-white font-medium'>
          {userInfo ? (
            <>
              <Link to='/profile' className='hover:text-yellow-300 transition'>
                Profile
              </Link>

              <Link to='/admin' className='hover:text-yellow-300 transition'>
                My Cards
              </Link>

              {userInfo.isAdmin && (
                <Link
                  to='/admin/dashboard'
                  className='hover:text-yellow-300 transition'
                >
                  Dashboard
                </Link>
              )}

              <button
                onClick={logoutHandler}
                className='bg-white text-purple-600 px-4 py-1 rounded-full hover:bg-yellow-300 hover:text-black transition'
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to='/login' className='hover:text-yellow-300 transition'>
                Login
              </Link>
              <Link
                to='/register'
                className='border border-white px-4 py-1 rounded-full hover:bg-white hover:text-purple-600 transition'
              >
                Register
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className='md:hidden text-white text-3xl cursor-pointer'
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='md:hidden bg-blue-950 text-white px-10 py-4 space-y-4 fixed right-0  rounded-xl z-999'>
          {userInfo ? (
            <>
              <Link
                to='/profile'
                onClick={() => setMenuOpen(false)}
                className='block hover:text-yellow-300'
              >
                Profile
              </Link>

              <Link
                to='/admin'
                onClick={() => setMenuOpen(false)}
                className='block hover:text-yellow-300'
              >
                My Cards
              </Link>

              {userInfo.isAdmin && (
                <Link
                  to='/admin/dashboard'
                  onClick={() => setMenuOpen(false)}
                  className='block hover:text-yellow-300'
                >
                  Dashboard
                </Link>
              )}

              <button
                onClick={logoutHandler}
                className='w-full bg-white text-purple-600 py-2 rounded-full hover:bg-yellow-300 hover:text-black transition cursor-pointer'
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to='/login'
                onClick={() => setMenuOpen(false)}
                className='block hover:text-yellow-300'
              >
                Login
              </Link>

              <Link
                to='/register'
                onClick={() => setMenuOpen(false)}
                className='block border border-white py-2 text-center rounded-full hover:bg-white hover:text-purple-600 transition'
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navigation;
