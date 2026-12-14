import Button from '../components/common/Button'
import PageContainer from '../components/layout/PageContainer'

function NotFoundPage() {
  return (
    <PageContainer>
      <section className="mx-auto max-w-lg rounded-2xl border border-soft-sand bg-warm-offwhite p-10 text-center">
        <span className="inline-block rounded-full bg-saffron-orange px-3 py-1 text-xs font-semibold text-pure-white">
          404
        </span>
        <h1 className="mt-4 text-3xl font-bold text-civic-brown">Page Not Found</h1>
        <p className="mt-2 text-sm text-charcoal-umber">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6">
          <Button to="/" variant="primary">
            Back to Home
          </Button>
        </div>
      </section>
    </PageContainer>
  )
}

export default NotFoundPage
