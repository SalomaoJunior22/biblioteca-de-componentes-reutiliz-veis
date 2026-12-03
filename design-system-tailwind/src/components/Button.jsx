
import clsx from 'clsx'

const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-600 text-white hover:bg-red-700',
}

export default function Button({
    children,
    variant = 'primary',
    disabled = false,
    onClick,
    type = 'button',
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
                'px-4 py-2 rounded-lg font-medium transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400',
                variants[variant],
                disabled && 'opacity-50 cursor-not-allowed'
            )}
        >
            {children}
        </button>
    )
}
