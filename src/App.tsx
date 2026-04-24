import { Card } from './components/ui/card'

function App() {
  return (
    <div  className='w-screen h-screen flex items-center justify-center'>
      <Card>
        <h1 className='text-2xl font-bold mb-4'>Welcome to React Template</h1>
        <p className='text-gray-600'>This is a simple React template with Vite and Tailwind CSS.</p>
      </Card>
    </div>
  )
}

export default App