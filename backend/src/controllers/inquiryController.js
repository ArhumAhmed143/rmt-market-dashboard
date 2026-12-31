import { dataService } from '../services/dataService.js';
import emailService from '../services/emailService.js';

export const createInquiry = async (req, res, next) => {
  try {
    const { name, email, company, country, interest, requirement } = req.body;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Full name is required.',
      });
    }

    if (!email || typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'A valid business email address is required.',
      });
    }

    if (!company || typeof company !== 'string' || company.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Company or organization name is required.',
      });
    }

    if (!requirement || typeof requirement !== 'string' || requirement.trim().length < 5) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least 5 characters detailing your requirement.',
      });
    }

    const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '';

    const saved = await dataService.createInquiry({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      country: country ? country.trim() : '',
      interest: interest || 'general',
      requirement: requirement.trim(),
      ipAddress: Array.isArray(clientIp) ? clientIp[0] : clientIp.toString(),
    });

    // Send email notifications via Brevo API (secondary, non-blocking)
    let emailSent = false;
    try {
      const emailResult = await emailService.sendInquiryNotifications(saved);
      emailSent = Boolean(emailResult?.success);
    } catch (emailErr) {
      console.error('[inquiryController] Unexpected email notification error:', emailErr.message);
    }

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully. An RMT regulatory advisory specialist will contact you shortly.',
      emailSent,
      inquiryId: saved._id || saved.id,
      data: saved,
    });
  } catch (error) {
    next(error);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    const expectedPasscode = process.env.ADMIN_PASSCODE || 'rmtadmin2026';
    const providedPasscode = req.headers['x-admin-passcode'] || req.query.passcode;

    if (!providedPasscode || providedPasscode !== expectedPasscode) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Invalid or missing admin passcode.',
      });
    }

    const inquiries = await dataService.getAllInquiries();
    res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    next(error);
  }
};
