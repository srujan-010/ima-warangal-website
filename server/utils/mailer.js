const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendEventConfirmationEmail = async (memberEmail, memberName, eventTitle, bookingId) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.warn('Email credentials not configured. Skipping email.');
        return;
    }

    const mailOptions = {
        from: `"IMA Warangal" <${process.env.EMAIL_USER}>`,
        to: memberEmail,
        subject: `Registration Confirmed: ${eventTitle}`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                <div style="background: #0A1F5C; padding: 20px; text-align: center;">
                    <h1 style="color: white; margin: 0;">Registration Confirmed!</h1>
                </div>
                <div style="padding: 30px;">
                    <p>Dear <strong>Dr. ${memberName}</strong>,</p>
                    <p>We are pleased to inform you that your registration for the upcoming event <strong>"${eventTitle}"</strong> has been successfully confirmed by the admin.</p>
                    <p>We have verified your payment proof, and your seat is now secured.</p>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h4 style="margin-top: 0; color: #0A1F5C;">Event Summary:</h4>
                        <ul style="list-style: none; padding: 0;">
                            <li>🎫 <strong>Booking ID:</strong> ${bookingId}</li>
                            <li>📅 <strong>Event:</strong> ${eventTitle}</li>
                            <li>✅ <strong>Status:</strong> Confirmed</li>
                        </ul>
                    </div>
                    <p>We look forward to seeing you at the event. If you have any further questions, please feel free to contact the IMA Warangal branch.</p>
                    <br>
                    <p>Best Regards,</p>
                    <p><strong>Admin Team</strong><br>IMA Warangal Branch</p>
                </div>
                <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 0.8rem; color: #777;">
                    <p>This is an automated message. Please do not reply to this email.</p>
                </div>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Confirmation email sent to ${memberEmail}`);
    } catch (err) {
        console.error('Error sending email:', err);
    }
};

const sendMembershipSubmissionEmail = async (member) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;

    const { email, name, mobile, aadharNo, dob, selectedPlan, amountPaid, utrNumber, proposedBy, proposerMembershipNo, branch } = member;

    const mailOptions = {
        from: `"IMA Warangal" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Membership Application Received - IMA Warangal',
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                <div style="background: #0A1F5C; padding: 20px; text-align: center;">
                    <h1 style="color: white; margin: 0;">Application Received</h1>
                </div>
                <div style="padding: 30px;">
                    <p>Dear <strong>Dr. ${name}</strong>,</p>
                    <p>Thank you for applying for membership with the <strong>Indian Medical Association (IMA), Warangal Branch</strong>.</p>
                    <p>Your application has been successfully received, and our administration team is currently reviewing your details and payment proof.</p>
                    
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e9ecef;">
                        <h3 style="margin-top: 0; color: #0A1F5C; border-bottom: 2px solid #0A1F5C; padding-bottom: 5px;">Membership Summary:</h3>
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
                            <tr><td style="padding: 8px 0; color: #666; width: 40%;"><strong>Selected Plan:</strong></td><td style="padding: 8px 0;"><strong>${selectedPlan || 'N/A'}</strong></td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Amount Paid:</strong></td><td style="padding: 8px 0;">₹${amountPaid || '0'}</td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Transaction/UTR:</strong></td><td style="padding: 8px 0; color: #007bff;">${utrNumber || 'N/A'}</td></tr>
                            <tr><td colspan="2"><hr style="border: 0; border-top: 1px solid #eee; margin: 10px 0;"></td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Mobile No:</strong></td><td style="padding: 8px 0;">${mobile || 'N/A'}</td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Aadhar No:</strong></td><td style="padding: 8px 0;">${aadharNo || 'N/A'}</td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Date of Birth:</strong></td><td style="padding: 8px 0;">${dob ? new Date(dob).toLocaleDateString() : 'N/A'}</td></tr>
                            <tr><td colspan="2"><hr style="border: 0; border-top: 1px solid #eee; margin: 10px 0;"></td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Proposed By:</strong></td><td style="padding: 8px 0;">${proposedBy || 'N/A'}</td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Proposer ID:</strong></td><td style="padding: 8px 0;">${proposerMembershipNo || 'N/A'}</td></tr>
                            <tr><td style="padding: 8px 0; color: #666;"><strong>Branch:</strong></td><td style="padding: 8px 0;">${branch || 'N/A'}</td></tr>
                        </table>
                    </div>

                    <div style="background: #fff9e6; padding: 15px; border-radius: 8px; border-left: 4px solid #f4b400; margin: 20px 0;">
                        <p style="margin: 0; font-size: 0.9rem;"><strong>Next Steps:</strong> Once your payment and documents are verified by the board, you will receive another email confirming your active membership status.</p>
                    </div>
                    
                    <p style="font-size: 0.85rem; color: #777;">If you have any urgent queries, please reply to this email or visit our IMA Warangal office.</p>
                    <br>
                    <p>Best Regards,</p>
                    <p><strong>Admin Team</strong><br>IMA Warangal Branch</p>
                </div>
                <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 0.8rem; color: #777;">
                    <p>This is an automated receipt for your membership application.</p>
                </div>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Detailed submission email sent to ${email}`);
    } catch (err) {
        console.error('Error sending detailed submission email:', err);
    }
};

const sendMembershipApprovalEmail = async (member) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;

    const { email, name, mobile, aadharNo, selectedPlan, amountPaid, membershipId, branch } = member;

    const mailOptions = {
        from: `"IMA Warangal" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Welcome to IMA Warangal - Membership Approved!',
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                <div style="background: #2e7d32; padding: 25px; text-align: center;">
                    <h1 style="color: white; margin: 0;">Membership Approved!</h1>
                </div>
                <div style="padding: 30px;">
                    <p>Dear <strong>Dr. ${name}</strong>,</p>
                    <p>Congratulations! We are delighted to welcome you as a verified member of the <strong>IMA Warangal Branch</strong>.</p>
                    <p>Your payment and application documents have been successfully verified, and your membership status is now **Active**.</p>
                    
                    <div style="background: #f1f8f1; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #c8e6c9;">
                        <h4 style="margin-top: 0; color: #2e7d32; border-bottom: 2px solid #2e7d32; padding-bottom: 5px;">Your Membership Profile:</h4>
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
                            <tr><td style="padding: 10px 0; color: #666; width: 45%;"><strong>Membership ID:</strong></td><td style="padding: 10px 0; color: #1b5e20;"><strong>${membershipId || 'To be assigned'}</strong></td></tr>
                            <tr><td style="padding: 10px 0; color: #666;"><strong>Membership Plan:</strong></td><td style="padding: 10px 0;">${selectedPlan || 'N/A'}</td></tr>
                            <tr><td style="padding: 10px 0; color: #666;"><strong>Aadhar No:</strong></td><td style="padding: 10px 0;">${aadharNo || 'N/A'}</td></tr>
                            <tr><td style="padding: 10px 0; color: #666;"><strong>Mobile:</strong></td><td style="padding: 10px 0;">${mobile || 'N/A'}</td></tr>
                            <tr><td style="padding: 10px 0; color: #666;"><strong>Branch:</strong></td><td style="padding: 10px 0;">${branch || 'N/A'}</td></tr>
                        </table>
                    </div>

                    <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; border-left: 4px solid #2e7d32; margin: 20px 0;">
                        <p style="margin: 0; color: #1b5e20;"><strong>Welcome!</strong> You can now participate in all IMA programs, access exclusive member facilities, and represent the medical community of Warangal.</p>
                    </div>
                    
                    <p>We are honored to have you as part of our medical family.</p>
                    <br>
                    <p>Warmest Regards,</p>
                    <p><strong>Honorary Secretary</strong><br>IMA Warangal Branch</p>
                </div>
                <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 0.8rem; color: #777;">
                    <p>This is an automated welcome email for IMA Warangal members.</p>
                </div>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Detailed approval email sent to ${email}`);
    } catch (err) {
        console.error('Error sending detailed approval email:', err);
    }
};

const sendEventSubmissionEmail = async (memberEmail, memberName, eventTitle) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;

    const mailOptions = {
        from: `"IMA Warangal" <${process.env.EMAIL_USER}>`,
        to: memberEmail,
        subject: `Application Received: ${eventTitle}`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; overflow: hidden;">
                <div style="background: #0A1F5C; padding: 20px; text-align: center;">
                    <h1 style="color: white; margin: 0;">Application Received</h1>
                </div>
                <div style="padding: 30px;">
                    <p>Dear <strong>Dr. ${memberName}</strong>,</p>
                    <p>Thank you for registering for the upcoming event: <strong>"${eventTitle}"</strong>.</p>
                    <p>We have received your application and payment details. Our admin team will verify the information and update your status shortly.</p>
                    <div style="background: #e1f5fe; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 5px solid #03a9f4;">
                        <p style="margin: 0; color: #01579b;"><strong>What's Next?</strong></p>
                        <p style="margin: 10px 0 0 0;">We aim to process and confirm your registration within **2-3 hours**. Once confirmed, you will receive a final confirmation email containing your unique **Booking ID**.</p>
                    </div>
                    <p>We look forward to seeing you at the event.</p>
                    <br>
                    <p>Best Regards,</p>
                    <p><strong>Admin Team</strong><br>IMA Warangal Branch</p>
                </div>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Event submission email sent to ${memberEmail}`);
    } catch (err) {
        console.error('Error sending event submission email:', err);
    }
};

module.exports = { 
    sendEventConfirmationEmail, 
    sendMembershipSubmissionEmail, 
    sendMembershipApprovalEmail,
    sendEventSubmissionEmail
};
