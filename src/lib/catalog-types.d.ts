interface CatalogItem {
	id: string;
	name: string;
	section: string;
	status?: string | null;
	archived?: boolean | null;
	tags?: string[];
	logo?: string | null;
}

export interface Project extends CatalogItem {
	author: string;
	website?: string;
	repo_unavailable?: boolean;
	downloads?: { url: string }[];
	hosts?: string[];
	thumbs?: string[];
}

type FirmwareById = Record<string, string[] | undefined>;

export interface BootEvidence {
	firmware_lines?: string[];
	compatible?: string[];
	compatible_firmware?: FirmwareById;
	no_boot?: FirmwareById;
}

export interface BootEntry extends CatalogItem, BootEvidence {
	screenshots?: string[];
}

export interface CatalogEntry extends Project, BootEntry {
	description: string;
	status?: string;
	price?: string;
	install?: string;
	repo?: string;
	runs_on?: string[];
	audience?: string[];
	redirect_from?: string[];
	screenshots: string[];
	logo: string | null;
	latest_release: { tag?: string; html_url?: string | null } | null;
	last_commit_at: string | null;
	pushed_at: string | null;
	compatible_fx?: string[];
	fx_panels?: string[];
	requires?: string[];
	required_by: string[];
	based_on?: string[];
	derived?: string[];
	launchers?: string[];
	plugins?: string[];
	firmware_lines: string[];
}

export interface BootVersions {
	versions?: string | null;
	versions_1_4?: string | null;
}

export interface CompatRow extends BootVersions {
	checked_by: string;
	versions: string;
	notes: string;
	status?: string;
	versions_1_4?: string;
}

export type LauncherCompat<Row = CompatRow> = Record<string, { entries?: Record<string, Row>; source?: string }>;
