// import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Login from '../Login';


const stats = [
  {
    value: "2.5K+",
    label: "Fluent Learners",
  },
  {
    value: "48",
    label: "Native Tutors",
  },
  {
    value: "12",
    label: "Languages",
  },
];
export default function AuthLayout() {
  // const location = useLocation();
  // const navigate = useNavigate();

  // const activeKey = location.pathname.includes('register') ? 'register' : 'login';
  // const showTabs = location.pathname === '/' || location.pathname === '/register';

  // const onTabChange = (key: string) => {
  //   if(key === 'login'){
  //     navigate('/');
  //   } else {
  //     navigate('/register');
  //   }
  // };

  return (
<div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
   <section className="relative  bg-[#0A3565]">
  <div
    className="absolute inset-0 opacity-20"
    style={{
      background: `
      repeating-radial-gradient(
        circle at center,
        transparent 0px,
        transparent 38px,
        rgba(255,255,255,.30) 40px
      )
      `,
    }}
  />
   <div className="relative mx-auto max-w-7xl px-10 py-14">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="flex h-15 w-15 items-center justify-center rounded-full bg-white">
            <img src="/LEARNEX Visual identity.png" alt="logo" />
          </div>

          <h2 className="text-2xl font-bold text-white">Learnex</h2>
        </div>

        <div className="mt-20 max-w-2xl">
          <h1 className="text-3xl font-extrabold text-white leading-tight">
            Break the
            <br />
            language
            <br />
            barrier.
          </h1>

          <p className="pt-7 text-md text-gray-300 max-w-md">
            The ultimate admin platform to manage and scale your global language school.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white/10 py-4 text-center backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-white">{item.value}</h3>

              <p className="mt-3 text-sm text-gray-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="flex flex-col justify-center items-center p-8 bg-gray-50">
      <Login/>
      {/* <div className="w-full max-w-md flex flex-col items-center">
        
        {showTabs && (
          <div className="flex w-full bg-gray-200/60 p-1 rounded-2xl mb-8">
            <button
              onClick={() => onTabChange('login')}
              className={`flex-1 py-2 text-[14px] font-bold rounded-xl transition-all duration-300 ${
                activeKey === 'login'
                  ? 'bg-white text-[#0A3565] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => onTabChange('register')}
              className={`flex-1 py-2 text-[14px] font-bold rounded-xl transition-all duration-300 ${
                activeKey === 'register'
                  ? 'bg-white text-[#0A3565] shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Register
            </button>
          </div>
        )}

        <Outlet />
      </div> */}
    </section>
  </div>
  )
}
