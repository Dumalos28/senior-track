export interface Source {
	label: string;
	href: string;
	note: string;
	tag?: string;
}

export interface Step {
	title: string;
	body: string;
}

export interface TrackCode {
	label: string;
	lines: string[];
}

export interface Track {
	slug: string;
	num: string;
	name: string;
	kicker: string;
	subtitle: string;
	lede: string;
	job: string;
	code: TrackCode;
	steps: Step[];
	tips: string[];
	traps: string[];
	build: string;
	proof: string;
	sources: Source[];
}
