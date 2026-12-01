# Teaching Practice Portfolio Website

เว็บไซต์รายงานผลการฝึกประสบการณ์วิชาชีพครูของ **นายอนุพงศ์ พลายรักษา (อาร์ท)**  
ภาควิชาคอมพิวเตอร์ศึกษา มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (มจพ.)  
สถานที่ปฏิบัติการสอน: **โรงเรียนจิตรลดาวิชาชีพ แผนกเทคโนโลยีสารสนเทศ สถาบันเทคโนโลยีจิตรลดา (CDTI)** ปีการศึกษา 2569

## จุดเด่นของระบบ
- **ดีไซน์ Architectural Tiled Glassmorphism** โทนสีประจำสถาบันเทคโนโลยีจิตรลดา (น้ำเงินเข้ม – ฟ้า – เหลืองทอง) รองรับทั้งมือถือ แท็บเล็ต และคอมพิวเตอร์
- **ครบ 8 หน้าหลัก:** หน้าแรก (`/`), เกี่ยวกับโรงเรียน (`/school`), ตารางสอน (`/schedule`), แผนการสอน (`/lesson-plans`), บันทึกการฝึกสอน (`/teaching-log`), ข้อมูลนักศึกษา (`/profile`), แบบประเมิน (`/evaluation`), และวิจัยในชั้นเรียน (`/research`)
- **เชื่อมต่อข้อมูลสดจาก Google Sheet & Google Drive:** หน้าบันทึกผลการฝึกสอนแสดงปฏิทินสถิติแยกหมวดหมู่อัตโนมัติครบทั้งภาคเรียนที่ 1/2569 และ 2/2569 พร้อมจับคู่ภาพถ่ายประจำวันและคลังภาพ 48 สัปดาห์ (`w1`–`w48`) รองรับไฟล์ `.HEIC` จากมือถือ
- **ตั้งค่าความเป็นส่วนตัว (`noindex, nofollow`):** เปิดเข้าชมได้ทันทีผ่านลิงก์โดยไม่ถูกจัดทำดัชนีบนเครื่องมือค้นหาสาธารณะ

## การรันในเครื่อง (Local Development)

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:3000`

### คำสั่งตรวจสอบคุณภาพ
```bash
npm test          # รัน Unit Tests (Vitest)
npx tsc --noEmit  # ตรวจ TypeScript
npm run build     # สร้าง Production Build
```

## การอัปเดตข้อมูลภาคเรียนที่ 2/2569
- **บันทึกการฝึกสอน & ภาพรายสัปดาห์:** อัปเดตใน Google Sheet และโฟลเดอร์ Google Drive ได้โดยตรง ไม่ต้องแก้โค้ด
- **ตารางสอน / แผนการสอน / แบบประเมิน / รูปคัดสรรหน้าแรก:** เพิ่ม Google Drive File ID ในไฟล์เดียวที่ `src/data/portfolio.ts` แล้ว `git push` ขึ้น GitHub เพื่อให้ Vercel อัปเดตเว็บไซต์อัตโนมัติ

## การขึ้น GitHub และ Deploy บน Vercel

### 1. สร้าง Repository บน GitHub (`iammxlk/TeachingPracticeWebsite`)
1. ไปที่ [https://github.com/new](https://github.com/new) (ล็อกอินด้วยบัญชี `iammxlk`)
2. ตั้งชื่อ Repository: **`TeachingPracticeWebsite`**
3. เลือก **Private** *(แนะนำเพื่อความเป็นส่วนตัว — เชื่อมต่อ Vercel ได้ฟรี)* และไม่ต้องติ๊กสร้าง README/gitignore
4. เชื่อมต่อและส่งโค้ดขึ้น GitHub:

```bash
git remote add origin https://github.com/iammxlk/TeachingPracticeWebsite.git
git push -u origin main
```

### 2. Deploy ขึ้น Vercel
1. เข้า [https://vercel.com/new](https://vercel.com/new) และล็อกอินด้วย GitHub (`iammxlk`)
2. เลือก Import Repository **`TeachingPracticeWebsite`**
3. Framework Preset จะตรวจจับเป็น **Next.js** อัตโนมัติ (ใช้ Node.js 24 LTS)
4. *(ทางเลือก)* หากต้องการใช้ Google Apps Script Web App ให้เพิ่ม Environment Variable `APPS_SCRIPT_URL` (ดูคู่มือใน `docs/google-setup.md`)
5. กด **Deploy** — ทุกครั้งที่ `git push` ไปที่ `main` เว็บไซต์จะอัปเดตอัตโนมัติ
