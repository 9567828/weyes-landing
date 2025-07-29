import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const { name, emailValue, phone, isRadioValue, message, attachments } = await request.json();

  const transporter = nodemailer.createTransport({
    service: "naver",
    host: "smtp.naver.com", // SMTP 서버명
    port: 465, // SMTP 포트
    auth: {
      user: process.env.NAVER_USER, // 네이버 아이디
      pass: process.env.NAVER_PASS, // 발급하여 저장한 비밀 번호
    },
  });

  const mailOptions = {
    from: process.env.NAVER_USER,
    to: process.env.NAVER_USER, // 자기자신한테 받을 수도 있음
    replyTo: emailValue,
    subject: `[문의] ${name}/${emailValue}`,
    text: `
    선택사항: ${isRadioValue}
    전화번호: ${phone}
    문의내용:
    ${message}`,
    attachments: attachments?.map((file: any) => ({
      filename: file.filename,
      content: Buffer.from(file.content, "base64"),
      contentType: file.mimetype,
    })),
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: true });
  } catch (error) {
    console.error("메일 전송 실패:", error);
    return NextResponse.json({ message: false }, { status: 500 });
  }
}
