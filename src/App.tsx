import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './App.css'

const MIN_FACES = 2
const MAX_FACES = 6

type Face = {
  id: string
  name: string
  url: string
}

// All the words the app says, in one place, so they're easy to tweak.
const copy = {
  tagline: 'Squish a bunch of faces into one legendary reaction GIF.',
  addHeading: 'Step 1: Grab some faces',
  addBody: `Pick ${MIN_FACES} to ${MAX_FACES} pics making the same face. Squints, side-eye, jaw drops, the full dramatic gasp. Pets are always welcome.`,
  consent: 'Only stack people who are cool with it. (Pets always say yes.)',
  addButton: 'Grab faces',
  privacy: 'Your pics never leave your device. No uploads, no accounts, no snooping.',
  stackHeading: 'Step 2: Your stack',
  empty: `It’s quiet in here. Too quiet. Add at least ${MIN_FACES} faces to start stacking.`,
  added: (count: number) => (count === 1 ? 'Face acquired.' : `${count} faces just joined the squad.`),
  hatTrick: 'Hat trick! 🏒',
  fullSquad: `Full squad! That’s the max of ${MAX_FACES}.`,
  tooMany: (count: number) => `Whoa, the bench only fits ${MAX_FACES}. Added the first ${count}.`,
  notImages: 'Some of those weren’t pics (or wouldn’t open), so they went to the penalty box.',
  removed: 'Face benched.',
  count: (count: number) =>
    count === 0 ? 'Stack’s empty.' : `${count} ${count === 1 ? 'face' : 'faces'} in the stack.`,
  needMore: (count: number) => `Add ${count} more ${count === 1 ? 'face' : 'faces'} to make it a stack.`,
  bench: 'Bench',
  benchLabel: (name: string) => `Remove ${name} from the stack`,
  teaser: 'Coming soon: Whoopee Mode. Yes, the sound effects are exactly what you think.',
}

type AddResult = {
  before: number
  after: number
  rejected: number
  overflow: boolean
}

function statusFor({ before, after, rejected, overflow }: AddResult) {
  const added = after - before
  if (rejected > 0) return copy.notImages
  if (overflow) return copy.tooMany(added)
  if (after === MAX_FACES) return copy.fullSquad
  if (before < 3 && after >= 3) return copy.hatTrick
  return copy.added(added)
}

// Turns a file into a face only if the browser can actually decode it.
// Files that fail (corrupted or unsupported) are released right away.
async function loadFace(file: File): Promise<Face | null> {
  const url = URL.createObjectURL(file)
  const image = new Image()
  image.src = url
  try {
    await image.decode()
    return { id: crypto.randomUUID(), name: file.name, url }
  } catch {
    URL.revokeObjectURL(url)
    return null
  }
}

function App() {
  const [faces, setFaces] = useState<Face[]>([])
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const facesRef = useRef<Face[]>([])
  const announceTimer = useRef<number | undefined>(undefined)

  // Images stay on this device: each file becomes a local object URL.
  // Release them all when the app closes.
  useEffect(() => {
    return () => {
      facesRef.current.forEach((face) => URL.revokeObjectURL(face.url))
      window.clearTimeout(announceTimer.current)
    }
  }, [])

  function updateFaces(next: Face[]) {
    facesRef.current = next
    setFaces(next)
  }

  // Clear the live region, then fill it on the next tick, so screen
  // readers announce every update, even when the words repeat.
  function announce(text: string) {
    window.clearTimeout(announceTimer.current)
    setMessage('')
    announceTimer.current = window.setTimeout(() => setMessage(text), 100)
  }

  async function addFiles(files: File[]) {
    if (files.length === 0) return
    const images = files.filter((file) => file.type.startsWith('image/'))
    const candidates = images.slice(0, MAX_FACES - facesRef.current.length)
    const loaded = (await Promise.all(candidates.map(loadFace))).filter((face): face is Face => face !== null)

    // Check the room again: another batch may have landed while these decoded.
    const before = facesRef.current.length
    const accepted = loaded.slice(0, MAX_FACES - before)
    loaded.slice(accepted.length).forEach((face) => URL.revokeObjectURL(face.url))
    updateFaces([...facesRef.current, ...accepted])

    const result: AddResult = {
      before,
      after: before + accepted.length,
      rejected: files.length - images.length + (candidates.length - loaded.length),
      overflow: images.length > candidates.length || loaded.length > accepted.length,
    }
    announce(`${statusFor(result)} ${copy.count(result.after)}`)
  }

  function removeFace(id: string) {
    const face = facesRef.current.find((item) => item.id === id)
    if (face) URL.revokeObjectURL(face.url)
    const next = facesRef.current.filter((item) => item.id !== id)
    updateFaces(next)
    announce(`${copy.removed} ${copy.count(next.length)}`)
  }

  const needed = Math.max(MIN_FACES - faces.length, 0)

  return (
    <main className="app">
      <header className="app-header">
        <h1>Stack-a-Face</h1>
        <p className="tagline">{copy.tagline}</p>
      </header>

      <section className="drop-zone" aria-labelledby="add-faces-heading">
        <h2 id="add-faces-heading">{copy.addHeading}</h2>
        <p>{copy.addBody}</p>
        <p className="consent">{copy.consent}</p>
        <button type="button" onClick={() => inputRef.current?.click()} disabled={faces.length >= MAX_FACES}>
          {copy.addButton}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(event) => {
            const files = Array.from(event.target.files ?? [])
            event.target.value = ''
            void addFiles(files)
          }}
        />
        <p className="privacy-note">{copy.privacy}</p>
      </section>

      <p className="status" role="status" aria-live="polite">
        {message}
      </p>

      <section aria-labelledby="stack-heading">
        <h2 id="stack-heading">{copy.stackHeading}</h2>
        {faces.length === 0 ? (
          <p className="empty-state">{copy.empty}</p>
        ) : (
          <>
            <div className="stack-preview" aria-hidden="true" style={{ '--count': faces.length } as CSSProperties}>
              {faces.map((face, index) => (
                <img
                  key={face.id}
                  src={face.url}
                  alt=""
                  className="stack-face"
                  style={{ zIndex: index + 1, '--i': index } as CSSProperties}
                />
              ))}
            </div>
            <ol className="face-list">
              {faces.map((face, index) => (
                <li key={face.id}>
                  <span>
                    {index + 1}. {face.name}
                  </span>
                  <button type="button" onClick={() => removeFace(face.id)} aria-label={copy.benchLabel(face.name)}>
                    {copy.bench}
                  </button>
                </li>
              ))}
            </ol>
            {needed > 0 && <p className="hint">{copy.needMore(needed)}</p>}
          </>
        )}
      </section>

      <footer className="teaser">{copy.teaser}</footer>
    </main>
  )
}

export default App
