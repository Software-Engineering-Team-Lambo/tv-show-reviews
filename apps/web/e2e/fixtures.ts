import { test as base, expect } from '@playwright/test'

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(
      /^https:\/\/(www\.)?(google-analytics\.com|googletagmanager\.com)\//,
      (route) => route.fulfill({ status: 204, body: '' }),
    )
    await use(page)
  },
})

export { expect }
