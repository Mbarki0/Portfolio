import { copyFile, readdir } from 'node:fs/promises'

const sourceAssets = new URL('./dist/assets/', import.meta.url)
const publishedAssets = new URL('../assets/', import.meta.url)

for (const filename of await readdir(sourceAssets)) {
  await copyFile(new URL(filename, sourceAssets), new URL(filename, publishedAssets))
}

await copyFile(new URL('./dist/index.html', import.meta.url), new URL('../index.html', import.meta.url))
