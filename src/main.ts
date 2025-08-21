import './style.css'
import { createParticipant } from './participant.ts'

const participant = createParticipant()

window.addEventListener('beforeunload', () => {
  participant.close()
})

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="flex w-full items-center justify-center">
    <button id="message" type="button" class="rounded-full bg-sky-500 px-5 py-2 text-sm leading-5 font-semibold text-white hover:bg-sky-700">
    Message
  </button>
  </div>
`
document.querySelector<HTMLButtonElement>('#message')!.addEventListener('click', () => {
  participant.sendMessage('Hello from the client!')
})
