import { getPage } from '@/lib/content'
import { PageView } from '@/components/PageView'

export async function generateMetadata() {
  const page = await getPage('accueil')
  return { title: page?.seo?.title || page?.title || 'Site voyage Australie', description: page?.seo?.description || undefined }
}
export default async function Home() {
  const page = await getPage('accueil')
  if (!page) return <main id="main" className="empty-state"><p className="eyebrow">Configuration initiale</p><h1>Votre première page commence ici.</h1><p>Créez une page avec l’adresse « accueil » dans Payload, ajoutez vos blocs, puis publiez-la.</p><a className="button" href="/admin">Ouvrir Payload ↗</a></main>
  return <PageView page={page} />
}
