import React from 'react';
import { Calendar } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  multiline?: boolean;
  rows?: number; // Autorise la propriété rows
}

export function Input({
  label,
  error,
  icon,
  className = '',
  multiline = false,
  type,
  rows, // On l'extrait ici pour l'utiliser sur le textarea
  ...props
}: InputProps) {
  const baseStyles =
    'block w-full rounded-lg border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-[#2D1B4E] focus:ring-[#2D1B4E] sm:text-sm border transition-all';

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="mb-2 block text-sm font-semibold text-[#2D1B4E]">
          {label} {props.required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {multiline ? (
          <textarea
            rows={rows || 4}
            className={`${baseStyles} min-h-[100px] resize-y`}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            type={type}
            className={`${baseStyles} ${icon || type === 'date' ? 'pr-10' : ''}`}
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          />
        )}

        {(icon || type === 'date') && !multiline && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
            {icon || <Calendar className="h-5 w-5" />}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}