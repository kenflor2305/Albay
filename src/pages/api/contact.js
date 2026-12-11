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

function escapeHtml(value) {
	const entities = {
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;',
	};

	return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function createInquiryHtml({ name, email, subject, message, submissionDate }) {
	const safeName = escapeHtml(name);
	const safeEmail = escapeHtml(email);
	const safeSubject = escapeHtml(subject);
	const safeMessage = escapeHtml(message);
	const safeDate = escapeHtml(submissionDate);

	return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background-color:#f5f3ee;font-family:Arial,Helvetica,sans-serif;color:#202020;">
	<div style="display:none;max-height:0;overflow:hidden;opacity:0;">New visitor inquiry: ${safeSubject}</div>
	<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5f3ee;">
		<tr>
			<td align="center" style="padding:36px 16px;">
				<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #e6e1d8;">
					<tr>
						<td style="padding:22px 30px;background-color:#202020;border-bottom:4px solid #a83227;">
							<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
								<tr>
									<td style="font-family:Georgia,'Times New Roman',serif;font-size:23px;letter-spacing:2px;color:#f5f3ee;">ALBAY<span style="color:#e69a38;">.</span></td>
									<td align="right" style="font-size:9px;letter-spacing:1px;color:#d9c6a5;">TOURISM GUIDE</td>
								</tr>
							</table>
						</td>
					</tr>
					<tr>
						<td style="padding:34px 30px 12px;">
							<p style="margin:0 0 9px;font-size:10px;font-weight:bold;letter-spacing:1.8px;color:#a83227;">VISITOR INFORMATION</p>
							<h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:normal;line-height:1.25;color:#202020;">New visitor inquiry</h1>
							<p style="margin:10px 0 0;font-size:14px;line-height:1.6;color:#625f59;">A visitor sent a message through the ALBAY tourism guide.</p>
						</td>
					</tr>
					<tr>
						<td style="padding:18px 30px 8px;">
							<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
								<tr>
									<td style="width:120px;padding:12px 0;border-bottom:1px solid #eeeae3;font-size:11px;font-weight:bold;color:#77736d;">FULL NAME</td>
									<td style="padding:12px 0;border-bottom:1px solid #eeeae3;font-size:14px;color:#202020;">${safeName}</td>
								</tr>
								<tr>
									<td style="padding:12px 0;border-bottom:1px solid #eeeae3;font-size:11px;font-weight:bold;color:#77736d;">EMAIL ADDRESS</td>
									<td style="padding:12px 0;border-bottom:1px solid #eeeae3;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#a83227;text-decoration:underline;">${safeEmail}</a></td>
								</tr>
								<tr>
									<td style="padding:12px 0;border-bottom:1px solid #eeeae3;font-size:11px;font-weight:bold;color:#77736d;">SUBJECT</td>
									<td style="padding:12px 0;border-bottom:1px solid #eeeae3;font-size:14px;color:#202020;">${safeSubject}</td>
								</tr>
								<tr>
									<td style="padding:12px 0;font-size:11px;font-weight:bold;color:#77736d;">RECEIVED</td>
									<td style="padding:12px 0;font-size:13px;color:#625f59;">${safeDate}</td>
								</tr>
							</table>
						</td>
					</tr>
					<tr>
						<td style="padding:14px 30px 28px;">
							<p style="margin:0 0 10px;font-size:11px;font-weight:bold;letter-spacing:1px;color:#77736d;">MESSAGE</p>
							<div style="padding:18px;background-color:#f5f3ee;border-left:3px solid #e69a38;font-size:14px;line-height:1.75;color:#292929;white-space:pre-wrap;overflow-wrap:anywhere;">${safeMessage}</div>
							<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
								<tr>
									<td style="background-color:#202020;"><a href="mailto:${safeEmail}" style="display:inline-block;padding:13px 20px;color:#f5f3ee;font-size:12px;font-weight:bold;text-decoration:none;">Reply to ${safeName} &rarr;</a></td>
								</tr>
							</table>
						</td>
					</tr>
					<tr>
						<td style="padding:16px 30px;border-top:1px solid #e6e1d8;font-size:11px;line-height:1.6;color:#77736d;">ALBAY &mdash; Legazpi City &amp; Albay, Bicol, Philippines</td>
					</tr>
				</table>
			</td>
		</tr>
	</table>
</body>
</html>`;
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
			html: createInquiryHtml({ name, email, subject, message, submissionDate }),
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
