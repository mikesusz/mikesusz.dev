// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'mike susz';
export const SITE_DESCRIPTION =
	'Information about Mike Susz, Senior Design Engineer/Front-End Developer.';
// rotating subtitles under the site header. higher weight = shows up more often.
export type SubtitleEntry = { text: string; weight: number };
export const SUBTITLES: SubtitleEntry[] = [
	{ text: 'design engineer', weight: 6 },
	{ text: 'UX engineer', weight: 6 },
	{ text: 'AI-assisted developer', weight: 6 },
	{ text: 'front-end developer', weight: 6 },
	{ text: 'cross-functional team leader', weight: 6 },
	{ text: 'morale booster', weight: 3 },
	{ text: 'scrum master', weight: 3 },
	{ text: 'carbon-based life form', weight: 1 }
];
// what's rendered statically (first paint, no-JS, reduced motion). independent of array order.
export const DEFAULT_SUBTITLE = 'design engineer';

export const CONTACT_EMAIL = import.meta.env.CONTACT_EMAIL || '639462@mikesusz.dev';

export const RSS_MAX = 10;

export const ICON_EMAIL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor"><title>email</title><path d="M28 6H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm-2.2 2L16 14.78 6.2 8ZM4 24V8.91l11.43 7.91a1 1 0 0 0 1.14 0L28 8.91V24Z"/><path d="M0 0h32v32H0z" data-name="&lt;Transparent Rectangle&gt;" style="fill:none"/></svg>`;

export const ICON_COOKIE =
	'<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="24" height="24" viewBox="0 0 32 32" style="enable-background:new 0 0 32 32"><title>cookie</title><circle cx="10" cy="21" r="2"/><circle cx="23" cy="20" r="2"/><circle cx="13" cy="10" r="2"/><circle cx="14" cy="15" r="1"/><circle cx="23" cy="5" r="2"/><circle cx="29" cy="3" r="1"/><circle cx="16" cy="23" r="1"/><path d="M16 30C8.3 30 2 23.7 2 16S8.3 2 16 2h.3l1.4.1-.3 1.2c-.1.4-.2.9-.2 1.3 0 2.8 2.2 5 5 5 1 0 2-.3 2.9-.9l1.3 1.5c-.4.4-.6.9-.6 1.4 0 1.3 1.3 2.4 2.7 1.9l1.2-.5.2 1.3c.1.6.1 1.2.1 1.7 0 7.7-6.3 14-14 14zm-.7-26C9 4.4 4 9.6 4 16c0 6.6 5.4 12 12 12s12-5.4 12-12v-.4c-2.3.1-4.2-1.7-4.2-4v-.2c-.5.1-1 .2-1.6.2-3.9 0-7-3.1-7-7 0-.2 0-.4.1-.6z"/><path d="M0 0h32v32H0z" style="fill:none"/></svg>';

export const ICON_HAMBURGER =
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>menu</title><path d="M22 13c0 1.11-.89 2-2 2H4a2 2 0 1 1 0-4h9l2.5 2 2.5-2h2a2 2 0 0 1 2 2M12 3C3 3 3 9 3 9h18s0-6-9-6M3 18c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3v-1H3v1Z"/></svg>';

export const ICON_LAUNCH =
	'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 32 32" fill="currentColor"><path d="M26 28H6a2.003 2.003 0 0 1-2-2V6a2.003 2.003 0 0 1 2-2h10v2H6v20h20V16h2v10a2.003 2.003 0 0 1-2 2Z"></path><path d="M20 2v2h6.586L18 12.586 19.414 14 28 5.414V12h2V2H20z"></path><path d="M0 0h32v32H0z" data-name="<Transparent Rectangle>" style="fill:none"></path></svg>';

export const ICON_CLOSE =
	'<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="24" height="24"  viewBox="0 0 32 32" style="enable-background:new 0 0 32 32"><path d="M16 2C8.2 2 2 8.2 2 16s6.2 14 14 14 14-6.2 14-14S23.8 2 16 2zm5.4 21L16 17.6 10.6 23 9 21.4l5.4-5.4L9 10.6 10.6 9l5.4 5.4L21.4 9l1.6 1.6-5.4 5.4 5.4 5.4-1.6 1.6z"/><path d="M0 0h32v32H0z" style="fill:none"/></svg>';
