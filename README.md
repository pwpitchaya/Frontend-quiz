# 🌟 CIS COMMUNITY (Frontend-quiz)

**ผู้พัฒนา:** นางสาวภวพิชญา คำวงษา  
**รหัสนักศึกษา:** 663450042-8  
**อีเมล:** pawapichaya.c@kkumail.com  
**สาขา:** วิทยาการคอมพิวเตอร์และสารสนเทศ (Computer Science and Information Systems)  
**ชั้นปีที่:** 3  
**มหาวิทยาลัยขอนแก่น (Khon Kaen University)**  
**รายวิชา:** IN403101 — Front-end Web Programming  

📦 **GitHub Repository:** [https://github.com/pwpitchaya/Frontend-quiz](https://github.com/pwpitchaya/Frontend-quiz)  
🚀 **Deploy (Vercel):** *[https://frontend-quiz-xi-ten.vercel.app/]*

---

## 🧭 บทนำ (Introduction)

เว็บแอปพลิเคชันนี้เป็นส่วนหนึ่งของการประเมินผลรายวิชา **Front-end Web Programming**  
โดยใช้ **Next.js (TypeScript + App Router)** และเชื่อมต่อกับ API ของสาขา  
[CIS KKU Classroom API](https://cis.kku.ac.th/ss/classroomapi) เพื่อสร้างระบบจำลองชั้นเรียนออนไลน์ขนาดย่อม  
ให้สามารถล็อกอิน ดูรายชื่อสมาชิก โพสต์ แสดงความคิดเห็น และกด Like/Unlike ได้ในระบบเดียว

โทนสีหลักของเว็บไซต์คือ **เหลือง-เทา (Yellow-Gray Theme)** เพื่อให้ดูทันสมัยและเข้ากับสไตล์ CIS KKU

---

## 💡 ฟังก์ชันการทำงานหลัก (Main Features)

| ฟังก์ชัน | รายละเอียด |
|-----------|-------------|
| 🔐 **Login System** | เข้าสู่ระบบด้วยอีเมลและรหัสผ่านผ่าน API ของ CIS |
| 👥 **View Members** | แสดงรายชื่อสมาชิกในชั้นปีตามปีที่เข้าศึกษา |
| 📝 **Post Status** | ผู้ใช้สามารถโพสต์ข้อความหรือสถานะได้ |
| 💬 **Comment System** | แสดงความคิดเห็นใต้โพสต์ |
| ❤️ **Like / Unlike** | กดถูกใจหรือยกเลิกถูกใจสถานะ |
| 📱 **Responsive Design** | รองรับการแสดงผลทั้งคอมพิวเตอร์ แท็บเล็ต และมือถือ |

---

## 🎨 จุดเด่นและสิ่งที่เพิ่มเติม (Enhancements)

- ดีไซน์โทน **เหลือง-เทา (Yellow-Gray)** ให้ความรู้สึกอบอุ่นและเรียบหรู  
- เพิ่ม Navbar แบบ **Sticky** ที่แสดงชื่อผู้ใช้หลังเข้าสู่ระบบ  
- ใช้ระบบ Routing ของ **Next.js App Router** แยกเส้นทางหน้าอย่างเป็นระเบียบ  
  - `/login` — หน้าเข้าสู่ระบบ  
  - `/feed` — หน้าฟีดโพสต์  
  - `/members` — หน้ารายชื่อสมาชิก  
- ปรับแต่ง UI ด้วย **Tailwind CSS** ให้โหลดเร็วและเป็นมิตรกับทุกหน้าจอ  
- ตรวจสอบ token และสิทธิ์ก่อนเข้าหน้า feed/member (middleware)  
- รองรับการเชื่อมต่อ API Key ส่วนบุคคลผ่าน Environment Variables (`NEXT_PUBLIC_API_BASE`, `NEXT_PUBLIC_API_KEY`)

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
