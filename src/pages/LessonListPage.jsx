import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import LessonCard from '../components/LessonCard'
import { lessons } from '../data/mockData'
import { getTopicLabel } from '../utils/labels'

function LessonListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [level, setLevel] = useState('All')
  const topic = searchParams.get('topic') || 'All'
  const keyword = (searchParams.get('q') || '').trim().toLowerCase()

  const topicOptions = useMemo(() => ['All', ...new Set(lessons.map((item) => item.topic))], [])

  const filteredLessons = useMemo(
    () =>
      lessons.filter((lesson) => {
        const byLevel = level === 'All' || lesson.level === level
        const byTopic = topic === 'All' || lesson.topic === topic
        const byKeyword = !keyword || lesson.title.toLowerCase().includes(keyword)
        return byLevel && byTopic && byKeyword
      }),
    [level, topic, keyword],
  )

  return (
    <section>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Danh sách bài học</h1>
      <p className="mb-6 text-slate-500">Lọc theo level và chủ đề để tìm bài học phù hợp.</p>

      <div className="mb-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <select
          value={level}
          onChange={(event) => setLevel(event.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
        >
          <option value="All">Tất cả level</option>
          <option value="Beginner">Bắt đầu</option>
          <option value="Intermediate">Trung bình</option>
          <option value="Advanced">Nâng cao</option>
        </select>

        <select
          value={topic}
          onChange={(event) => {
            const nextTopic = event.target.value
            const nextParams = new URLSearchParams(searchParams)
            if (nextTopic === 'All') nextParams.delete('topic')
            else nextParams.set('topic', nextTopic)
            setSearchParams(nextParams)
          }}
          className="rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand-500"
        >
          {topicOptions.map((item) => (
            <option key={item} value={item}>
              {item === 'All' ? 'Tất cả chủ đề' : getTopicLabel(item)}
            </option>
          ))}
        </select>

        <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-500">
          {filteredLessons.length} bài học
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </section>
  )
}

export default LessonListPage
