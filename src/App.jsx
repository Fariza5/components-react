import Hello from './components/Hello'
import CourseInfo from './components/CourseInfo'
import StudentCard from './components/StudentCard'
import PrimaryButton from './components/PrimaryButton'
import Card from './components/Card'
import Layout from './components/Layout'
import StudentList from './components/StudentList'
import Menu from './components/Menu'
import Counter from './components/Counter'
import CourseDetails from './components/CourseDetails'
import LivePreview from './components/LivePreview'
import TodoApp from './components/TodoApp'
import StudentFilter from './components/StudentFilter'
import './App.css'

function App() {
  const students = [
    { id: 1, name: "Aida", group: "SE-101", track: "Front-end" },
    { id: 2, name: "Nurlan", group: "SE-102", track: "Back-end" },
    { id: 3, name: "Dastan", group: "SE-103", track: "DevOps" },
  ];

  const menuLinks = ["Home", "Courses", "About", "Contact", "Login"];

  return (
    <div className="app-container">
      <section>
        <h2>Part A: Warm-up</h2>
        <Hello />
        <CourseInfo />
      </section>

      <section>
        <h2>Part B: Props</h2>
        <StudentCard name="Aida" group="SE-101" track="Front-end" />
        <StudentCard name="Nurlan" group="SE-102" track="Back-end" />
        <StudentCard name="Dastan" group="SE-103" track="DevOps" />

        <div style={{ marginTop: '10px' }}>
          <PrimaryButton label="Login" />
          <PrimaryButton label="Register" type="secondary" />
          <PrimaryButton label="Submit" />
        </div>
      </section>

      <section>
        <h2>Part C: Composition</h2>
        <Card>
          <h3>Important Notice</h3>
          <p>Classes are online this Friday.</p>
        </Card>

        <h3>Student Card inside Card Wrapper:</h3>
        <Card>
          <StudentCard name="Aida" group="SE-101" track="Front-end" />
        </Card>

        <h3>Layout Component Demo:</h3>
        <div style={{ border: '1px solid #ccc', height: '300px', overflow: 'auto' }}>
          <Layout>
            <h2>Welcome, students!</h2>
            <p>This is your dashboard.</p>
          </Layout>
        </div>
      </section>

      <section>
        <h2>Part D: Lists</h2>
        <Menu />
        <h3>Menu with custom links:</h3>
        <Menu links={menuLinks} />

        <StudentList students={students} />
      </section>

      <section>
        <h2>Part E: State + Events</h2>
        <Counter />
        <CourseDetails />
        <LivePreview />
      </section>

      <section>
        <h2>Part F: Mini-Projects</h2>
        <TodoApp />
        <StudentFilter students={students} />
      </section>
    </div>
  )
}

export default App
