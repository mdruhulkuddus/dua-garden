export async function loadLibrary() {
  const response = await fetch(new URL('../data/library.json', import.meta.url));
  if (!response.ok) throw new Error(`Library request failed (${response.status})`);

  const library = await response.json();
  if (!library?.topics?.length || !Array.isArray(library.topics)
    || !Array.isArray(library.sourceTypes) || !Array.isArray(library.duas)) {
    throw new Error('Invalid library data');
  }

  return library;
}
