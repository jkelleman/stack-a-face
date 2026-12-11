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
  hatTrick: 'Hat trick! Three faces in the stack. 🏒',
  fullSquad: `Full squad! That’s the max of ${MAX_FACES}.`,
  tooMany: (count: number) => `Whoa, the bench only fits ${MAX_FACES}. Added the first ${count}.`,
  notImages: 'Some of those weren’t pics, so they went to the penalty box.',
  removed: 'Face benched.',
  needMore: (count: number) => `Add ${count} more ${count === 1 ? 'face' : 'faces'} to make it a stack.`,
  bench: 'Bench',
  benchLabel: (name: string) => `Remove ${name} from the stack`,
  teaser: 'Coming soon: Whoopee Mode. Yes, the sound effects are exactly what you think.',
}

function statusFor(before: number, after: number, offered: number, images: number, accepted: number) {
  if (images < offered) return copy.notImages
  if (images > accepted) return copy.tooMany(accepted)
  if (after === MAX_FACES) return copy.fullSquad
  if (before < 3 && after >= 3) return copy.hatTrick
  return copy.added(accepted)
}

function App() {
  const [faces, setFaces] = useState<Face[]>([])
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const facesRef = useRef<Face[]>([])

  // Images stay on this device: each file becomes a local object URL.
  // Release them all when the app closes.
  useEffect(() => {
    facesRef.current = faces
  }, [faces])

  useEffect(() => {
    return () => facesRef.current.forEach((face) => URL.revokeObjectURL(face.url))
  }, [])

  function addFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return
    const images = Array.from(fileList).filter((file) => file.type.startsWith('image/'))
    const room = MAX_FACES - faces.length
    const accepted = images.slice(0, room)

    const added = accepted.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      url: URL.createObjectURL(file),
    }))
    setFaces((current) => [...current, ...added])
    setMessage(statusFor(faces.length, faces.length + added.length, fileList.length, images.length, accepted.length))
  }

  function removeFace(id: string) {
    setFaces((current) => {
      const face = current.find((item) => item.id === id)
      if (face) URL.revokeObjectURL(face.url)
      return current.filter((item) => item.id !== id)
    })
    setMessage(copy.removed)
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
            addFiles(event.target.files)
            event.target.value = ''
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
            <div className="stack-preview" aria-hidden="true">
              {faces.map((face, index) => (
                <img
                  key={face.id}
                  src={face.url}
                  alt=""
                  className="stack-face"
                  style={{ zIndex: faces.length - index, '--i': index } as CSSProperties}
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
