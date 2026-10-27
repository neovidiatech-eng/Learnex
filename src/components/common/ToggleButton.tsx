import { useState } from "react";

interface ToggleButtonProps {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
}

export default function ToggleButton({ checked, onChange, disabled = false }: ToggleButtonProps) {
    const [internalIsOn, setInternalIsOn] = useState(false);
    const isControlled = checked !== undefined;
    const isOn = isControlled ? checked : internalIsOn;

    const handleToggle = () => {
        if (disabled) return;
        const nextState = !isOn;
        if (!isControlled) {
            setInternalIsOn(nextState);
        }
        onChange?.(nextState);
    };

    return (
        <div className="flex items-center justify-center p-1">
            <button
                type="button"
                role="switch"
                aria-checked={isOn}
                disabled={disabled}
                onClick={handleToggle}
                className={`w-11 h-5.5 rounded-full p-1 transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    isOn ? 'bg-amber-600' : 'bg-gray-400'
                }`}
            >
                <div
                    className={`w-3.5 h-3.5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                        isOn ? 'translate-x-5.5' : 'translate-x-0'
                    }`}
                />
            </button>
        </div>
    );
}