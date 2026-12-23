import type { Track } from './types';
import { foundations } from './tracks-foundations';
import { stack } from './tracks-stack';
import { pro } from './tracks-pro';

export type { Track, Source, Step, TrackCode } from './types';

/** All tracks in learning order. Track 01 (HTML) is served at the site root. */
export const tracks: Track[] = [...foundations, ...stack, ...pro];

export const trackGroups = [
	{ label: 'Foundations', slugs: foundations.map((track) => track.slug) },
	{ label: 'Stack & data', slugs: stack.map((track) => track.slug) },
	{ label: 'Career & craft', slugs: pro.map((track) => track.slug) },
];

export function trackBySlug(slug: string): Track {
	const track = tracks.find((item) => item.slug === slug);
	if (!track) throw new Error(`Unknown track: ${slug}`);
	return track;
}

export function trackIndex(slug: string): number {
	return tracks.findIndex((item) => item.slug === slug);
}

/** The neighbouring tracks, wrapping around the loop. */
export function neighbours(slug: string): { prev: Track; next: Track } {
	const i = trackIndex(slug);
	const total = tracks.length;
	return {
		prev: tracks[(i - 1 + total) % total],
		next: tracks[(i + 1) % total],
	};
}
