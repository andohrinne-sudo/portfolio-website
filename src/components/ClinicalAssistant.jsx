'use client'

import { useState } from 'react'
import { askClinicalAssistant } from '@/app/actions/chat'

function SearchIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12.01 12.01L15.5 15.5M10.5 6.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
      />
    </svg>
  )
}

export function ClinicalAssistant() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!query.trim()) return

    setIsLoading(true)
    setResponse('')
    try {
      const assistantResponse = await askClinicalAssistant(query)
      setResponse(assistantResponse)
    } catch (error) {
      console.error('Failed to get response from clinical assistant:', error)
      setResponse(
        'Sorry, I encountered an error while processing your request.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mt-12">
      <form onSubmit={handleSubmit} className="group relative">
        <SearchIcon className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 stroke-zinc-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask my Clinical AI..."
          disabled={isLoading}
          className="h-12 w-full rounded-md bg-white/5 pl-11 pr-4 text-zinc-200 ring-1 ring-zinc-900/10 transition placeholder:text-zinc-500 focus:outline-none focus:ring-teal-500 dark:bg-zinc-800/50 dark:ring-white/10 dark:focus:ring-teal-500"
        />
      </form>
      {isLoading && (
        <p className="mt-4 text-sm text-zinc-400">Thinking...</p>
      )}
      {response && (
        <div className="prose prose-invert mt-4 max-w-none text-zinc-400">
          <p>{response}</p>
        </div>
      )}
    </div>
  )
}