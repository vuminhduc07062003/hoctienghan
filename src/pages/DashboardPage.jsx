import { Link } from 'react-router-dom'
import { 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Trophy, 
  ArrowRight 
} from 'lucide-react'
import ProgressBar from '../components/ProgressBar'
import { useAuth } from '../context/useAuth'
import { useLearning } from '../context/useLearning'
import { lessons } from '../data/mockData'
import { getLevelLabel } from '../utils/labels'

function DashboardPage() {
  const { user } = useAuth()
  const { progressRecords, lessonHistory } = useLearning()

  // Logic tính toán dữ liệu
  const userProgress = progressRecords
    .filter((item) => item.user_id === user.id)
    .sort((a, b) => new Date(b.updated_at ?? 0).getTime() - new Date(a.updated_at ?? 0).getTime())
  const completedCount = userProgress.filter((item) => item.completed).length
  const totalLessons = lessons.length
  const completionPercentage = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0
  
  // Lấy bài học gần nhất
  const latestLesson = lessonHistory.find((item) => item.userId === user.id)
  
  // Tính điểm trung bình
  const avgScore = userProgress.length 
    ? Math.round(userProgress.reduce((acc, curr) => acc + curr.score, 0) / userProgress.length) 
    : 0

  return (
    <div className="space-y-8 pb-10">
      {/* --- PHẦN CHÀO MỪNG & TIẾN ĐỘ TỔNG THỂ --- */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">Chào mừng trở lại, {user.name}!</h1>
            <p className="mt-2 text-slate-500">Hôm nay bạn muốn học thêm về chủ đề Hán Việt nào?</p>
          </div>
          <div className="w-full md:w-72">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium text-slate-700">Tiến độ tổng thể</span>
              <span className="text-brand-600 font-bold">{completionPercentage}%</span>
            </div>
            <ProgressBar value={completionPercentage} />
          </div>
        </div>
        {/* Trang trí nhẹ phía sau */}
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-50/50" />
      </section>

      {/* --- THẺ THỐNG KÊ NHANH --- */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Bài học đã xong', value: completedCount, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Điểm trung bình', value: `${avgScore}%`, icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Tổng bài học', value: totalLessons, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Đang học', value: userProgress.length - completedCount, icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <span className="text-sm text-slate-500">{stat.label}</span>
            <span className="text-xl font-bold text-slate-900">{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* --- BÀI HỌC VỪA XONG (Bên trái) --- */}
        <section className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Lịch sử bài đã học</h2>
            <Link to="/lessons" className="text-sm font-medium text-brand-600 hover:underline">Xem tất cả</Link>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <ul className="divide-y divide-slate-100">
              {userProgress.length ? (
                userProgress.slice(0, 5).map((item) => {
                  const lesson = lessons.find((l) => l.id === item.lesson_id)
                  return (
                    <li key={item.lesson_id} className="flex items-center justify-between p-4 transition hover:bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-brand-500" />
                        <span className="font-medium text-slate-700">{lesson?.title ?? item.lesson_id}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`text-sm font-semibold ${item.score >= 80 ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {item.score}%
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-500 uppercase">
                          {getLevelLabel(lesson?.level)}
                        </span>
                      </div>
                    </li>
                  )
                })
              ) : (
                <li className="p-8 text-center text-slate-500">Bạn chưa bắt đầu bài học nào. Hãy khám phá lộ trình ngay!</li>
              )}
            </ul>
          </div>
        </section>

        {/* --- TIẾP TỤC HỌC (Bên phải) --- */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Tiếp tục học</h2>
          {latestLesson ? (
            <article className="group rounded-2xl border border-brand-100 bg-brand-50/30 p-6 shadow-sm transition hover:bg-brand-50">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Bài học gần nhất</span>
              <h3 className="mt-2 text-xl font-bold text-slate-900">{latestLesson.lessonTitle}</h3>
              <p className="mt-2 text-sm text-slate-600">Bạn đang học dở bài này. Hãy hoàn thành nó để nhận thêm điểm thưởng nhé!</p>
              
              <Link
                to={`/learning/${latestLesson.lessonId}`}
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 font-semibold text-white transition hover:bg-brand-700 shadow-md shadow-brand-200"
              >
                Học tiếp ngay <ArrowRight size={18} />
              </Link>
            </article>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
               <p className="text-sm text-slate-500">Bạn chưa có lịch sử học tập.</p>
               <Link to="/lessons" className="mt-4 inline-block text-sm font-bold text-brand-600">Bắt đầu bài đầu tiên →</Link>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default DashboardPage