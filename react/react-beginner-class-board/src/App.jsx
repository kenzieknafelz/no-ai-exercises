        import Header from './components/Header'
        import LessonList from './components/LessonList'
        import Supplies from './components/Supplies'
        import Footer from './components/Footer'

        export default function App() {
          return (
            <div className="app-shell">
              <Header />
              <section className="card">
                <h2>Course Overview</h2>
                <p>General Psychology is a survey of the major
                  psychological topics, theories, and approaches
                  to the scientific study of behavior and mental
                  processes. I am copying this information directly
                  from my college course syllabus lol
                </p>
              </section>
              <LessonList />
              <Supplies />
              <Footer />
            </div>
          )
        }
        