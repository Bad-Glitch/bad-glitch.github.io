import type {
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Amr Abdel Hamide",
	subtitle: "Bad Glitch",
	lang: "en",
	themeColor: {
		hue: 345,
		fixed: true,
	},
	banner: {
		enable: true,
		src: "/bad-glitch-banner.svg",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 3,
	},
	favicon: [
		{
			src: "/bad-glitch-mark.svg",
			sizes: "any",
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/Bad-Glitch",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "/bad-glitch-avatar.svg",
	name: "Amr Abdel Hamide",
	bio: "Red Teamer | OSCP, CRTP, eWAPTXv3 | eCPPTv3 | breaking systems, simulating real threats.",
	links: [
		{
			name: "Twitter",
			icon: "fa6-brands:twitter",
			url: "https://x.com/BadGlitch0",
		},
		{
			name: "Linkedin",
			icon: "fa6-brands:linkedin-in",
			url: "https://www.linkedin.com/in/badglitch",
		},
		{
			name: "Youtube",
			icon: "fa6-brands:youtube",
			url: "https://youtube.com/@hackthelogic0",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Bad-Glitch",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: false,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};
