import React from "react"
import { useTranslation } from "react-i18next"


interface LoadingSpinnerProps {
  fullScreen?: boolean
}

export default function LoadingSpinner({ fullScreen = true }: LoadingSpinnerProps) {

  const {t} = useTranslation()
  return (
    <div
      className={`flex items-center justify-center bg-[#f0f4f8]/50 backdrop-blur-xs transition-opacity duration-300 ${
        fullScreen ? 'fixed inset-0 z-50 h-screen w-screen' : 'h-full w-full min-h-50'
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="relative h-12 w-12">
          {/* Outer Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-[#163f5f]/20" />
          {/* Spinning Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-t-[#163f5f] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
        </div>
        <span className="text-sm font-medium text-[#163f5f] tracking-wide animate-pulse">
          {t("common.loading")}
        </span>
      </div>
    </div>
  )
}
