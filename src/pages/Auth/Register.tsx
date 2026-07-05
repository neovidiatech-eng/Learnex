import { LockOutlined, MailOutlined, UserOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add registration logic here
    navigate('/');
  };

  return (
    <div className="w-full max-w-md mt-4 px-2 sm:px-4">
        <h1 className="text-[28px] font-bold mb-1 text-[#0A3565]">Create Account</h1>
        <p className="text-gray-500 pb-5 text-[15px]">Join us and start your journey</p>
        
        <form onSubmit={handleSubmit} className="w-full">
          {/* Full Name Input */}
          <div className="flex flex-col mb-2">
            <label className="text-[#1a1a2e] font-semibold text-[13.5px] ">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <UserOutlined className="text-gray-400 text-[17px]" />
              </div>
              <input 
                type="text"
                required
                className="w-full pl-11 pr-4 py-2 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400"
                placeholder="John Doe"
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="flex flex-col mb-5">
            <label className="text-[#1a1a2e] font-semibold text-[13.5px] ">Email address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MailOutlined className="text-gray-400 text-[17px]" />
              </div>
              <input 
                type="email"
                required
                className="w-full pl-11 pr-4 py-2 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400"
                placeholder="admin@learnix.com"
              />
            </div>
          </div>
          
          {/* Password Input */}
          <div className="flex flex-col mb-5">
            <label className="text-[#1a1a2e] font-semibold text-[13.5px] ">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LockOutlined className="text-gray-400 text-[17px]" />
              </div>
              <input 
                type={showPassword ? "text" : "password"}
                required
                className="w-full pl-11 pr-11 py-2 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400 tracking-widest"
                placeholder="••••••••••"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#0A3565] transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOutlined className="text-[17px]" /> : <EyeInvisibleOutlined className="text-[17px]" />}
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div className="flex flex-col mb-8">
            <label className="text-[#1a1a2e] font-semibold text-[13.5px]">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LockOutlined className="text-gray-400 text-[17px]" />
              </div>
              <input 
                type={showConfirmPassword ? "text" : "password"}
                required
                className="w-full pl-11 pr-11 py-2 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400 tracking-widest"
                placeholder="••••••••••"
              />
              <button 
                type="button" 
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#0A3565] transition-colors cursor-pointer"
              >
                {showConfirmPassword ? <EyeOutlined className="text-[17px]" /> : <EyeInvisibleOutlined className="text-[17px]" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-[#0A3565] hover:bg-[#082a52] text-white h-12 rounded-[14px] text-[15.5px] font-bold transition-all shadow-[0_4px_14px_rgba(10,53,101,0.2)] hover:shadow-[0_6px_20px_rgba(10,53,101,0.3)]"
          >
            Sign Up
          </button>
          
          {/* Terms */}
          <div className="mt-3 text-center text-gray-400 text-[12.5px]">
            By signing up, you agree to Learnex's <a href="#terms" className="text-[#0A3565] hover:underline font-semibold">Terms of Service</a>
          </div>
        </form>
    </div>
  )
}
