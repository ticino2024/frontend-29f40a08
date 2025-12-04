const fallback = (value: string | undefined, defaultValue: string) =>
  value && value.length > 0 ? value : defaultValue

export const env = {
  apiUrl: fallback(import.meta.env.VITE_API_URL, 'http://localhost:8000/api'),
  websocketUrl: fallback(import.meta.env.VITE_WS_URL, 'ws://localhost:8000/ws/notifications'),
  environment: fallback(import.meta.env.MODE, 'development'),
}

export const isProduction = env.environment === 'production'
export const isTest = env.environment === 'test'
