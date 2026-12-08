import { storyblokEditable } from '@storyblok/react/rsc'
import NewsFeedList from '@/components/elements/NewsFeedList.tsx'
import { deriveSourceIconUrl, type RssFeedSource } from '@/lib/rss'
import type { Rssfeed } from '@/types/component-types-sb'
import type { SbBlokKeyDataTypes } from '@storyblok/js'
import { Rss } from 'lucide-react'

interface NewsfeedlistBlok {
  feeds?: Rssfeed[]
  limit?: string
  pagesize?: string
  variant?: 'compact' | 'full'
  component: 'newsfeedlist'
  _uid: string
  [k: string]: SbBlokKeyDataTypes
}

function mapFeeds(feeds: Rssfeed[] | undefined): RssFeedSource[] {
  return (feeds ?? []).map((feed) => ({
    name: feed.name,
    url: feed.url,
    iconUrl: feed.icon?.filename || deriveSourceIconUrl(feed.url)
  }))
}

/**
 * NewsFeedList is an async server component that fetches the feeds itself. In the Visual Editor the
 * page renders in the browser (StoryClient), where it cannot run: the feeds block CORS and the whole
 * page crashes. There the block shows a placeholder instead.
 */
function EditorPlaceholder() {
  return (
    <p className="text-sm text-muted-foreground">
      Die Beiträge aus den Feeds erscheinen nur auf der Website, nicht im Visual Editor.
    </p>
  )
}

export default function Newsfeedlist({ blok }: Readonly<{ blok: NewsfeedlistBlok }>) {
  const isBrowser = typeof window !== 'undefined'
  const sources = mapFeeds(blok.feeds)
  const limit = blok.limit ? parseInt(blok.limit, 10) : undefined
  const pageSize = blok.pagesize ? parseInt(blok.pagesize, 10) : undefined
  const isCompact = blok.variant === 'compact'

  if (isCompact) {
    return (
      <div {...storyblokEditable(blok)}>
        <div className="rounded-2xl bg-panel p-6">
          <h2 className="flex text-sm font-semibold text-primary">
            <Rss className="h-6 w-6 flex-none text-primary" />
            <span className="ml-3">Neueste Beiträge</span>
          </h2>
          <hr className="mt-4 border-t border-foreground/10" />
          <div className="mt-6">
            {isBrowser ? <EditorPlaceholder /> : <NewsFeedList sources={sources} limit={limit ?? 8} bare />}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div {...storyblokEditable(blok)}>
      {isBrowser ? <EditorPlaceholder /> : <NewsFeedList sources={sources} limit={limit} pageSize={pageSize} bare />}
    </div>
  )
}
