
export default function Card({ title, description, children }) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
            {description && <p className="text-gray-600 mb-4">{description}</p>}
            {children}
        </div>
    )
}
