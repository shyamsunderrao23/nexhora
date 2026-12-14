/**
 * Smoothly scrolls to a section on the single-page portfolio by element ID.
 */
export function scrollToSection(sectionId) {
  if (!sectionId || sectionId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const target = document.getElementById(sectionId)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
