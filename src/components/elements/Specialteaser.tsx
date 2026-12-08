import { ISbStoryData } from '@storyblok/react'
import { storyblokEditable } from '@storyblok/react/rsc'
import Image from 'next/image'
import Link from 'next/link'
import ElementWrapper from '@/components/layout/ElementWrapper.tsx'
import { formatDate } from '@/lib/formatDate.ts'
import { storyblokImageForCard } from '@/lib/storyblokImageUrl.ts'
import { SpecialStoryblok, SpecialteaserStoryblok } from '@/types/component-types-sb'

const isStoryData = (item: unknown): item is ISbStoryData<SpecialStoryblok> =>
	typeof item === 'object' && item !== null && 'content' in item

/** The overview of a special is the start page of its folder, so its full_slug ends in a slash. */
function specialHref(fullSlug: string): string {
	return `/${fullSlug.replace(/\/+$/, '')}`
}

function SpecialCard({ special }: { special: ISbStoryData<SpecialStoryblok> }) {
	const content = special.content
	const href = specialHref(special.full_slug)
	const title = content.teasertitle?.trim() || content.pagetitle?.trim() || special.name
	const text = content.abstract?.trim() || content.pageintro?.trim()
	const image = storyblokImageForCard(content.teaserimage ?? content.headerpicture, 1200, 675, 90)

	return (
		<article className="group relative grid overflow-hidden rounded-2xl bg-zinc-100 shadow-md lg:grid-cols-5 dark:bg-zinc-800">
			<div className="relative aspect-video w-full overflow-hidden bg-zinc-200 lg:col-span-3 lg:aspect-auto lg:h-full lg:min-h-72 dark:bg-zinc-700">
				{image && (
					<Image
						src={image.src}
						alt=""
						fill
						unoptimized={image.unoptimized}
						quality={90}
						className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
						sizes="(min-width: 1024px) 640px, 100vw"
					/>
				)}
			</div>
			<div className="flex flex-col p-6 sm:p-8 lg:col-span-2">
				<p className="flex items-center gap-3 text-xs font-medium text-subtle-foreground sm:text-sm">
					<span className="font-semibold text-primary">Special</span>
					{content.date && (
						<>
							<span className="h-4 w-0.5 rounded-full bg-border" />
							<time dateTime={content.date}>{formatDate(content.date)}</time>
						</>
					)}
				</p>
				<h2 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
					<Link href={href} className="text-zinc-900 transition hover:text-internal dark:text-zinc-100">
						<span className="absolute inset-0 z-10" />
						{title}
					</Link>
				</h2>
				{text && <p className="mt-4 text-base leading-relaxed text-body">{text}</p>}
				<span className="mt-auto inline-flex items-center pt-6 text-sm font-medium text-internal transition-colors group-hover:text-internal-hover">
					{content.readmoretext?.trim() || 'Zum Special'}
					<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="ml-1 h-4 w-4 stroke-current">
						<path d="M6.75 5.75 9.25 8l-2.5 2.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</span>
			</div>
		</article>
	)
}

export default function Specialteaser({ blok }: { blok: SpecialteaserStoryblok }) {
	const specials = blok.specials?.filter(isStoryData) ?? []
	if (specials.length === 0) return null

	return (
		<div {...storyblokEditable(blok)}>
			<ElementWrapper spacing="large">
				<div className="flex flex-col gap-12">
					{specials.map((special) => (
						<SpecialCard key={special.uuid} special={special} />
					))}
				</div>
			</ElementWrapper>
		</div>
	)
}
