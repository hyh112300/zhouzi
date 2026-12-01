import { useHead } from '@rspress/core/runtime'
import { Layout as BasicLayout } from '@rspress/core/theme-original'

export function Layout() {
  useHead({
    meta: [
      {
        name: 'viewport',
        content:
          'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover',
      },
    ],
  })

  return <BasicLayout />
}

export * from '@rspress/core/theme-original'
