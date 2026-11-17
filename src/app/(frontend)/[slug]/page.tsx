import { notFound } from 'next/navigation'
import { getPage } from '@/lib/content'
import { PageView } from '@/components/PageView'

type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  const page = await getPage((await params).slug)
  return { title: page?.seo?.title || page?.title, description: page?.seo?.description || undefined }
}
export default async function Page({ params }: Props) {
  const { slug } = await params
  if (slug === 'accueil') notFound()
  const page = await getPage(slug)
  if (!page) notFound()
  return <PageView page={page} />
}
