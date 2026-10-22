import { User3 } from './components/User'
// import { User2 } from './components/User'
// import { User1 } from './components/User'

const App = () => {
  return (
    <div>
      {/* <User2>
        <p>Hello</p>
      </User2> */}
      <User3 name="John Doe" age={22} isStudent={true} />
    </div>
  )
}

export default App
