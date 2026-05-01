export const levelLabels = {
  Beginner: 'Sơ cấp',
  Intermediate: 'Trung cấp',
  Advanced: 'Nâng cao',
}

export const topicLabels = {
  Alphabet: 'Bảng chữ cái',
  Conversation: 'Hội thoại',
  Grammar: 'Ngữ pháp',
  Vocabulary: 'Từ vựng',
  Listening: 'Luyện nghe',
  Translation: 'Dịch thuật',
  Numbers: 'Số đếm',
  'Daily Life': 'Đời sống hằng ngày',
  Writing: 'Viết',
  Reading: 'Đọc hiểu',
}

export function getLevelLabel(level) {
  return levelLabels[level] ?? level
}

export function getTopicLabel(topic) {
  return topicLabels[topic] ?? topic
}
