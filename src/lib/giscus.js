import { SITE_ORIGIN } from './site.js';

/**
 * Giscus configuration. Fill in `repoId` and `categoryId` (and `category` if not "Comments")
 * from https://giscus.app after enabling GitHub Discussions on 2wenty2wo/samplemods and
 * installing the Giscus GitHub App. While either ID is empty, `<Comments />` renders nothing.
 */
export const GISCUS = {
	repo: '2wenty2wo/samplemods',
	repoId: 'R_kgDOVuHMpg',
	category: 'Announcements',
	categoryId: 'DIC_kwDOVuHMps4DM3jP',
	mapping: 'pathname',
	strict: '0',
	reactionsEnabled: '1',
	emitMetadata: '0',
	inputPosition: 'bottom',
	theme: `${SITE_ORIGIN}/giscus-theme.css`,
	lang: 'en',
	loading: 'lazy'
};

export const GISCUS_SCRIPT_SRC = 'https://giscus.app/client.js';

/** @param {typeof GISCUS} [config] */
export function isGiscusConfigured(config = GISCUS) {
	return Boolean(config?.repoId?.trim() && config?.categoryId?.trim());
}

/**
 * Build the `data-*` attributes for `giscus.app/client.js`, or `null` when IDs are not set.
 * @param {typeof GISCUS} [config]
 * @returns {Record<string, string> | null}
 */
export function giscusScriptAttributes(config = GISCUS) {
	if (!isGiscusConfigured(config)) return null;
	return {
		'data-repo': config.repo,
		'data-repo-id': config.repoId.trim(),
		'data-category': config.category,
		'data-category-id': config.categoryId.trim(),
		'data-mapping': config.mapping,
		'data-strict': config.strict,
		'data-reactions-enabled': config.reactionsEnabled,
		'data-emit-metadata': config.emitMetadata,
		'data-input-position': config.inputPosition,
		'data-theme': config.theme,
		'data-lang': config.lang,
		'data-loading': config.loading
	};
}
