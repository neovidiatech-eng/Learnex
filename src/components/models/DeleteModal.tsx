import { AlertCircle, Trash2, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    name: string;
    onDelete?: () => void;
}

export default function DeleteModal({isOpen, onClose, name, onDelete}: DeleteModalProps) {
    const [inputValue, setInputValue] = useState('');
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language?.startsWith('ar');

    useEffect(() => {
        if (!isOpen) {
            setInputValue('');
            return;
        }

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    if(!isOpen) return null;

    const isValid = inputValue.trim().toLowerCase() === 'delete' || (isArabic && inputValue.trim() === 'حذف');

    const handleDelete = () => {
        if(isValid){
            if (onDelete) onDelete();
            onClose();
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleDelete();
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>
            <div className="relative bg-white rounded-3xl shadow-xl w-full max-w-110 p-8 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-primary">{t('modals.confirmDeletion')}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2 -mr-2 rounded-lg hover:bg-red-50 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="bg-red-50/80 border border-red-100 rounded-2xl p-5 flex gap-3 mt-4">
                    <AlertCircle className="text-red-500 w-5 h-5 shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1">
                        <h3 className="font-semibold text-[15px] text-red-600">{t('modals.cannotUndo')}</h3>
                        <p className="text-[13px] text-red-600/90 leading-relaxed">
                            {t('modals.deleteWarning', { name })}
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                    <label className="text-[14px] text-gray-600">
                        {isArabic ? (
                            <>اكتب <span className="font-semibold text-gray-900">delete</span> أو <span className="font-semibold text-gray-900">حذف</span> للتأكيد:</>
                        ) : (
                            <>Type <span className="font-semibold text-gray-900">delete</span> to confirm:</>
                        )}
                    </label>
                    <input 
                        type="text" 
                        autoFocus
                        placeholder={isArabic ? "delete أو حذف" : "delete"} 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-[15px] outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-gray-300"
                    />
                </div>

                <div className="flex items-center justify-center gap-3 mt-8">
                    <button 
                        onClick={onClose}
                        className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[14px] font-semibold rounded-2xl transition-colors cursor-pointer"
                    >
                        {t('common.cancel')}
                    </button>
                    <button 
                        className="flex items-center gap-2 px-6 py-3 bg-red-50 hover:bg-red-100 text-red-600 text-[14px] font-semibold rounded-2xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-50 cursor-pointer"
                        onClick={handleDelete}
                        disabled={!isValid}
                    >
                        <Trash2 className="w-4 h-4" />
                        {t('modals.deletePermanently')}
                    </button>
                </div>
            </div>
        </div>
    );
}
