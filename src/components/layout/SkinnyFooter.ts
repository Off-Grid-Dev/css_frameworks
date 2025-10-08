import includeTailwindStyles from '../../utilities/includeTailwindCSS.ts';

interface NavLinks {
	textContent: string;
	link: string;
}

interface NavLinksLabels {
	[key: string]: NavLinks;
}

const navLinks: NavLinksLabels = {
	home: {
		textContent: 'Home',
		link: '/',
	},
	feed: {
		textContent: 'Feed',
		link: '/feed/',
	},
	profile: {
		textContent: 'Profile',
		link: '/profile/',
	},
};

class SkinnyFooter extends HTMLElement {
	navLinks: NavLinksLabels = {};

	constructor() {
		super();
		this.attachShadow({ mode: 'open' });
		this.navLinks = navLinks;
	}

	connectedCallback() {
		const shadow = this.shadowRoot;
		if (!shadow) return;

		includeTailwindStyles(shadow);

		const footer = document.createElement('footer');
		footer.className =
			'w-full inset-y-0 top-auto bg-powder_blue-200 font-skinny flex flex-col items-center py-chub gap-squish';

		if (shadow !== null) this.addElementToParent(footer, shadow);
		this.addLogoToFooter(footer);
		this.addLinksToFooter(footer);
	}

	addLinksToFooter(parent: HTMLElement) {
		const footerNav = document.createElement('ul');
		for (const key in this.navLinks) {
			const listItem = document.createElement('li');
			const link = document.createElement('a');
			link.href = this.navLinks[key].link;
			link.textContent = this.navLinks[key].textContent;

			listItem.className =
				'pad:text-2xl text-tea_green-800 group-hover:text-tea_green-500 transition-all duration-300 hover:underline underline-offset-8 p-0 list-none';
			link.className = 'py-skinny px-skinny';

			listItem.appendChild(link);
			footerNav.appendChild(listItem);
		}
		parent.appendChild(footerNav);
	}

	addLogoToFooter(parent: HTMLElement) {
		const logo = document.createElement('div');
		logo.className = 'isolate';
		logo.innerHTML = `<a class="group" href="/home/">
                    <h2 class="relative text-4xl text-tea_green-600 after:content-[''] after:absolute after:h-med after:aspect-square after:rounded-full after:bg-none group-hover:after:bg-nyanza-200 after:-left-5 after:-top-0 after:-z-10 after:transition-all after:duration-700">
                        FAKE
                        <span class="relative text-baby_powder-300 group-hover:text-baby_powder-200 transition duration-300">
                            book
                            <span class="absolute top-auto -bottom-1 -right-1 -left-8 h-2 bg-gradient-to-r bg-hover-reveal from-powder_blue-300 from-40% to-slate_gray-100 to-60% rounded-full bg-left group-hover:bg-right transition-all duration-500"></span>
                        </span>
                    </h1>
                </a>`;
		parent.appendChild(logo);
	}

	addElementToParent(element: HTMLElement, parent: HTMLElement | ShadowRoot) {
		if (parent) {
			parent?.appendChild(element);
		} else {
			console.error(
				'NO SHADOW DOM! WHAAAT?! No parent element to place the footer within'
			);
		}
	}
}

customElements.define('skinny-footer', SkinnyFooter);
