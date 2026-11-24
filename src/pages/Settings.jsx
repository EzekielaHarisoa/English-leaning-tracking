import { Download } from 'lucide-react'
import { useState } from 'react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { createBackup, restoreBackup } from '../services/backupService.js'
import { parseBackup, summarizeBackup } from '../utils/backup.js'
import { toISODate } from '../utils/date.js'

/**
 * Saves the backup as a file.
 *
 * The link has to be in the document and its object URL has to outlive the
 * click: revoking straight away cancels the transfer in some browsers, so the
 * URL is released once the browser has had time to start reading it.
 */
function downloadJson(data, fileName) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
  )
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.rel = 'noopener'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function Settings() {
  const [pending, setPending] = useState(null)
  const [isBusy, setIsBusy] = useState(false)
  const [feedback, setFeedback] = useState(null)

  async function handleExport() {
    setIsBusy(true)
    setFeedback(null)

    try {
      const backup = await createBackup()
      downloadJson(backup, `english-tracker-${toISODate(new Date())}.json`)
      setFeedback({
        tone: 'success',
        message: `Exported ${summarizeBackup(backup)}.`,
      })
    } catch (exportError) {
      setFeedback({
        tone: 'error',
        message: `The export failed: ${exportError.message}`,
      })
    } finally {
      setIsBusy(false)
    }
  }

  async function handleFile(event) {
    const input = event.target
    const file = input.files?.[0]
    // Allow choosing the same file again after a rejected import.
    input.value = ''

    if (!file) return

    setPending(null)
    setFeedback(null)

    try {
      setPending({ fileName: file.name, backup: parseBackup(await file.text()) })
    } catch (parseError) {
      setFeedback({ tone: 'error', message: parseError.message })
    }
  }

  async function handleImport() {
    const { backup } = pending
    setIsBusy(true)
    setFeedback(null)

    try {
      await restoreBackup(backup)
      setPending(null)
      setFeedback({
        tone: 'success',
        message: `Imported ${summarizeBackup(backup)}.`,
      })
    } catch (importError) {
      setFeedback({
        tone: 'error',
        message: `The import failed: ${importError.message}`,
      })
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
        <p className="mt-1 text-sm text-slate-500">
          Everything is stored on this device only, so the JSON file is your
          backup.
        </p>
      </header>

      {feedback && (
        <p
          role={feedback.tone === 'error' ? 'alert' : 'status'}
          className={`text-sm ${
            feedback.tone === 'error' ? 'text-red-600' : 'text-emerald-700'
          }`}
        >
          {feedback.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Card
          title="Export"
          description="One JSON file with every entry, review and weekly session."
        >
          <p className="text-sm text-slate-600">
            Keep the file somewhere safe: it is the only copy that survives this
            browser.
          </p>
          <div className="mt-4">
            <Button onClick={handleExport} disabled={isBusy}>
              <Download size={16} aria-hidden="true" />
              Download JSON
            </Button>
          </div>
        </Card>

        <Card
          title="Import"
          description="Restores a JSON file exported from this app."
        >
          <p className="text-sm text-slate-600">
            Importing replaces everything stored here. The file is fully checked
            before a single record is written.
          </p>

          <div className="mt-4 grid gap-3">
            {pending ? (
              <>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                  <p className="font-medium text-slate-900">{pending.fileName}</p>
                  <p className="mt-0.5 text-slate-600">
                    {summarizeBackup(pending.backup)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="danger" onClick={handleImport} disabled={isBusy}>
                    {isBusy ? 'Importing…' : 'Replace my data'}
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setPending(null)}
                    disabled={isBusy}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            ) : (
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleFile}
                aria-label="Backup file to import"
                className="block w-full text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-800"
              />
            )}
          </div>
        </Card>
      </div>
    </section>
  )
}

export default Settings
