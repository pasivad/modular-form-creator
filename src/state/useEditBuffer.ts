import { useContext } from 'react'
import { EditBufferContext } from './editBufferContext'

export function useEditBuffer() {
  const ctx = useContext(EditBufferContext)
  if (!ctx) throw new Error('Missing EditBufferProvider')
  return ctx
}
