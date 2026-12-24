import { createIcons, Eye, EyeOff, BookOpen, RotateCcw, X, ArrowUpRight } from 'lucide'

const field = document.querySelector('.field')
const toggle = document.querySelector('#toggle')
const caption = document.querySelector('[role="status"]')
const prompt = caption.textContent
const groupDescription = field.getAttribute('aria-label')
const presets = document.querySelectorAll('[data-gap]')
const dialog = document.querySelector('dialog')

createIcons({ icons: { Eye, EyeOff, BookOpen, RotateCcw, X, ArrowUpRight }, attrs: { 'aria-hidden': 'true' } })

function setSpacing(gap) {
  field.dataset.spacing = gap
  for (const preset of presets) {
    preset.setAttribute('aria-pressed', String(preset.dataset.gap === gap))
  }
}

function showGroup(visible) {
  field.classList.toggle('isolated', !visible)
  field.setAttribute('aria-label', visible ? groupDescription : 'A blue plus on the left and R alone on the right')
  toggle.querySelector('span').textContent = visible ? 'Hide neighbors' : 'Show neighbors'
  toggle.querySelector('svg').setAttribute('data-lucide', visible ? 'eye-off' : 'eye')
  createIcons({ icons: { Eye, EyeOff }, root: toggle, attrs: { 'aria-hidden': 'true' } })
  for (const preset of presets) preset.disabled = !visible
  caption.textContent = visible
    ? 'The outside letters are back. Can you still read the middle one?'
    : 'The outside letters disappeared. The R stayed in place.'
}

for (const preset of presets) {
  preset.addEventListener('click', event => {
    setSpacing(preset.dataset.gap)
    caption.textContent = preset.dataset.gap === 'close'
      ? 'The letters are close together. Can you still read the middle one?'
      : 'The middle letter stayed put. Does the gap make a difference?'
    // Keep the shortcut ready after a presenter uses the pointer.
    if (event.detail > 0) toggle.focus({ preventScroll: true })
  })
}

toggle.addEventListener('click', () => showGroup(field.classList.contains('isolated')))
document.querySelector('#reset').addEventListener('click', () => {
  setSpacing('close')
  showGroup(true)
  caption.textContent = prompt
})
document.querySelector('#science').addEventListener('click', () => dialog.showModal())

document.addEventListener('keydown', event => {
  if (event.code !== 'Space' || dialog.open || event.ctrlKey || event.altKey || event.metaKey) return
  if (event.target !== document.body && event.target !== toggle) return
  event.preventDefault()
  if (!event.repeat) toggle.click()
})
