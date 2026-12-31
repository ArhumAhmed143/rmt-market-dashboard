import axios from 'axios';

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

/**
 * Escapes unsafe characters for HTML email rendering
 */
const escapeHtml = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

/**
 * Formats interest code to a readable label
 */
const formatInterest = (interest) => {
  const map = {
    regulatory_advisory: 'DRAP Regulatory Advisory & Registration',
    authorized_rep: 'Authorized Representative (Form-6 / Form-7)',
    contract_mfg: 'Contract Manufacturing & Technology Transfer',
    market_entry: 'Market Entry & Commercial Distribution',
    general: 'General Strategic Advisory',
  };
  return map[interest] || interest || 'General Strategic Advisory';
};

/**
 * Generate Admin Notification HTML template
 */
const renderAdminNotificationHtml = (inquiry) => {
  const safeName = escapeHtml(inquiry.name);
  const safeEmail = escapeHtml(inquiry.email);
  const safeCompany = escapeHtml(inquiry.company);
  const safeCountry = escapeHtml(inquiry.country || 'Not specified');
  const safeInterest = escapeHtml(formatInterest(inquiry.interest));
  const safeRequirement = escapeHtml(inquiry.requirement).replace(/\n/g, '<br/>');
  const timestamp = new Date().toUTCString();

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Advisory Inquiry</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f1f5f9; padding: 30px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 620px; background-color: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.04);">
          <!-- Header -->
          <tr>
            <td style="background-color: #0f172a; padding: 24px 30px; border-bottom: 3px solid #0284c7;">
              <table role="presentation" width="100%">
                <tr>
                  <td>
                    <span style="font-size: 20px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">Revive Medical <span style="color: #38bdf8;">Technologies</span></span>
                    <div style="font-size: 11px; color: #94a3b8; margin-top: 4px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Executive Advisory Desk &bull; Lead Alert</div>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: #0369a1; color: #ffffff; font-size: 11px; font-weight: 700; border-radius: 9999px;">NEW INQUIRY</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 28px 30px;">
              <h2 style="margin: 0 0 8px 0; font-size: 18px; color: #0f172a; font-weight: 700;">
                New Business & Regulatory Inquiry
              </h2>
              <p style="margin: 0 0 20px 0; font-size: 13px; color: #64748b; line-height: 1.5;">
                A new inquiry has been submitted through the RMT Market Intelligence Dashboard. Details are provided below:
              </p>

              <!-- Details Table -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; margin-bottom: 24px;">
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 10px 16px; font-size: 12px; font-weight: 700; color: #475569; width: 32%;">Contact Name</td>
                  <td style="padding: 10px 16px; font-size: 13px; font-weight: 600; color: #0f172a;">${safeName}</td>
                </tr>
                <tr style="border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 10px 16px; font-size: 12px; font-weight: 700; color: #475569;">Email Address</td>
                  <td style="padding: 10px 16px; font-size: 13px; font-weight: 600; color: #0284c7;">
                    <a href="mailto:${safeEmail}" style="color: #0284c7; text-decoration: none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 10px 16px; font-size: 12px; font-weight: 700; color: #475569;">Company / Org</td>
                  <td style="padding: 10px 16px; font-size: 13px; font-weight: 600; color: #0f172a;">${safeCompany}</td>
                </tr>
                <tr style="border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 10px 16px; font-size: 12px; font-weight: 700; color: #475569;">Country / Region</td>
                  <td style="padding: 10px 16px; font-size: 13px; color: #1e293b;">${safeCountry}</td>
                </tr>
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 10px 16px; font-size: 12px; font-weight: 700; color: #475569;">Interest Focus</td>
                  <td style="padding: 10px 16px; font-size: 13px; font-weight: 600; color: #0f172a;">${safeInterest}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 16px; font-size: 12px; font-weight: 700; color: #475569;">Submitted At</td>
                  <td style="padding: 10px 16px; font-size: 12px; color: #64748b; font-family: monospace;">${timestamp}</td>
                </tr>
              </table>

              <!-- Requirement Box -->
              <div style="margin-bottom: 24px;">
                <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: #475569; letter-spacing: 0.5px; margin-bottom: 6px;">
                  Requirement Specifications
                </div>
                <div style="background-color: #f8fafc; border-left: 4px solid #0284c7; padding: 14px 16px; font-size: 13px; color: #334155; line-height: 1.6; border-radius: 4px;">
                  ${safeRequirement}
                </div>
              </div>

              <!-- Quick Action -->
              <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top: 10px;">
                <tr>
                  <td style="border-radius: 8px; background-color: #0284c7;">
                    <a href="mailto:${safeEmail}?subject=Re:%20Inquiry%20from%20${encodeURIComponent(inquiry.name)}%20-%20Revive%20Medical%20Technologies" style="display: inline-block; padding: 10px 22px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 8px;">
                      Reply Directly to Client &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 18px 30px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #64748b; text-align: center;">
              Revive Medical Technologies Advisory Notification System &bull; Confidential
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
};

/**
 * Generate Client Auto-Reply HTML template
 */
const renderClientAutoReplyHtml = (inquiry) => {
  const safeName = escapeHtml(inquiry.name);
  const safeCompany = escapeHtml(inquiry.company);
  const safeInterest = escapeHtml(formatInterest(inquiry.interest));
  const safeRequirement = escapeHtml(inquiry.requirement).replace(/\n/g, '<br/>');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Revive Medical Technologies</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 620px; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 16px rgba(0,0,0,0.03);">
          <!-- Top Accent Bar -->
          <tr>
            <td style="height: 5px; background: linear-gradient(90deg, #0284c7 0%, #0ea5e9 50%, #10b981 100%);"></td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="background-color: #0f172a; padding: 28px 32px;">
              <table role="presentation" width="100%">
                <tr>
                  <td>
                    <div style="font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">
                      Revive Medical <span style="color: #38bdf8;">Technologies</span>
                    </div>
                    <div style="font-size: 11px; color: #94a3b8; margin-top: 4px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">
                      Global Medical Technology &bull; DRAP Regulatory Specialists
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Body -->
          <tr>
            <td style="padding: 32px 32px 24px 32px;">
              <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 800; color: #0f172a;">
                Thank you for contacting us, ${safeName}.
              </h2>
              <p style="margin: 0 0 18px 0; font-size: 14px; color: #475569; line-height: 1.6;">
                We have received your advisory and market consultation request on behalf of <strong>${safeCompany}</strong>. Our medical device regulatory specialists and commercial intelligence team have commenced preliminary review.
              </p>

              <!-- SLA Commitment Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <div style="display: flex; align-items: center; margin-bottom: 6px;">
                      <span style="display: inline-block; font-size: 12px; font-weight: 800; color: #166534; text-transform: uppercase; letter-spacing: 0.5px;">
                        &check; Guaranteed Response SLA: Within 24 Business Hours
                      </span>
                    </div>
                    <div style="font-size: 12px; color: #15803d; line-height: 1.5;">
                      A dedicated RMT technical advisory director will provide a comprehensive pre-assessment and schedule a technical consultation regarding your requirements.
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Summary of Submitted Details -->
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 8px;">
                Summary of Your Request
              </div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; margin-bottom: 24px; font-size: 12px;">
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 9px 14px; font-weight: 700; color: #475569; width: 30%;">Focus Area</td>
                  <td style="padding: 9px 14px; color: #0f172a; font-weight: 600;">${safeInterest}</td>
                </tr>
                <tr>
                  <td style="padding: 9px 14px; font-weight: 700; color: #475569; vertical-align: top;">Requirement</td>
                  <td style="padding: 9px 14px; color: #334155; line-height: 1.5;">${safeRequirement}</td>
                </tr>
              </table>

              <!-- Credentials Badges -->
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 18px; margin-bottom: 12px;">
                <table role="presentation" width="100%">
                  <tr>
                    <td style="font-size: 11px; color: #475569; line-height: 1.6;">
                      <strong>Advisory Credentials:</strong> DRAP Form-6 / Form-7 Authorized Representative &bull; ISO 13485:2016 Certified Partner &bull; Medical Devices Rules 2017 Compliance
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- Dual Office Footer -->
          <tr>
            <td style="background-color: #0f172a; padding: 26px 32px; color: #cbd5e1; border-top: 1px solid #1e293b;">
              <table role="presentation" width="100%">
                <tr>
                  <td width="50%" valign="top" style="padding-right: 15px;">
                    <div style="font-size: 12px; font-weight: 700; color: #38bdf8; text-transform: uppercase; margin-bottom: 4px;">
                      USA Headquarters
                    </div>
                    <div style="font-size: 11px; color: #94a3b8; line-height: 1.5;">
                      Revive Medical Technologies Inc.<br/>
                      Houston Medical Center Corridor<br/>
                      Houston, Texas, United States<br/>
                      Tel: +1 (713) 555-0199
                    </div>
                  </td>
                  <td width="50%" valign="top" style="padding-left: 15px;">
                    <div style="font-size: 12px; font-weight: 700; color: #38bdf8; text-transform: uppercase; margin-bottom: 4px;">
                      Pakistan Operations
                    </div>
                    <div style="font-size: 11px; color: #94a3b8; line-height: 1.5;">
                      Revive Medical Technologies (Pvt) Ltd.<br/>
                      Gulberg III Commercial Area<br/>
                      Lahore, Punjab, Pakistan<br/>
                      Tel: +92 (42) 3575-0199
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top: 20px; border-top: 1px solid #1e293b; margin-top: 15px; font-size: 11px; color: #64748b; text-align: center;">
                    Direct Advisory: <a href="mailto:advisory@revivemedtech.com" style="color: #38bdf8; text-decoration: none;">advisory@revivemedtech.com</a> &bull; &copy; ${new Date().getFullYear()} Revive Medical Technologies. All rights reserved.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
};

/**
 * Brevo Email Service
 */
export const emailService = {
  /**
   * Helper to send an email via Brevo transactional SMTP endpoint
   */
  async sendEmail({ to, subject, htmlContent, replyTo }) {
    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.EMAIL_FROM || process.env.ADMIN_NOTIFICATION_EMAIL || 'advisory@revivemedtech.com';
    const senderName = process.env.BREVO_SENDER_NAME || 'Revive Medical Technologies';

    if (!apiKey) {
      console.warn('[emailService] Warning: BREVO_API_KEY is not defined. Email transmission skipped.');
      return { success: false, reason: 'BREVO_API_KEY is not configured' };
    }

    const payload = {
      sender: {
        name: senderName,
        email: senderEmail,
      },
      to: Array.isArray(to) ? to : [to],
      subject,
      htmlContent,
    };

    if (replyTo) {
      payload.replyTo = replyTo;
    }

    try {
      const response = await axios.post(BREVO_API_URL, payload, {
        headers: {
          'accept': 'application/json',
          'api-key': apiKey,
          'content-type': 'application/json',
        },
        timeout: 15000,
      });

      return {
        success: true,
        messageId: response.data?.messageId,
      };
    } catch (err) {
      const errorDetail = err.response?.data?.message || err.response?.data || err.message;
      console.error('[emailService] Brevo API Error sending email:', errorDetail);
      return {
        success: false,
        error: errorDetail,
      };
    }
  },

  /**
   * Sends both Admin Notification and Client Auto-Reply emails upon inquiry submission
   * Guaranteed not to throw: failures are logged and returned cleanly.
   */
  async sendInquiryNotifications(inquiry) {
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;

    const tasks = [];

    // 1. Admin Notification Email
    if (adminEmail) {
      tasks.push(
        this.sendEmail({
          to: {
            email: adminEmail,
            name: 'RMT Lead Desk',
          },
          subject: `New Inquiry from ${inquiry.name} - ${inquiry.company}`,
          htmlContent: renderAdminNotificationHtml(inquiry),
          replyTo: {
            email: inquiry.email,
            name: inquiry.name,
          },
        }).then((res) => ({ type: 'admin', ...res }))
      );
    } else {
      console.warn('[emailService] ADMIN_NOTIFICATION_EMAIL not set, skipping admin notification.');
    }

    // 2. Client Auto-Reply Email
    if (inquiry.email) {
      tasks.push(
        this.sendEmail({
          to: {
            email: inquiry.email,
            name: inquiry.name,
          },
          subject: 'Thank you for contacting Revive Medical Technologies',
          htmlContent: renderClientAutoReplyHtml(inquiry),
          replyTo: {
            email: process.env.EMAIL_FROM || adminEmail || 'advisory@revivemedtech.com',
            name: process.env.BREVO_SENDER_NAME || 'Revive Medical Technologies Advisory',
          },
        }).then((res) => ({ type: 'client', ...res }))
      );
    }

    try {
      const results = await Promise.allSettled(tasks);
      let adminSuccess = false;
      let clientSuccess = false;

      results.forEach((item) => {
        if (item.status === 'fulfilled') {
          if (item.value.type === 'admin' && item.value.success) adminSuccess = true;
          if (item.value.type === 'client' && item.value.success) clientSuccess = true;
        }
      });

      const overallSuccess = adminSuccess || clientSuccess;

      console.log(`[emailService] Inquiry notifications processed. Admin sent: ${adminSuccess}, Client sent: ${clientSuccess}`);

      return {
        success: overallSuccess,
        adminSent: adminSuccess,
        clientSent: clientSuccess,
      };
    } catch (err) {
      console.error('[emailService] Unexpected error sending notifications:', err.message);
      return {
        success: false,
        adminSent: false,
        clientSent: false,
        error: err.message,
      };
    }
  },
};

export default emailService;
