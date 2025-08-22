class Participant {
  private websocket: WebSocket
  constructor() {
    this.websocket = new WebSocket('ws://localhost:8001')
    this.setupListeners()
  }

  setupListeners() {
    this.websocket.addEventListener('open', () => {
      console.log('WebSocket connection established')
    })

    this.websocket.addEventListener('message', (event) => {
      console.log('Message from server:', event.data)
      const data = JSON.parse(event.data)
      if (data.action === 'combat_update') {
        const table = document.querySelector<HTMLDivElement>('#table')!
        table.innerHTML = `
          <table class="table=fixed bg-emerald-400 w-full shadow-md shadow-emerald-400">
            <thead>
              <tr>
                <th>Initiative</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
            </tbody>
          </table>
        `
        data.payload.characters.forEach((character: { initiative: number; name: string }) => {
          const row = document.createElement('tr')
          row.innerHTML = `
            <td class="border px-4 py-2 text-center">${character.initiative}</td>
            <td class="border px-4 py-2 text-center">${character.name}</td>
          `
          table.querySelector('tbody')!.appendChild(row)
        })
      }
    })

    this.websocket.addEventListener('close', () => {
      console.log('WebSocket connection closed')
    })

    this.websocket.addEventListener('error', (error) => {
      console.error('WebSocket error:', error)
    })
  }

  close() {
    if (this.websocket.readyState === WebSocket.OPEN) {
      this.websocket.close()
      console.log('WebSocket connection closed')
    }
  }

  sendMessage(message: string) {
    if (this.websocket.readyState === WebSocket.OPEN) {
      this.websocket.send(message)
    } else {
      console.error('WebSocket is not open. Ready state:', this.websocket.readyState)
    }
  }
}

export function createParticipant() {
  return new Participant()
}
export function closeParticipant(participant: Participant) {
  participant.close()
}
