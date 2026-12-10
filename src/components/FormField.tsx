import type {ComponentProps} from 'react'
import {FormField as StudioFormField} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

type StudioFormFieldProps = ComponentProps<typeof StudioFormField>

// Studio's FormField types `path` as required, but renders a field without one as not bound to a
// form node (no divergence gutter or anchor), which is what these plugin-owned fields are.
export function FormField(props: Omit<StudioFormFieldProps, 'path'>) {
  return <StudioFormField {...(props as StudioFormFieldProps)} />
}
