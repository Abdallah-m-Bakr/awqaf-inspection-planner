const DEPARTMENTS = ['إدارة المساجد', 'إدارة الدعوة', 'إدارة المتابعة']
const DIRECTORATES = ['أوقاف الدقهلية', 'أوقاف القاهرة', 'أوقاف الشرقية']

const MONTHS = [
  { value: 1, label: 'يناير' },
  { value: 2, label: 'فبراير' },
  { value: 3, label: 'مارس' },
  { value: 4, label: 'أبريل' },
  { value: 5, label: 'مايو' },
  { value: 6, label: 'يونيو' },
  { value: 7, label: 'يوليو' },
  { value: 8, label: 'أغسطس' },
  { value: 9, label: 'سبتمبر' },
  { value: 10, label: 'أكتوبر' },
  { value: 11, label: 'نوفمبر' },
  { value: 12, label: 'ديسمبر' }
]

function HeaderPanel({ data, onChange }) {
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 10 }, (_, i) => currentYear - 2 + i)

  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="glass-card p-6 mb-6 fade-in">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        بيانات الخطة
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Department */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            الإدارة
          </label>
          <select
            value={data.department}
            onChange={(e) => handleChange('department', e.target.value)}
            className="select-field"
          >
            {DEPARTMENTS.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        {/* Inspector Name */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            اسم المفتش
          </label>
          <input
            type="text"
            value={data.inspectorName}
            onChange={(e) => handleChange('inspectorName', e.target.value)}
            placeholder="أدخل اسم المفتش..."
            className="input-field"
          />
        </div>

        {/* Directorate */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            المديرية
          </label>
          <select
            value={data.directorate}
            onChange={(e) => handleChange('directorate', e.target.value)}
            className="select-field"
          >
            {DIRECTORATES.map(dir => (
              <option key={dir} value={dir}>{dir}</option>
            ))}
          </select>
        </div>

        {/* Area */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            المنطقة
          </label>
          <input
            type="text"
            value={data.area}
            onChange={(e) => handleChange('area', e.target.value)}
            placeholder="أدخل المنطقة..."
            className="input-field"
          />
        </div>

        {/* Month */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            الشهر
          </label>
          <select
            value={data.month}
            onChange={(e) => handleChange('month', parseInt(e.target.value))}
            className="select-field"
          >
            {MONTHS.map(month => (
              <option key={month.value} value={month.value}>{month.label}</option>
            ))}
          </select>
        </div>

        {/* Year */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            السنة
          </label>
          <select
            value={data.year}
            onChange={(e) => handleChange('year', parseInt(e.target.value))}
            className="select-field"
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default HeaderPanel
