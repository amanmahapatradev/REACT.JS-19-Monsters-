import Button from './components/Button'

const App1 = () => {
    return (
        <div>
            <Button label='Click' onClick={() => console.log(['Clicked'])} disabled={false} />
        </div>
    )
}

export default App1