import { Link } from 'react-router-dom'
import { getLevelLabel, getTopicLabel } from '../utils/labels'

function levelColor(level) {
  if (level === 'Beginner') return 'bg-emerald-100 text-emerald-700'
  if (level === 'Intermediate') return 'bg-amber-100 text-amber-700'
  return 'bg-rose-100 text-rose-700'
}

function LessonCard({ lesson }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${levelColor(lesson.level)}`}>
          {getLevelLabel(lesson.level)}
        </span>
        <span className="text-xs text-slate-500">{getTopicLabel(lesson.topic)}</span>
      </div>
      <h3 className="mb-4 text-lg font-semibold text-slate-900">{lesson.title}</h3>
      <Link
        to={`/learning/${lesson.id}`}
        className="inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-500"
      >
        Bắt đầu học
      </Link>
    </article>
  )
}

export default LessonCard
