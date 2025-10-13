import { transporter } from "@config/EmailConfig";

interface IEmail {
  email: string
  name: string
  token: string
}

export class AuthEmail {

  static recoverPassword = async ({ email, name, token }: IEmail) => {
    await transporter.sendMail({
      from: 'QuickReport <quickreport.company@gmail.com>',
      to: email,
      subject: '🔐 Recover your password',
      text: `Hello ${name}, we received a request to recover your password.
Visit the following link: ${process.env.CLIENT_URL}/new-password?otp=${token}
Your OTP is: ${token} (valid for 10 minutes).`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #f6f9fc; padding: 20px;">
          <table role="presentation" style="max-width: 600px; margin: auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
            <tr>
              <td style="background-color: #2563eb; color: white; padding: 20px; text-align: center; font-size: 20px; font-weight: bold;">
                QuickReport - Recover your password
              </td>
            </tr>
            <tr>
              <td style="padding: 30px; font-size: 16px; color: #333;">
                <p>Hi <strong>${name}</strong>,</p>
                <p>We received a request to recover your password. If this was you, please click the button below to reset it:</p>

                <p style="margin: 20px 0; text-align: center;">
                  <a href="${process.env.CLIENT_URL}/new-password?otp=${token}" style="background-color: #2563eb; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                    Recover Password
                  </a>
                </p>

                <p style="margin-top: 25px;">
                  If the button above doesn't work, you can also 
                  <a href="${process.env.CLIENT_URL}/new-password" style="color: #2563eb; text-decoration: underline; font-weight: 500;">click here</a>
                  to open the password recovery page manually and use this OTP:
                </p>

                <p style="font-size: 22px; font-weight: bold; text-align: center; letter-spacing: 2px; margin: 10px 0; color: #2563eb;">
                  ${token}
                </p>

                <p style="color: #666; font-size: 14px; margin-top: 20px;">
                  ⚠ This OTP will expire in <strong>10 minutes</strong>. If you did not request this action, you can safely ignore this email.
                </p>
              </td>
            </tr>
            <tr>
              <td style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #777;">
                © ${new Date().getFullYear()} QuickReport. All rights reserved.
              </td>
            </tr>
          </table>
        </div>
        `
    })
  }

}
