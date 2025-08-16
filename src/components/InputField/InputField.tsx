import React, { useState } from 'react';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password';
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  value = '',
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  showClearButton = false,
  showPasswordToggle = false,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    onChange && onChange(e);
  };

  const handleClear = () => setInputValue('');

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const sizeClass =
    size === 'sm' ? 'p-1 text-sm' : size === 'lg' ? 'p-3 text-lg' : 'p-2 text-md';
  const variantClass =
    variant === 'filled'
      ? 'bg-gray-100 border-none'
      : variant === 'ghost'
      ? 'border-none bg-transparent'
      : 'border border-gray-300';

  return (
    <div className="flex flex-col mb-4">
      {label && <label className="mb-1 font-medium">{label}</label>}
      <div className="relative">
        <input
          type={showPasswordToggle && showPassword ? 'text' : type}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full ${sizeClass} ${variantClass} rounded`}
        />
        {showClearButton && inputValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-500"
          >
            ✕
          </button>
        )}
        {showPasswordToggle && type === 'password' && (
          <button
            type="button"
            onClick={handleTogglePassword}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {helperText && <span className="text-gray-500 text-sm">{helperText}</span>}
      {invalid && errorMessage && <span className="text-red-500 text-sm">{errorMessage}</span>}
    </div>
  );
};

export default InputField;
