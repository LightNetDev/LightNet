import {
  buildAstroFixtures,
  resolveFixturePath,
} from "@internal/e2e-test-utils"

export default async function globalSetup() {
  await buildAstroFixtures(resolveFixturePath(import.meta.url, "./fixtures/"))
}
