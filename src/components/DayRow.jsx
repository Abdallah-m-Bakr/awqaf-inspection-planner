import MosqueEntry from './MosqueEntry'

const DAY_TYPES = [
  { value: 'مرور', label: 'مرور', color: 'badge-green' },
  { value: 'راحة', label: 'راحة', color: 'badge-orange' },
  { value: 'أعمال مكتب', label: 'أعمال مكتب', color: 'badge-blue' }
]

function DayRow({ day, mosquesList, timesList, onUpdateDay, onAddMosque, onUpdateMosque, onRemoveMosque }) {
  const isDisabled = day.dayType === 'راحة' || day.dayType === 'أعمال مكتب'
  
  const getRowClass = () => {
    let base = 'day-row transition-all duration-300'
    if (day.dayType === 'راحة') return `${base} rest-day`
    if (day.dayType === 'أعمال مكتب') return `${base} office-day`
    return base
  }

  const getDisplayContent = () => {
    if (day.dayType === 'راحة') return 'راحة أسبوعية'
    if (day.dayType === 'أعمال مكتب') return 'أعمال مكتب'
    return null
  }

  const handleDayTypeChange = (newType) => {
    onUpdateDay(day.id, { 
      dayType: newType,
      mosques: newType === 'مرور' ? [{ id: Date.now(), name: '', location: '', time: '' }] : []
    })
  }

  return (
    <tr className={getRowClass()}>
      {/* Day Type Selector */}
      <td className="px-4 py-3 align-top">
        <div className="flex flex-col gap-1">
          {DAY_TYPES.map(type => (
            <button
              key={type.value}
              onClick={() => handleDayTypeChange(type.value)}
              className={`
                px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200
                ${day.dayType === type.value 
                  ? type.value === 'مرور' 
                    ? 'bg-emerald-500 text-white shadow-md' 
                    : type.value === 'راحة'
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }
              `}
            >
              {type.label}
            </button>
          ))}
        </div>
      </td>

      {/* Date */}
      <td className="px-4 py-3 align-top">
        <div className="font-bold text-gray-800 dark:text-gray-200 whitespace-nowrap">
          {day.date}
        </div>
      </td>

      {/* Mosques */}
      <td className="px-4 py-3 align-top min-w-[300px]">
        {isDisabled ? (
          <div className="flex items-center justify-center py-6">
            <span className={`
              text-lg font-bold px-6 py-3 rounded-xl
              ${day.dayType === 'راحة' 
                ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' 
                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
              }
            `}>
              {getDisplayContent()}
            </span>
          </div>
        ) : (
          <div className="space-y-3">
            {day.mosques.map((mosque, index) => (
              <MosqueEntry
                key={mosque.id}
                mosque={mosque}
                index={index}
                mosquesList={mosquesList}
                timesList={timesList}
                onUpdate={(updates) => onUpdateMosque(day.id, mosque.id, updates)}
                onRemove={() => onRemoveMosque(day.id, mosque.id)}
                canRemove={day.mosques.length > 1}
              />
            ))}
            
            <button
              onClick={() => onAddMosque(day.id)}
              className="w-full py-2 px-4 rounded-xl border-2 border-dashed border-emerald-300 dark:border-emerald-600 text-emerald-600 dark:text-emerald-400 font-medium hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              إضافة مسجد
            </button>
          </div>
        )}
      </td>

      {/* Notes */}
      <td className="px-4 py-3 align-top">
        <textarea
          value={day.notes}
          onChange={(e) => onUpdateDay(day.id, { notes: e.target.value })}
          disabled={isDisabled}
          placeholder={isDisabled ? '' : 'ملاحظات...'}
          className={`
            w-full min-w-[150px] px-3 py-2 rounded-lg resize-none
            ${isDisabled 
              ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed' 
              : 'bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
            }
            text-gray-800 dark:text-gray-200 transition-all duration-200 outline-none
          `}
          rows={2}
        />
      </td>
    </tr>
  )
}

export default DayRow
