import { CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';

export const prerender = false;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function redirect(request, path) {
	return new Response(null, {
		status: 303,
		headers: {
			Location: new URL(path, request.url).toString(),
		},
	});
}

function getStringField(formData, name) {
	const value = formData.get(name);
	return typeof value === 'string' ? value : '';
}

export async function POST({ request }) {
	let formData;

	try {
		formData = await request.formData();
	} catch (error) {
		console.error('[contact] Could not parse the submitted form data.', error);
		return redirect(request, '/error');
	}

	const website = formData.get('website');
	if (typeof website === 'string' ? website.trim() : website) {
		return redirect(request, '/thanks');
	}

	const rawName = getStringField(formData, 'name');
	const rawEmail = getStringField(formData, 'email');
	const rawSubject = getStringField(formData, 'subject');
	const rawMessage = getStringField(formData, 'message');

	const name = rawName.trim();
	const email = rawEmail.trim();
	const subject = rawSubject.trim().replace(/[\r\n]+/g, ' ');
	const message = rawMessage.trim();

	if (
		!name ||
		rawName.length > 100 ||
		!email ||
		rawEmail.length > 254 ||
		!emailPattern.test(email) ||
		!subject ||
		rawSubject.length > 150 ||
		!message ||
		rawMessage.length > 2000
	) {
		return redirect(request, '/error');
	}

	const apiKey = RESEND_API_KEY?.trim();
	const recipient = CONTACT_TO_EMAIL?.trim();
	if (!apiKey || !recipient || !emailPattern.test(recipient)) {
		console.error('[contact] Resend configuration is incomplete or invalid. Set RESEND_API_KEY and CONTACT_TO_EMAIL.');
		return redirect(request, '/error');
	}

	const resend = new Resend(apiKey);
	const submissionDate = new Date().toLocaleString('en-PH', {
		dateStyle: 'long',
		timeStyle: 'long',
		timeZone: 'Asia/Manila',
	});

	try {
		const { error } = await resend.emails.send({
			from: 'ALBAY Tourism Guide <onboarding@resend.dev>',
			to: recipient,
			replyTo: email,
			subject: `New ALBAY Tourism Inquiry - ${subject}`,
			text: `New Visitor Inquiry

Full Name: ${name}
Email Address: ${email}
Subject: ${subject}

Message:
${message}

Submission Date: ${submissionDate}`,
		});

		if (error) {
			console.error('[contact] Resend could not deliver the inquiry.', error);
			return redirect(request, '/error');
		}
	} catch (error) {
		console.error('[contact] Resend request failed.', error);
		return redirect(request, '/error');
	}

	return redirect(request, '/thanks');
}
