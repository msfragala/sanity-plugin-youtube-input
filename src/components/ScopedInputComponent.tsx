import {lazy, Suspense} from 'react'
import type {YoutubeInputProps} from './InputComponent'

const YoutubeInputComponent = lazy(() =>
  import('./InputComponent').then((mod) => ({default: mod.YoutubeInputComponent})),
)

export function createScopedInputComponent(apiKey: string) {
  return function ScopedInputComponent(props: YoutubeInputProps) {
    return (
      <Suspense>
        <YoutubeInputComponent {...props} apiKey={apiKey} />
      </Suspense>
    )
  }
}
