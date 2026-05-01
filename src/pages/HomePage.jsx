import { Link } from 'react-router-dom'
import LessonCard from '../components/LessonCard'
import { lessons } from '../data/mockData'
import { getTopicLabel } from '../utils/labels'

const promoBanners = [
  {
    id: 'b1',
    title: 'Tuần lễ học miễn phí TOPIK',
    description: 'Mở khóa chuỗi bài nghe - đọc nâng cao trong 7 ngày.',
    cta: 'Học ngay',
    to: '/lessons?level=Advanced',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=80',
    },
  {
    id: 'b2',
    title: 'Luyện phát âm Hangul',
    description: 'Chuỗi bài tập nghe - nói cho người mới bắt đầu.',
    cta: 'Khám phá',
    to: '/lessons?topic=Alphabet',
    image:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'b3',
    title: 'Combo từ vựng giao tiếp',
    description: 'Học nhanh chủ đề mua sắm, đi lại và đời sống.',
    cta: 'Xem bài học',
    to: '/lessons?topic=Vocabulary',
    image:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
  },
]

function HomePage() {
  const featuredLessons = lessons.slice(0, 3)
  const topics = [...new Set(lessons.map((item) => item.topic))]
  const [mainBanner, ...sideBanners] = promoBanners

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-brand-50 to-indigo-50 p-8 md:p-10">
        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
          Học tiếng Hàn cho người Việt - từ cơ bản đến TOPIK
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Lộ trình rõ ràng, bài tập tương tác, và bảng điều khiển theo dõi tiến độ theo ngày.
        </p>
        <Link
          to="/lessons"
          className="mt-6 inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-500"
        >
          Khám phá bài học
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Ưu đãi & quảng cáo học tập</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <article
            className="group relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm lg:col-span-2"
            style={{
              backgroundImage: `linear-gradient(100deg, rgba(15,23,42,0.75), rgba(15,23,42,0.35)), url(${mainBanner.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="p-7 md:p-9">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80">Banner nổi bật</p>
              <h3 className="mt-3 max-w-xl text-2xl font-bold text-white md:text-3xl">{mainBanner.title}</h3>
              <p className="mt-3 max-w-lg text-sm text-white/85 md:text-base">{mainBanner.description}</p>
              <Link
                to={mainBanner.to}
                className="mt-6 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition group-hover:bg-brand-50"
              >
                {mainBanner.cta}
              </Link>
            </div>
          </article>

          <div className="grid gap-4">
            {sideBanners.map((banner) => (
              <article
                key={banner.id}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
                style={{
                  backgroundImage: `linear-gradient(100deg, rgba(15,23,42,0.72), rgba(15,23,42,0.3)), url(${banner.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white">{banner.title}</h3>
                  <p className="mt-2 text-sm text-white/85">{banner.description}</p>
                  <Link
                    to={banner.to}
                    className="mt-4 inline-flex rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 transition group-hover:bg-brand-50"
                  >
                    {banner.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Lộ trình học</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Bài học nổi bật</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Chủ đề học</h2>
        <div className="flex flex-wrap gap-3">
          {topics.map((topic) => (
            <Link
              key={topic}
              to={`/lessons?topic=${encodeURIComponent(topic)}`}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:border-brand-500 hover:text-brand-600"
            >
              {getTopicLabel(topic)}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
