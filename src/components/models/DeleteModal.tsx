import { AlertCircle, Trash2, X } from "lucide-react";
import { useState, useEffect } from "react";

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    name: string;
    onDelete?: () => void;
}

export default function DeleteModal({isOpen, onClose, name, onDelete}: DeleteModalProps) {
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        if (!isOpen) {
            setInputValue('');
        }
    }, [isOpen]);

    if(!isOpen) return null;

    const handleDelete = () => {
        if(inputValue === 'delete'){
            if (onDelete) onDelete();
            onClose();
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
                    <h2 className="text-xl font-bold text-primary">Confirm Deletion</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2 -mr-2 rounded-lg hover:bg-red-50"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="bg-red-50/80 border border-red-100 rounded-2xl p-5 flex gap-3 mt-4">
                    <AlertCircle className="text-red-500 w-5 h-5 shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1">
                        <h3 className="font-semibold text-[15px] text-red-600">This action cannot be undone</h3>
                        <p className="text-[13px] text-red-600/90 leading-relaxed">
                            You are about to permanently delete <span className="font-semibold">{name}</span>. All associated data will be removed.
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                    <label className="text-[14px] text-gray-600">
                        Type <span className="font-semibold text-gray-900">delete</span> to confirm:
                    </label>
                    <input 
                        type="text" 
                        placeholder="delete" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-[15px] outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-gray-300"
                    />
                </div>

                <div className="flex items-center justify-center gap-3 mt-8">
                    <button 
                        onClick={onClose}
                        className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[14px] font-semibold rounded-2xl transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        className="flex items-center gap-2 px-6 py-3 bg-red-50 hover:bg-red-100 text-red-600 text-[14px] font-semibold rounded-2xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-50"
                        onClick={handleDelete}
                        disabled={inputValue !== 'delete'}
                    >
                        <Trash2 className="w-4 h-4" />
                        Delete Permanently
                    </button>
                </div>
            </div>
        </div>
    );
}
