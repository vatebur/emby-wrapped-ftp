import { writable } from 'svelte/store';

/**
 * Index of the card the story currently on screen is showing. Back to 0 whenever a
 * story mounts or unmounts, so chrome meant only for the opening screen stays put.
 */
export const activeStoryCard = writable(0);
