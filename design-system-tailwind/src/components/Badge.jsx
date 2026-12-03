
import clsx from 'clsx'

const variants = {
    default: 'bg-gray-100 text-gray-800',
    info: 'bg-blue-100 text-blue-800',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
}

export default function Badge({ children, variant = 'default' }) {
    return (
        <span
            className={clsx(
                'inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold',
                variants[variant]
            )}
        >
            {children}
        </span>
    )
}
