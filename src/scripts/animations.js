import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
	const context = gsap.context(() => {
		const hero = document.querySelector('.home-hero');
		if (hero) {
			gsap.timeline({ defaults: { ease: 'power3.out' } })
				.from('.hero-kicker', { y: 16, opacity: 0, duration: 0.6 })
				.from('.hero-title', { y: 42, opacity: 0, duration: 0.9 }, '-=0.25')
				.from('.hero-copy, .hero-actions', { y: 20, opacity: 0, duration: 0.7, stagger: 0.15 }, '-=0.35');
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

	return () => context.revert();
});
