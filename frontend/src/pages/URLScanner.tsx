import { useState } from 'react'

function URLScanner() {
  const [url, setUrl] = useState('')

  const handleScan = () => {
    if (!url.trim()) {
      alert('Please enter a website URL')
      return
    }

    alert('URL submitted for scanning!')
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-3xl">

        <h1 className="text-3xl font-bold text-slate-800">
          URL Scanner
        </h1>

        <p className="mt-2 text-slate-600">
          Check website links for suspicious patterns and potential threats.
        </p>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">

          <label className="font-semibold text-slate-700">
            Enter Website URL
          </label>

          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="mt-3 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
          />

          <button
            onClick={handleScan}
            className="mt-5 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Scan URL
          </button>

        </div>
      </div>
    </div>
  )
}

export default URLScanner