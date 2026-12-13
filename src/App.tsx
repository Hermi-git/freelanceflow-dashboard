function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-heading font-semibold text-primary mb-4">
          FreelanceFlow Dashboard
        </h1>
        <p className="text-lg text-muted-foreground font-sans">
          Professional freelance project management
        </p>
        <div className="mt-6 flex gap-4 justify-center">
          <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
            Get Started
          </button>
          <button className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
