'use client';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                    {label}
                </label>
            )}
            <input
                className={`
          w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg
          text-white placeholder-zinc-500
          focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent
          transition-all duration-200
          ${error ? 'border-red-500' : ''}
          ${className}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
}
