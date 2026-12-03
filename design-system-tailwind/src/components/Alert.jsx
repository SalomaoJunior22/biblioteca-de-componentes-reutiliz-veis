
import clsx from 'clsx'

const variants = {
    success: 'bg-green-100 text-green-800 border-green-400',
    error: 'bg-red-100 text-red-800 border-red-400',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-400',
}

export default function Alert({ children, variant = 'success' }) {
    return (
        <div
            role="alert"
            className={clsx('p-4 rounded-lg border-l-4', variants[variant])}
        >
            {children}
        </div>
    )
}
