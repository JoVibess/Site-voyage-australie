
import { ui, type Locale } from '@/i18n/shared'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { CSSProperties } from 'react'
import type { TeamBlock } from '@/payload-types'
import './team.css'

// Stable, varied angles: no random values during server/client rendering.
const photoAngles = [-2.6, 1.7, -0.9, 3.1, -1.8, 0.6, -3.2, 2.3, -0.4]

export function Team({ block, locale = 'fr' }: { block: TeamBlock; locale?: Locale }) {
  if (!block.members?.length) return null
  const MemberHeading = block.heading ? 'h3' : 'h2'
  return <section className="team-directory" aria-label={block.heading || ui[locale].team}>
    {block.heading && <h2 className="team-directory-heading">{block.heading}</h2>}
    {block.note && <p className="team-directory-note">{block.note}</p>}
    <ol className="team-members">
      {block.members.map((member, index) => {
        const photo = typeof member.photo === 'object' ? member.photo : null
        return <li className="team-member" key={member.id || index}>
          <figure className="team-photo" data-card-index={index} style={{ '--photo-angle': `${photoAngles[index % photoAngles.length]}deg` } as CSSProperties}>
            {photo?.url
              ? <img src={photo.url} alt={photo.alt || `${ui[locale].portrait} ${member.name}`} width={photo.width || undefined} height={photo.height || undefined} loading={index === 0 ? 'eager' : 'lazy'} />
              : <div className="team-photo-placeholder" role="img" aria-label={ui[locale].placeholder} />}
            <figcaption><span>{member.name}</span><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span></figcaption>
          </figure>
          <div className="team-member-copy">
            <p className="team-role">{member.role}</p>
            <MemberHeading>{member.name}</MemberHeading>
            <RichText data={member.description} />
          </div>
        </li>
      })}
    </ol>
  </section>
}
