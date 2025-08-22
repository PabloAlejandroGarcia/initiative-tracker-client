import './style.css'
import { createParticipant } from './participant.ts'

const participant = createParticipant()

window.addEventListener('beforeunload', () => {
  participant.close()
})

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="flex w-full items-center justify-center">
    <button id="start" type="button" class="rounded-full bg-sky-500 px-5 py-2 text-sm leading-5 font-semibold text-white hover:bg-sky-700">
      Start Combat
    </button>
    <button id="add" type="button" class="rounded-full bg-sky-500 px-5 py-2 text-sm leading-5 font-semibold text-white hover:bg-sky-700">
      Add NPC
    </button>
    <button id="end" type="button" class="rounded-full bg-sky-500 px-5 py-2 text-sm leading-5 font-semibold text-white hover:bg-sky-700">
      End Combat
    </button>
  </div>
`
document.querySelector<HTMLButtonElement>('#start')!.addEventListener('click', () => {
  const event = JSON.stringify({ type: 'start_combat' })
  participant.sendMessage(event)
})

document.querySelector<HTMLButtonElement>('#add')!.addEventListener('click', () => {
  const event = JSON.stringify({
    type: 'add_character',
    name: 'Thief',
    character_type: 'NPC',
    initiative: 15,
  })
  participant.sendMessage(event)
})

document.querySelector<HTMLButtonElement>('#end')!.addEventListener('click', () => {
  const event = JSON.stringify({ type: 'end_combat' })
  participant.sendMessage(event)
})
