import { LockOutlined, MailOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema, type LoginFormValues } from '../../lib/schema/LoginSchema';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    }
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log(data);
    // Add authentication logic here
    navigate('/dashboard');
  };

  return (
    <div className="w-full max-w-md mt-4 px-2 sm:px-4">
        <h1 className="text-[28px] font-bold mb-1 text-[#0A3565]">Welcome back</h1>
        <p className="text-gray-500 pb-5 text-[15px]">Sign in to your admin dashboard</p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
          {/* Email Input */}
          <div className="flex flex-col mb-5">
            <label className="text-[#1a1a2e] font-semibold text-[13.5px] mb-1">Email address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MailOutlined className="text-gray-400 text-[17px]" />
              </div>
              <input 
                type="email"
                {...register("email")}
                className={`w-full pl-11 pr-4 py-2 bg-white border ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#0A3565] focus:ring-[#0A3565]'} rounded-[14px] outline-none focus:ring-1 transition-all text-[14.5px] placeholder:text-gray-400`}
                placeholder="admin@learnix.com"
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.email.message}</p>}
          </div>
          
          {/* Password Input */}
          <div className="flex flex-col mb-6">
            <label className="text-[#1a1a2e] font-semibold text-[13.5px] mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LockOutlined className="text-gray-400 text-[17px]" />
              </div>
              <input 
                type={showPassword ? "text" : "password"}
                {...register("password")}
                className={`w-full pl-11 pr-11 py-2 bg-white border ${errors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#0A3565] focus:ring-[#0A3565]'} rounded-[14px] outline-none focus:ring-1 transition-all text-[14.5px] placeholder:text-gray-400 tracking-widest`}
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
            {errors.password && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.password.message}</p>}
          </div>
          
          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <input 
                type="checkbox" 
                defaultChecked
                className="w-4 h-4 rounded border-gray-300 text-[#0A3565] focus:ring-[#0A3565] cursor-pointer accent-[#0A3565]" 
              />
              <span className="text-gray-600 text-[14px] font-medium group-hover:text-gray-800 transition-colors">Remember me</span>
            </label>
            <Link className="text-[#0A3565] font-bold text-[13.5px] hover:text-[#082a52] transition-colors" to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-[#0A3565] hover:bg-[#082a52] text-white h-12 rounded-[14px] text-[15.5px] font-bold transition-all shadow-[0_4px_14px_rgba(10,53,101,0.2)] hover:shadow-[0_6px_20px_rgba(10,53,101,0.3)]"
          >
            Sign in to Dashboard
          </button>
          
          {/* Terms */}
          <div className="mt-8 text-center text-gray-400 text-[12.5px]">
            By signing in, you agree to Learnex's <a href="#terms" className="text-[#0A3565] hover:underline font-semibold">Terms of Service</a>
          </div>
        </form>
    </div>
  )
}
