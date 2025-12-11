import { useState, useEffect } from 'react'
import HeaderPanel from './components/HeaderPanel'
import DayRow from './components/DayRow'
import { exportToWord } from './utils/exportDocx'

const MOSQUES_LIST = [
  'مسجد الرحمن',
  'مسجد التقوى',
  'مسجد الإيمان',
  'مسجد النور',
  'مسجد الهدى',
  'مسجد السلام',
  'مسجد الفتح',
  'مسجد الصفا',
  'مسجد المروة',
  'مسجد الإخلاص',
  'مسجد التوحيد',
  'مسجد الفردوس',
  'مسجد الجنة',
  'مسجد الكوثر',
  'مسجد البركة'
]

const TIMES_LIST = ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء']

const ARABIC_WEEKDAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

const ARABIC_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
]

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark')
  })

  const [headerData, setHeaderData] = useState({
    department: 'إدارة المساجد',
    inspectorName: '',
    directorate: 'أوقاف الدقهلية',
    area: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  })

  const [days, setDays] = useState([])


  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    if (newMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  // Generate days when month/year changes
  useEffect(() => {
    const daysInMonth = new Date(headerData.year, headerData.month, 0).getDate()
    const newDays = []

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(headerData.year, headerData.month - 1, d)
      const weekday = ARABIC_WEEKDAYS[date.getDay()]
      const isFriday = date.getDay() === 5

      newDays.push({
        id: d,
        date: `${weekday} ${d}/${headerData.month}/${headerData.year}`,
        dayType: isFriday ? 'راحة' : 'مرور',
        mosques: isFriday ? [] : [{
          id: Date.now() + d,
          name: '',
          location: '',
          time: ''
        }],
        notes: ''
      })
    }

    setDays(newDays)
  }, [headerData.month, headerData.year])

  const updateDay = (dayId, updates) => {
    setDays(prevDays =>
      prevDays.map(day =>
        day.id === dayId ? { ...day, ...updates } : day
      )
    )
  }

  const addMosque = (dayId) => {
    setDays(prevDays =>
      prevDays.map(day => {
        if (day.id === dayId) {
          return {
            ...day,
            mosques: [
              ...day.mosques,
              { id: Date.now(), name: '', location: '', time: '' }
            ]
          }
        }
        return day
      })
    )
  }

  const updateMosque = (dayId, mosqueId, updates) => {
    setDays(prevDays =>
      prevDays.map(day => {
        if (day.id === dayId) {
          return {
            ...day,
            mosques: day.mosques.map(mosque =>
              mosque.id === mosqueId ? { ...mosque, ...updates } : mosque
            )
          }
        }
        return day
      })
    )
  }

  const removeMosque = (dayId, mosqueId) => {
    setDays(prevDays =>
      prevDays.map(day => {
        if (day.id === dayId && day.mosques.length > 1) {
          return {
            ...day,
            mosques: day.mosques.filter(mosque => mosque.id !== mosqueId)
          }
        }
        return day
      })
    )
  }

  const getPlanData = () => ({
    header: {
      ...headerData,
      monthName: ARABIC_MONTHS[headerData.month - 1]
    },
    days: days.map(day => ({
      date: day.date,
      dayType: day.dayType,
      mosques: day.dayType === 'مرور' ? day.mosques : [],
      notes: day.notes
    }))
  })

  const handleExportWord = () => {
    exportToWord(getPlanData())
  }

  return (
    <div dir="rtl" className="min-h-screen pb-10">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-400/20 dark:bg-emerald-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-400/20 dark:bg-teal-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8 fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🕌</span>
              <span className="text-xl font-bold bg-gradient-to-l from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                وزارة الأوقاف
              </span>
            </div>
            
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 hover:scale-110 transition-transform duration-200"
              aria-label="تبديل الوضع الليلي"
            >
              {darkMode ? (
                <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 bg-gradient-to-l from-emerald-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
            خطة السير عن شهر {ARABIC_MONTHS[headerData.month - 1]} / سنة {headerData.year}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            نظام إعداد خطة التفتيش الشهرية
          </p>
        </header>

        {/* Header Panel */}
        <HeaderPanel
          data={headerData}
          onChange={setHeaderData}
        />

        {/* Action Button */}
        <div className="flex flex-wrap gap-4 justify-center my-6 fade-in">
          <button
            onClick={handleExportWord}
            className="btn-gold flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            تصدير إلى Word
          </button>
        </div>

        {/* Days Table */}
        <div className="glass-card overflow-hidden fade-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="table-header">
                  <th className="px-4 py-4 text-right font-bold whitespace-nowrap">نوع اليوم</th>
                  <th className="px-4 py-4 text-right font-bold whitespace-nowrap">تاريخ اليوم</th>
                  <th className="px-4 py-4 text-right font-bold whitespace-nowrap min-w-[300px]">المساجد</th>
                  <th className="px-4 py-4 text-right font-bold whitespace-nowrap">ملاحظات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {days.map(day => (
                  <DayRow
                    key={day.id}
                    day={day}
                    mosquesList={MOSQUES_LIST}
                    timesList={TIMES_LIST}
                    onUpdateDay={updateDay}
                    onAddMosque={addMosque}
                    onUpdateMosque={updateMosque}
                    onRemoveMosque={removeMosque}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} وزارة الأوقاف المصرية - نظام خطة التفتيش</p>
        </footer>
      </div>

    </div>
  )
}

export default App
