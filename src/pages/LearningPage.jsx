import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import { useAuth } from '../context/useAuth'
import { useLearning } from '../context/useLearning'
import { lessons, questions } from '../data/mockData'
import { getLevelLabel, getTopicLabel } from '../utils/labels'

function normalizeText(value) {
  return value.trim().toLowerCase()
}

function LearningLessonContent({ lessonId }) {
  const { user } = useAuth()
  const { saveProgress, addHistory, touchLessonProgress } = useLearning()
  const navigate = useNavigate()
  const lesson = lessons.find((item) => item.id === lessonId)
  const lessonIndex = lessons.findIndex((item) => item.id === lessonId)
  const nextLesson = lessonIndex >= 0 ? lessons[lessonIndex + 1] : null
  const lessonQuestions = useMemo(
    () => questions.filter((item) => item.lesson_id === lessonId),
    [lessonId],
  )
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [status, setStatus] = useState('idle')
  const [correctCount, setCorrectCount] = useState(0)

  const currentQuestion = lessonQuestions[currentIndex]
  const progressPercent = lessonQuestions.length
    ? Math.round(((currentIndex + 1) / lessonQuestions.length) * 100)
    : 0
  const isFinished = currentIndex >= lessonQuestions.length

  useEffect(() => {
    if (lesson && user) {
      addHistory({ userId: user.id, lessonId: lesson.id, lessonTitle: lesson.title })
      touchLessonProgress({ userId: user.id, lessonId: lesson.id })
    }
  }, [lesson, user, addHistory, touchLessonProgress])

  if (!lesson) {
    return <p className="rounded-lg bg-red-50 p-4 text-red-500">Không tìm thấy bài học.</p>
  }

  const submitAnswer = () => {
    if (!currentQuestion || !selectedAnswer) return
    const isCorrect =
      normalizeText(selectedAnswer) === normalizeText(currentQuestion.correct_answer)
    if (isCorrect) setCorrectCount((prev) => prev + 1)
    setStatus(isCorrect ? 'correct' : 'wrong')
  }

  const onNext = () => {
    if (currentIndex === lessonQuestions.length - 1) {
      const score = Math.round((correctCount / lessonQuestions.length) * 100)
      saveProgress({
        userId: user.id,
        lessonId,
        score,
        completed: true,
      })
      setCurrentIndex((prev) => prev + 1)
      return
    }
    setSelectedAnswer('')
    setStatus('idle')
    setCurrentIndex((prev) => prev + 1)
  }

  const goToNextLesson = () => {
    if (!nextLesson) return
    navigate(`/learning/${nextLesson.id}`)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Danh sách bài học đã học</h2>
        <div className="space-y-2">
          {lessons.map((item) => (
            <Link
              key={item.id}
              to={`/learning/${item.id}`}
              className={`block rounded-lg px-3 py-2 text-sm ${
                item.id === lessonId
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </aside>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">{lesson.title}</h1>
        <p className="mb-4 text-sm text-slate-500">
          {getLevelLabel(lesson.level)} - {getTopicLabel(lesson.topic)}
        </p>
        <ProgressBar value={progressPercent} />

        {isFinished ? (
          <div className="mt-8 rounded-xl bg-emerald-50 p-6">
            <h3 className="text-xl font-semibold text-emerald-700">Hoàn thành bài học</h3>
            <p className="mt-2 text-slate-700">
              Bạn đã trả lời đúng {correctCount}/{lessonQuestions.length} câu hỏi.
            </p>
            {nextLesson ? (
              <button
                type="button"
                onClick={goToNextLesson}
                className="mt-4 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-white hover:bg-brand-500"
              >
                Học bài tiếp theo
              </button>
            ) : (
              <Link
                to="/dashboard"
                className="mt-4 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-white hover:bg-brand-500"
              >
                Xem bảng điều khiển
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-6">
            <div className="mb-5 rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-medium text-slate-500">Câu hỏi {currentIndex + 1}</p>
              <h3 className="mt-2 text-lg font-medium text-slate-900">{currentQuestion?.question}</h3>
              {currentQuestion?.type === 'listening' && (
                <p className="mt-3 text-sm text-brand-600">
                  Âm thanh: "{currentQuestion.audio_text}"
                </p>
              )}
            </div>

            {['multiple_choice', 'listening'].includes(currentQuestion?.type) ? (
              <div className="grid gap-3">
                {currentQuestion?.options?.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedAnswer(option)}
                    className={`rounded-lg border px-4 py-3 text-left transition ${
                      selectedAnswer === option
                        ? 'border-brand-500 bg-brand-50 text-brand-600'
                        : 'border-slate-200 hover:border-brand-400'
                    } ${
                      status !== 'idle' && option === currentQuestion.correct_answer
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : ''
                    } ${
                      status === 'wrong' && selectedAnswer === option
                        ? 'border-red-500 bg-red-50 text-red-600'
                        : ''
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <input
                value={selectedAnswer}
                onChange={(event) => setSelectedAnswer(event.target.value)}
                className={`w-full rounded-lg border px-4 py-3 outline-none ${
                  status === 'correct'
                    ? 'border-emerald-500 bg-emerald-50'
                    : status === 'wrong'
                      ? 'border-red-500 bg-red-50'
                      : 'border-slate-300 focus:border-brand-500'
                }`}
                placeholder="Nhập câu trả lời..."
              />
            )}

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={submitAnswer}
                disabled={status !== 'idle'}
                className="rounded-lg bg-brand-600 px-5 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Kiểm tra
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={status === 'idle'}
                className="rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Câu hỏi tiếp theo
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

function LearningPage() {
  const { lessonId } = useParams()
  return <LearningLessonContent key={lessonId} lessonId={lessonId} />
}

export default LearningPage
