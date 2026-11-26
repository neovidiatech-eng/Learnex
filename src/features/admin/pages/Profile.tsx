import { useState, useRef } from "react";
import { 
  MailOutlined, 
  PhoneOutlined, 
  EnvironmentOutlined, 
  GlobalOutlined,
  EditOutlined,
  KeyOutlined,
  EyeOutlined,
  EyeInvisibleOutlined
} from "@ant-design/icons";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PersonalInfoSchema, ChangePasswordSchema, type PersonalInfoFormValues, type ChangePasswordFormValues } from "../../../lib/schema/ProfileSchema";
import { useTranslation } from "react-i18next";

export default function Profile() {
  const { t } = useTranslation();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register: registerPersonal,
    handleSubmit: handleSubmitPersonal,
    formState: { errors: errorsPersonal },
    watch: watchPersonal,
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(PersonalInfoSchema),
    defaultValues: {
      firstName: "Admin",
      lastName: "User",
      email: "admin@learnix.com",
      phone: "+1 (555) 000-1234",
      location: "Cairo, Egypt",
      role: "Super Administrator",
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    formState: { errors: errorsPassword },
    reset: resetPassword,
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const firstName = watchPersonal("firstName") || "";
  const lastName = watchPersonal("lastName") || "";
  const email = watchPersonal("email") || "admin@learnix.com";
  const phone = watchPersonal("phone") || "+1 (555) 000-1234";
  const location = watchPersonal("location") || "Cairo, Egypt";

  const initials = `${firstName.charAt(0) || ""}${lastName.charAt(0) || ""}`.toUpperCase() || "AD";

  const onSubmitPersonal = (data: PersonalInfoFormValues) => {
    console.log("Personal Info Updated", data);
  };

  const onSubmitPassword = (data: ChangePasswordFormValues) => {
    console.log("Password Updated", data);
    resetPassword();
  };

  return (
    <div className="p-1">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Card - Profile Summary */}
        <div className="md:col-span-1 bg-white rounded-xl shadow-sm p-8 border border-gray-100 flex flex-col">
          <div className="flex flex-col items-center justify-center relative mb-6">
            <div className="relative">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile Avatar" className="h-28 w-28 rounded-full object-cover shadow-md border-2 border-white" />
              ) : (
                <div className="bg-[#1e4663] h-28 w-28 rounded-full text-white flex items-center justify-center text-3xl font-semibold shadow-md">
                  {initials}
                </div>
              )}
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatarUrl(URL.createObjectURL(file));
                  }
                }}
              />
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 end-0 bg-white border border-gray-200 h-8 w-8 rounded-full flex items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 shadow-sm"
              >
                <EditOutlined className="text-sm" />
              </button>
            </div>
            
            <h2 className="mt-4 text-xl font-bold text-gray-800">{firstName} {lastName}</h2>
            <p className="text-sm text-gray-500 mt-1">{t("profile.superAdministrator", "Super Administrator")}</p>
            <div className="mt-2 bg-[#e6f0f9] text-[#1e4663] px-3 py-1 rounded-full text-xs font-medium">
              {t("profile.superAdmin", "Super Admin")}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-center gap-3">
                <MailOutlined className="text-gray-400 text-lg" />
                <span>{email}</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneOutlined className="text-gray-400 text-lg" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <EnvironmentOutlined className="text-gray-400 text-lg" />
                <span>{location}</span>
              </li>
              <li className="flex items-center gap-3">
                <GlobalOutlined className="text-gray-400 text-lg" />
                <span>learnix.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column - Forms */}
        <div className="md:col-span-2 flex flex-col gap-6">
          
          {/* Personal Information Form */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">{t("profile.personalInfo")}</h3>
            
            <form onSubmit={handleSubmitPersonal(onSubmitPersonal)} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{t("profile.firstName")}</label>
                  <input type="text" {...registerPersonal("firstName")} className={`w-full px-4 py-2 border ${errorsPersonal.firstName ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm`} />
                  {errorsPersonal.firstName && <p className="text-red-500 text-xs">{errorsPersonal.firstName.message}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{t("profile.lastName")}</label>
                  <input type="text" {...registerPersonal("lastName")} className={`w-full px-4 py-2 border ${errorsPersonal.lastName ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm`} />
                  {errorsPersonal.lastName && <p className="text-red-500 text-xs">{errorsPersonal.lastName.message}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{t("profile.email")}</label>
                  <input type="email" {...registerPersonal("email")} className={`w-full px-4 py-2 border ${errorsPersonal.email ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm`} />
                  {errorsPersonal.email && <p className="text-red-500 text-xs">{errorsPersonal.email.message}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{t("profile.phone")}</label>
                  <input type="text" {...registerPersonal("phone")} className={`w-full px-4 py-2 border ${errorsPersonal.phone ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm`} />
                  {errorsPersonal.phone && <p className="text-red-500 text-xs">{errorsPersonal.phone.message}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{t("profile.location")}</label>
                  <input type="text" {...registerPersonal("location")} className={`w-full px-4 py-2 border ${errorsPersonal.location ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm`} />
                  {errorsPersonal.location && <p className="text-red-500 text-xs">{errorsPersonal.location.message}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{t("profile.role")}</label>
                  <input type="text" {...registerPersonal("role")} readOnly className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 focus:outline-none text-sm" />
                </div>
              </div>
              <div className="pt-2">
                <button type="submit" className="bg-[#1e4663] hover:bg-[#16354b] text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer">
                  {t("profile.updateProfile")}
                </button>
              </div>
            </form>
          </div>

          {/* Change Password Form */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">{t("profile.changePassword")}</h3>
            
            <form onSubmit={handleSubmitPassword(onSubmitPassword)} className="space-y-5">
              <div className="flex flex-col gap-1.5 max-w-md">
                <label className="text-[13px] font-medium text-gray-700">{t("profile.currentPassword")}</label>
                <div className="relative">
                  <input 
                    type={showCurrentPassword ? "text" : "password"} 
                    {...registerPassword("currentPassword")} 
                    placeholder={t("profile.enterCurrentPassword")}
                    className={`w-full px-4 py-2 border ${errorsPassword.currentPassword ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm text-gray-500 pe-10`} 
                  />
                  <button type="button" onClick={() => setShowCurrentPassword(!showCurrentPassword)} className="absolute inset-y-0 end-0 pe-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer">
                    {showCurrentPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                  </button>
                </div>
                {errorsPassword.currentPassword && <p className="text-red-500 text-xs">{errorsPassword.currentPassword.message}</p>}
              </div>
              <div className="flex flex-col gap-1.5 max-w-md">
                <label className="text-[13px] font-medium text-gray-700">{t("profile.newPassword")}</label>
                <div className="relative">
                  <input 
                    type={showNewPassword ? "text" : "password"} 
                    {...registerPassword("newPassword")} 
                    placeholder={t("profile.enterNewPassword")}
                    className={`w-full px-4 py-2 border ${errorsPassword.newPassword ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm text-gray-500 pe-10`} 
                  />
                  <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute inset-y-0 end-0 pe-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer">
                    {showNewPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                  </button>
                </div>
                {errorsPassword.newPassword && <p className="text-red-500 text-xs">{errorsPassword.newPassword.message}</p>}
              </div>
              <div className="flex flex-col gap-1.5 max-w-md">
                <label className="text-[13px] font-medium text-gray-700">{t("profile.confirmPassword")}</label>
                <div className="relative">
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    {...registerPassword("confirmPassword")} 
                    placeholder={t("profile.confirmNewPassword")}
                    className={`w-full px-4 py-2 border ${errorsPassword.confirmPassword ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1e4663] text-sm text-gray-500 pe-10`} 
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 end-0 pe-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer">
                    {showConfirmPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                  </button>
                </div>
                {errorsPassword.confirmPassword && <p className="text-red-500 text-xs">{errorsPassword.confirmPassword.message}</p>}
              </div>
              
              <div className="pt-2">
                <button type="submit" className="bg-[#1e4663] hover:bg-[#16354b] text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer">
                  <KeyOutlined />
                  <span>{t("profile.updatePassword")}</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
