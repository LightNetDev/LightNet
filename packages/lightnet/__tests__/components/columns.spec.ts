import { expect, test } from "vitest"

import {
  carouselColumns,
  gridColumns,
  imageSizes,
} from "../../src/components/columns"

test.each([
  [
    gridColumns.narrow,
    "(max-width: 640px) calc((100vw - 3rem) / 2), (max-width: 768px) calc((100vw - 4rem) / 3), (max-width: 1024px) calc((100vw - 10rem) / 4), (max-width: 1280px) calc((100vw - 12rem) / 5), 217px",
  ],
  [
    gridColumns.wide,
    "(max-width: 640px) calc((100vw - 2rem) / 1), (max-width: 768px) calc((100vw - 3rem) / 2), (max-width: 1024px) calc((100vw - 8rem) / 3), (max-width: 1280px) calc((100vw - 10rem) / 4), 280px",
  ],
  [
    carouselColumns.narrow,
    "(max-width: 640px) calc((100vw - 3rem) / 2.3), (max-width: 768px) calc((100vw - 4rem) / 3), (max-width: 1024px) calc((100vw - 10rem) / 4), (max-width: 1280px) calc((100vw - 12rem) / 5), 217px",
  ],
])("imageSizes(%o)", (columns, expected) => {
  expect(imageSizes(columns)).toBe(expected)
})
