
import rss from '@astrojs/rss';
import { articles } from '../data/articles';
export function GET(context){
 return rss({
  title:'The January Pause',
  description:'No-spend January and no-buy challenge guides.',
  site: context.site,
  items: articles.map(a=>({title:a.title, description:a.description, pubDate:new Date(a.date), link:`/january-pause-astro/blog/${a.slug}/`})),
 });
}
