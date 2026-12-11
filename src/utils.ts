/** biome-ignore-all lint/suspicious/noExplicitAny: usage of 'any' is required due to dynamic post structure **/
import { getCollection } from "astro:content";

export const getBlogPosts = async () => {
	const posts = (await getCollection("blog"))
		.filter((post: any) => post.data.published || import.meta.env.DEV)
		.sort(
			(a: any, b: any) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
		);

	return posts;
};
