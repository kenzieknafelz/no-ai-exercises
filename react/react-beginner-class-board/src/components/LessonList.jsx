        const lessons = [
          '7 Major Approaches to Psychology',
          'Psychology of Memory',
          'Sleep & Sleep Disorders',
          'Psychoactive Substances'
        ]

        export default function LessonList() {
          return (
            <section className="card">
              <h2>Lessons</h2>
              <ul>
                {lessons.map((lesson, index) => (
                  <li key={index}>{lesson}</li>
                ))}
              </ul>
            </section>
          )
        }
        