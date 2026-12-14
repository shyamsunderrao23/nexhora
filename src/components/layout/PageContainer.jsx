/**
 * Shared centered page container for standard portfolio pages and sections.
 */
function PageContainer({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14 ${className}`}>
      {children}
    </div>
  )
}

export default PageContainer
