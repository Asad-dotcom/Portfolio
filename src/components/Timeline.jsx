// src/components/Timeline.jsx
export default function Timeline({ items }) {
  return (
    <div className="relative border-l border-gray-300 dark:border-gray-600 ml-4">
      {items.map((item, index) => (
        <div key={index} className="mb-10 ml-6">
          {/* Circle */}
          <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-indigo-600 rounded-full ring-8 ring-white dark:ring-gray-900"></span>

          {/* Content */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 hover:shadow-xl transition">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {item.title}
            </h3>
            <span className="block text-sm text-gray-500 dark:text-gray-400 mb-2">
              {item.date}
            </span>
            <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
