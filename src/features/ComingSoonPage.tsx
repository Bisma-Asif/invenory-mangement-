import { PageHeader } from '../components/common/PageHeader'
import { Card } from '../components/common/Card'

export function ComingSoonPage({ title }: { title: string }) {
  return (
    <>
      <PageHeader title={title} breadcrumbs={['HisabPro', title]} />
      <Card className="p-gutter-xl text-center">
        <p className="text-headline-sm font-semibold">This module is not built yet.</p>
        <p className="mt-gutter-sm text-body-md text-on-surface-variant">It is planned for a later phase. Dashboard is the only implemented screen so far.</p>
      </Card>
    </>
  )
}
