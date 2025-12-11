function MosqueEntry({ mosque, index, mosquesList, timesList, onUpdate, onRemove, canRemove }) {
  return (
    <div className="mosque-entry slide-in">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
          مسجد #{index + 1}
        </span>
        {canRemove && (
          <button
            onClick={onRemove}
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors duration-200"
            title="حذف المسجد"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Mosque Name */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
            اسم المسجد
          </label>
          <select
            value={mosque.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white dark:bg-gray-600 border border-gray-200 dark:border-gray-500 text-gray-800 dark:text-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-200"
          >
            <option value="">-- اختر المسجد --</option>
            {mosquesList.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
            موقع المسجد
          </label>
          <input
            type="text"
            value={mosque.location}
            onChange={(e) => onUpdate({ location: e.target.value })}
            placeholder="الموقع..."
            className="w-full px-3 py-2 text-sm rounded-lg bg-white dark:bg-gray-600 border border-gray-200 dark:border-gray-500 text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-200"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
            وقت المرور
          </label>
          <select
            value={mosque.time}
            onChange={(e) => onUpdate({ time: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg bg-white dark:bg-gray-600 border border-gray-200 dark:border-gray-500 text-gray-800 dark:text-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-200"
          >
            <option value="">-- اختر الوقت --</option>
            {timesList.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default MosqueEntry
