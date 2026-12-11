import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
	const context = gsap.context(() => {
		const hero = document.querySelector('.home-hero');
		const header = document.querySelector('.site-header');
		if (hero) {
			const heroImage = hero.querySelector('.hero-image');
			const heroContent = hero.querySelector('.hero-content');
			const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

			intro
				.fromTo(heroImage, { scale: 1.045 }, { scale: 1, duration: 1.65, ease: 'power2.out' }, 0)
				.from('.hero-kicker', { y: 16, opacity: 0, duration: 0.6 }, 0.12)
				.from('.hero-title', { y: 34, opacity: 0, clipPath: 'inset(0 0 100% 0)', duration: 0.85 }, 0.3)
				.from('.hero-copy', { y: 18, opacity: 0, duration: 0.65 }, 0.76)
				.from('.hero-actions > *', { y: 14, opacity: 0, duration: 0.55, stagger: 0.12 }, 0.96);

			if (header) {
				intro.from(header, { y: -10, opacity: 0, duration: 0.5, clearProps: 'transform' }, 1.12);
			}

			if (heroImage) {
				gsap.to(heroImage, {
					scale: 1.075,
					yPercent: 4,
					ease: 'none',
					scrollTrigger: {
						trigger: hero,
						start: 'top top',
						end: 'bottom top',
						scrub: 0.6,
					},
				});
			}

			if (heroContent) {
				gsap.to(heroContent, {
					y: -22,
					opacity: 0.68,
					ease: 'none',
					scrollTrigger: {
						trigger: hero,
						start: 'top top',
						end: 'bottom top',
						scrub: 0.6,
					},
				});
			}
		}

		if (header && !hero) {
			gsap.from(header, { y: -10, opacity: 0, duration: 0.5, clearProps: 'transform', ease: 'power2.out' });
		}

		if (header) {
			ScrollTrigger.create({
				start: 24,
				onEnter: () => header.classList.add('is-scrolled'),
				onLeaveBack: () => header.classList.remove('is-scrolled'),
			});
		}

		const pageHero = document.querySelector('.page-hero');
		const pageHeroImage = pageHero?.querySelector('.page-hero-image');
		if (pageHero && pageHeroImage) {
			gsap.fromTo(pageHeroImage, { scale: 1.035 }, { scale: 1, duration: 1.35, ease: 'power2.out' });
			gsap.to(pageHeroImage, {
				yPercent: 4,
				ease: 'none',
				scrollTrigger: { trigger: pageHero, start: 'top top', end: 'bottom top', scrub: 0.6 },
			});
		}

		const pageHeading = document.querySelector('.page-hero-content');
		if (pageHeading) {
			gsap.from(pageHeading.children, {
				y: 24,
				opacity: 0,
				duration: 0.75,
				stagger: 0.12,
				ease: 'power2.out',
			});
		}

		gsap.utils.toArray('[data-reveal]').forEach((element) => {
			gsap.from(element, {
				y: 28,
				opacity: 0,
				duration: 0.75,
				ease: 'power2.out',
				scrollTrigger: { trigger: element, start: 'top 88%', once: true },
			});
		});

		gsap.utils.toArray('[data-card]').forEach((card, index) => {
			gsap.from(card, {
				y: 32,
				opacity: 0,
				duration: 0.7,
				delay: (index % 3) * 0.08,
				ease: 'power2.out',
				scrollTrigger: { trigger: card, start: 'top 90%', once: true },
			});
			const image = card.querySelector('img');
			if (image) {
				gsap.from(image, {
					scale: 1.08,
					duration: 1.1,
					ease: 'power2.out',
					scrollTrigger: { trigger: image, start: 'top 92%', once: true },
				});
			}
		});

		const progress = document.querySelector('.scroll-progress');
		if (progress) {
			gsap.to(progress, {
				scaleX: 1,
				ease: 'none',
				scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.25 },
			});
		}
	});

	return () => {
		context.revert();
		document.querySelector('.site-header')?.classList.remove('is-scrolled');
	};
});
