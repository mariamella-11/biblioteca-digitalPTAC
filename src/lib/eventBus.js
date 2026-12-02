const listeners = {}

export const eventBus = {
  subscribe(event, callback) {
    if (!listeners[event]) {
      listeners[event] = []
    }

    listeners[event].push(callback)

    return () => {
      listeners[event] = listeners[event].filter(
        (listener) => listener !== callback
      )
    }
  },

  emit(event, data) {
    if (!listeners[event]) {
      return
    }

    listeners[event].forEach((callback) => {
      callback(data)
    })
  },
}