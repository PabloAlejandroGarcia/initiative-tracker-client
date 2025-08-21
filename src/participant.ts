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
