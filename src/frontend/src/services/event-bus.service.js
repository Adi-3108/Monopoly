// Tiny vanilla event bus compatible with Vue 3 apps without external deps
export const SHOW_MSG = 'show-msg'

class EventBus {
  constructor() {
    this.listeners = new Map()
  }
  on(eventName, callback) {
    const set = this.listeners.get(eventName) || new Set()
    set.add(callback)
    this.listeners.set(eventName, set)
  }
  off(eventName, callback) {
    const set = this.listeners.get(eventName)
    if (!set) return
    if (callback) set.delete(callback)
    else this.listeners.delete(eventName)
  }
  emit(eventName, payload) {
    const set = this.listeners.get(eventName)
    if (!set) return
    set.forEach((cb) => cb(payload))
  }
}

export const eventBusService = new EventBus()

// Supported types: success, danger
export function showMsg(txt, type = 'success') {
  eventBusService.emit(SHOW_MSG, { txt, type })
}