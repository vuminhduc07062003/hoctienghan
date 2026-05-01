/* eslint-disable react-refresh/only-export-components */
import { createContext, useMemo, useState } from 'react'
import { progress as mockProgress } from '../data/mockData'

const PROGRESS_KEY = 'korean_learning_progress'
const HISTORY_KEY = 'korean_learning_history'
export const LearningContext = createContext(null)

function readJsonStorage(key, fallback) {
  const raw = localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function LearningProvider({ children }) {
  const [progressRecords, setProgressRecords] = useState(() =>
    readJsonStorage(PROGRESS_KEY, mockProgress).map((item) => ({
      ...item,
      updated_at: item.updated_at ?? new Date().toISOString(),
    })),
  )
  const [lessonHistory, setLessonHistory] = useState(() => readJsonStorage(HISTORY_KEY, []))

  const saveProgress = ({ userId, lessonId, score, completed }) => {
    setProgressRecords((prev) => {
      const index = prev.findIndex((item) => item.user_id === userId && item.lesson_id === lessonId)
      const updated = [...prev]
      const nextItem = {
        user_id: userId,
        lesson_id: lessonId,
        score,
        completed,
        updated_at: new Date().toISOString(),
      }
      if (index === -1) updated.push(nextItem)
      else updated[index] = nextItem
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const touchLessonProgress = ({ userId, lessonId }) => {
    setProgressRecords((prev) => {
      const index = prev.findIndex((item) => item.user_id === userId && item.lesson_id === lessonId)
      const updated = [...prev]
      if (index === -1) {
        updated.push({
          user_id: userId,
          lesson_id: lessonId,
          score: 0,
          completed: false,
          updated_at: new Date().toISOString(),
        })
      } else {
        updated[index] = {
          ...updated[index],
          updated_at: new Date().toISOString(),
        }
      }
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const addHistory = ({ userId, lessonId, lessonTitle }) => {
    const item = { userId, lessonId, lessonTitle, viewedAt: new Date().toISOString() }
    setLessonHistory((prev) => {
      const updated = [item, ...prev].slice(0, 20)
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const value = useMemo(
    () => ({ progressRecords, lessonHistory, saveProgress, addHistory, touchLessonProgress }),
    [progressRecords, lessonHistory],
  )

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
}
