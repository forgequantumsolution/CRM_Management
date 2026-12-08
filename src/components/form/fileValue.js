// Turn an uploaded File into a storable value. Images are downscaled and kept as data URLs (demo);
// with a backend, upload the file and store the returned URL instead.
const readImage = (file, maxSize = 640) => new Promise((resolve) => {
  const img = new Image()
  img.onload = () => {
    const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
    const c = Object.assign(document.createElement('canvas'), { width: img.width * scale, height: img.height * scale })
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
    resolve(c.toDataURL('image/jpeg', 0.75))
    URL.revokeObjectURL(img.src)
  }
  img.src = URL.createObjectURL(file)
})

export async function fileToValue(file) {
  const base = { name: file.name, size: file.size, type: file.type }
  return file.type?.startsWith('image/') ? { ...base, url: await readImage(file) } : base
}
