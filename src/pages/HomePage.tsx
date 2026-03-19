import { motion } from 'framer-motion'
import { Button, Card } from '@heroui/react'

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <Card className="p-8 flex flex-col items-center gap-6 text-center shadow-surface">
          {/* Logo / Icon */}
          <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center text-3xl shadow-md">
            🌊
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-foreground tracking-tight">
              Hello, World
            </h1>
            <p className="text-muted text-base leading-relaxed">
              Echora{' '}
              <span className="text-accent font-semibold">app-echora</span>{' '}
              using HeroUI v3, Tailwind CSS v4, and Vite.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 flex-wrap justify-center">
            <Button variant="primary" size="md">
              Get Started
            </Button>
            <Button variant="secondary" size="md">
              Learn More
            </Button>
            <Button variant="tertiary" size="md">
              Docs
            </Button>
          </div>

          {/* Stack badge */}
          <div className="flex flex-wrap gap-2 justify-center">
            {['React 19', 'Vite 5', 'TypeScript', 'HeroUI v3', 'Tailwind v4'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-default text-default-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </Card>
      </motion.div>
    </main>
  )
}
