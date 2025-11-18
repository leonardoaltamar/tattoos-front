'use client';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    onClick?: () => void;
}

export function Card({ children, className = '', hover = true, onClick }: CardProps) {
    return (
        <div
            onClick={onClick}
            className={`
        bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-6
        ${hover ? 'hover:border-red-600/50 hover:shadow-lg hover:shadow-red-900/20 transition-all duration-300' : ''}
        ${className}
      `}
        >
            {children}
        </div>
    );
}
