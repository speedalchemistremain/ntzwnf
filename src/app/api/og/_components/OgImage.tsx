// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ComponentPropsWithoutRef } from 'react'

import { createElement } from 'react'

export default function OgImage(props: ComponentPropsWithoutRef<'img'>) {
  return createElement('img', props)
}
