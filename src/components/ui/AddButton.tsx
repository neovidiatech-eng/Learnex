import { Plus } from "lucide-react";
import type { ReactNode } from "react";
interface AddButtonProps {
    children: ReactNode;
    onClick?: () => void;
}

export default function AddButton({ children, onClick }: AddButtonProps) {
  return (
 <button 
    onClick={onClick}
    className="bg-[#163f5f] hover:bg-[#1a4d74] hover:-translate-y-0.5 text-white px-5 py-1.5 rounded-[10px] text-[13.5px] font-semibold transition-all hover: cursor-pointer duration-200 flex items-center gap-2.5 self-start sm:self-auto shadow-[0_4px_12px_rgba(22,63,95,0.2)]"
 >
          <Plus className='w-4 h-4' />
          {children}
</button>
  )
}
