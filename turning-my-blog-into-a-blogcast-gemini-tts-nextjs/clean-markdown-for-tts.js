/**
 * Sanitized Reference Sample: Pre-TTS Markdown Cleaner & Chapter Packer
 *
 * Strips code blocks, raw URLs, images, Markdown syntax, emojis, and reference
 * sections before sending prose to Gemini 3.8 Flash TTS, then packs sections
 * into <= 5 chunks to stay comfortably inside Free Tier daily request limits
 * while preserving timestamps for timeline chapter markers.
 */

const CODE_FALLBACK =
  'I have included a code example on the page for this section.'

function normalizeForSpeech(text) {
  return String(text || '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\bAGENTS\.md\b/g, 'agents dot M D')
    .replace(/\/llms\.txt\b/g, 'slash L L M S dot text')
    .replace(/\bllms\.txt\b/g, 'L L M S dot text')
    .replace(/\bNext\.js\b/g, 'Next J S')
    .replace(/\bNode\.js\b/g, 'Node J S')
    .replace(/(^|\s)\.NET\b/g, '$1dot net')
    .replace(/\bCI\/CD\b/g, 'C I C D')
    .replace(/#1\b/g, 'number one')
    .replace(/\s&\s/g, ' and ')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]+/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function cleanLine(line) {
  let out = String(line || '').trim()
  if (!out) return ''
  // Skip Markdown images and standalone embed URLs
  if (/^!\[[^\]]*\]\([^)]+\)$/.test(out)) return ''
  if (/^https?:\/\/\S+$/.test(out)) return ''
  // Keep readable link text, drop raw URLs and formatting markers
  out = out
    .replace(/^>\s?/, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\bhttps?:\/\/\S+/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^[-*]\s+/, '')
  return normalizeForSpeech(out)
}

/**
 * Greedily pack sections into <= maxChunks (e.g., 5) up to maxChunkChars so a
 * single post stays well under Free Tier daily request limits while tracking
 * each section's character offset for timeline chapter markers.
 */
function packSections(sections, { maxChunkChars = 4800, maxChunks = 5 } = {}) {
  if (sections.length <= maxChunks) {
    return sections.map((s) => ({
      text: s.text,
      sections: [{ title: s.title, charOffset: 0 }],
    }))
  }

  const packed = []
  let current = null
  for (const sec of sections) {
    const sep = current ? '\n\n' : ''
    if (current && current.text.length + sep.length + sec.text.length <= maxChunkChars) {
      current.sections.push({
        title: sec.title,
        charOffset: current.text.length + sep.length,
      })
      current.text += sep + sec.text
    } else {
      if (current) packed.push(current)
      current = {
        text: sec.text,
        sections: [{ title: sec.title, charOffset: 0 }],
      }
    }
  }
  if (current) packed.push(current)
  return packed
}

/**
 * Derive chapter start timestamps (seconds) from measured WAV chunk durations.
 */
function computeChapters(packedChunks, chunkDurationsSec, pauseSec = 0.45) {
  const chapters = []
  let cursor = 0
  for (let i = 0; i < packedChunks.length; i++) {
    const chunk = packedChunks[i]
    const duration = chunkDurationsSec[i] || 0
    const totalChars = Math.max(1, chunk.text.length)
    for (const sec of chunk.sections) {
      const rel = sec.charOffset === 0 ? 0 : (sec.charOffset / totalChars) * duration
      chapters.push({ title: sec.title, start: Number((cursor + rel).toFixed(1)) })
    }
    cursor += duration + pauseSec
  }
  return chapters
}

module.exports = { CODE_FALLBACK, cleanLine, packSections, computeChapters }
