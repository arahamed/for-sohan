import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation } from '../../redux/api/userApiSlice.js';
import { setCredentials } from '../../redux/features/auth/authSlice.js';
import { LiaEyeSlashSolid, LiaEyeSolid } from 'react-icons/lia';
import { useNavigate, Link, useLocation } from 'react-router';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const redirect = location.state?.from || '/';

  const { userInfo } = useSelector((state) => state.auth);

  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials(res));
      navigate(redirect);
    } catch (err) {
      alert(err?.data?.message || err.error || 'Login failed');
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
      <form
        onSubmit={submitHandler}
        className='bg-white p-6 rounded-lg shadow-md w-full max-w-sm'
      >
        <h2 className='text-2xl font-bold mb-5 text-center'>Login</h2>

        <input
          type='email'
          placeholder='Email'
          className='w-full mb-3 p-2 border rounded'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className='relative mb-3'>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder='Password'
            className='w-full p-2 border rounded pr-10'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className='absolute right-3 top-3 cursor-pointer'
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <LiaEyeSolid /> : <LiaEyeSlashSolid />}
          </span>
        </div>

        <button
          type='submit'
          disabled={isLoading}
          className='w-full bg-black text-white py-2 rounded hover:bg-gray-800'
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        <p className='text-center mt-4'>
          Don’t have an account?{' '}
          <Link to='/register' className='text-blue-600'>
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
