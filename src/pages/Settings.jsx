import { Download, Upload } from 'lucide-react'
import { useState } from 'react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Modal from '../components/Modal.jsx'
import PageHeader from '../components/PageHeader.jsx'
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
  const [isImportOpen, setIsImportOpen] = useState(false)
  const [pending, setPending] = useState(null)
  const [importError, setImportError] = useState(null)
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

  function openImport() {
    setPending(null)
    setImportError(null)
    setIsImportOpen(true)
  }

  function closeImport() {
    setIsImportOpen(false)
    setPending(null)
    setImportError(null)
  }

  async function handleFile(event) {
    const input = event.target
    const file = input.files?.[0]
    // Allow choosing the same file again after a rejected import.
    input.value = ''

    if (!file) return

    setPending(null)
    setImportError(null)

    try {
      setPending({ fileName: file.name, backup: parseBackup(await file.text()) })
    } catch (parseError) {
      setImportError(parseError.message)
    }
  }

  async function handleImport() {
    const { backup } = pending
    setIsBusy(true)
    setImportError(null)

    try {
      await restoreBackup(backup)
      closeImport()
      setFeedback({
        tone: 'success',
        message: `Imported ${summarizeBackup(backup)}.`,
      })
    } catch (restoreError) {
      setImportError(restoreError.message)
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <section className="space-y-6">
      <PageHeader
        title="Settings"
        description="Everything is stored on this device only, so the JSON file is your backup."
      />

      {feedback && (
        <p
          role={feedback.tone === 'error' ? 'alert' : 'status'}
          className={`text-sm font-medium ${
            feedback.tone === 'error' ? 'text-bbc-red' : 'text-emerald-700'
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
          <p className="text-sm text-bbc-muted">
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
          <p className="text-sm text-bbc-muted">
            Importing replaces everything stored here. The file is fully checked
            before a single record is written.
          </p>
          <div className="mt-4">
            <Button variant="secondary" onClick={openImport}>
              <Upload size={16} aria-hidden="true" />
              Choose a backup file
            </Button>
          </div>
        </Card>
      </div>

      {isImportOpen && (
        <Modal
          title="Import backup"
          description="Restores a JSON file exported from this app."
          onClose={closeImport}
        >
          <div className="grid gap-3">
            {pending ? (
              <>
                <div className="border border-bbc-border border-l-4 border-l-bbc-black bg-bbc-grey px-3 py-2 text-sm">
                  <p className="font-bold text-bbc-black">
                    {pending.fileName}
                  </p>
                  <p className="mt-0.5 text-bbc-muted">
                    {summarizeBackup(pending.backup)}
                  </p>
                </div>

                <p className="text-sm text-bbc-black">
                  Replacing your data cannot be undone. Export a backup first if
                  you want to keep the current records.
                </p>

                <div className="flex justify-end gap-2">
                  <Button
                    variant="secondary"
                    onClick={closeImport}
                    disabled={isBusy}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    onClick={handleImport}
                    disabled={isBusy}
                  >
                    {isBusy ? 'Importing…' : 'Replace my data'}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFile}
                  aria-label="Backup file to import"
                  className="block w-full text-sm text-bbc-muted file:mr-3 file:cursor-pointer file:border-0 file:bg-bbc-black file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-bbc-red"
                />
                {!importError && (
                  <p className="text-sm text-bbc-muted">
                    Nothing is written until you confirm on the next screen.
                  </p>
                )}
              </>
            )}

            {importError && (
              <p role="alert" className="text-sm font-medium text-bbc-red">
                {importError}
              </p>
            )}
          </div>
        </Modal>
      )}
    </section>
  )
}

export default Settings
