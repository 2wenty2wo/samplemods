// data/readme/<id>.md holds either the repo's root README or, for an entry with `readme_path`,
// that file with a first-line marker naming the path. The marker is what lets a failed fetch keep
// the last good copy of the same file and never fall back to the root README by mistake.

/** Repo-relative Markdown path: no URL, no leading slash, no backslash, no `.` or `..` segment. */
export const README_PATH_RE = /^(?!.*(?:^|\/)\.{1,2}(?:\/|$))(?!.*\/\/)[A-Za-z0-9._-][A-Za-z0-9._ \/-]*\.(?:md|MD|markdown)$/;

// \r? because a Windows checkout of data/readme turns the marker's line ending into CRLF.
const MARKER_RE = /^<!-- samplemods:readme_path=(.+?) -->\r?\n/;

/** @param {string} readmePath @param {string} text */
export function markReadme(readmePath, text) {
	return `<!-- samplemods:readme_path=${readmePath} -->\n${text}`;
}

/** The path a cached file was fetched from, or null for a root README. @param {string} cached */
export function cachedReadmePath(cached) {
	return MARKER_RE.exec(cached)?.[1] ?? null;
}

/**
 * The cached README text for an entry, or '' when the copy is not the file the entry asks for.
 * @param {string | null} cached file contents, or null when there is no file
 * @param {string | null | undefined} readmePath the entry's `readme_path`
 */
export function readmeForEntry(cached, readmePath) {
	if (cached == null) return '';
	if ((cachedReadmePath(cached) ?? null) !== (readmePath || null)) return '';
	return cached.replace(MARKER_RE, '');
}
