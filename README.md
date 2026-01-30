# Emoji Generator 🎨

เว็บแอพพลิเคชันสำหรับเปลี่ยนรูปภาพของคุณให้กลายเป็น **Emoji Mosaic**, **ASCII Art** และ **Pixel Art** สุดเจ๋ง!
โปรเจคนี้ได้รับแรงบันดาลใจจากการทดลองศิลปะอีโมจิของ The New York Times โดยเน้นดีไซน์ที่ทันสมัยและใช้งานง่าย

![Preview](./public/vite.svg) 
*(คุณสามารถเปลี่ยนรูป Preview นี้เป็น Screen shot ของแอพได้ภายหลัง)*

## ✨ ฟีเจอร์หลัก (Features)

*   **3 โหมดการแสดงผล**:
    *   😊 **Emoji Mode**: สร้างภาพด้วยอีโมจิ (สามารถเลือกหมวดหมู่ได้ เช่น ธรรมชาติ, หัวใจ, อาหาร)
    *   🔡 **ASCII Mode**: สร้างภาพด้วยตัวอักษร (เลือกได้ทั้งแบบสีและขาวดำ High Contrast)
    *   🟦 **Pixel Mode**: สร้างภาพพิกเซลอาร์ตแบบ Retro
*   **ปรับแต่งได้ตามใจ**: ปรับความละเอียด (Density) ของภาพได้
*   **ความเป็นส่วนตัว**: ประมวลผลรูปภาพทั้งหมดภายใน Browser ของคุณ (Client-side only) ไม่มีการอัพโหลดรูปขึ้น Server
*   **ดีไซน์สวยงาม**: UI ทันสมัย รองรับ Dark Mode และอนิเมชั่นลื่นไหล

## 🚀 วิธีรันโปรเจค (Getting Started)

สิ่งที่คุณต้องมี: [Node.js](https://nodejs.org/) (แนะนำเวอร์ชั่น 18 หรือใหม่กว่า)

1.  **Clone โปรเจค** (ถ้ายังไม่ได้ทำ):
    ```bash
    git clone https://github.com/bioheart/emoji_generate.git
    cd emoji_generate
    ```

2.  **ติดตั้ง Dependencies**:
    ```bash
    npm install
    ```

3.  **รันเซิฟเวอร์ (Development Server)**:
    ```bash
    npm run dev
    ```
    จากนั้นเปิด Browser ไปที่ลิงก์ที่แสดงใน Terminal (เช่น `http://localhost:5173`)

## 🎮 วิธีเล่น (How to Use)

1.  **อัพโหลดรูปภาพ**: ลากไฟล์รูปภาพมาวาง หรือคลิกที่พื้นที่ Upload ตรงกลาง
2.  **ปรับแต่ง**: ใช้เมนูทางด้านซ้ายเพื่อ:
    *   เลือก **Rendering Mode** (Emoji, ASCII, Pixel)
    *   ปรับ **Density** เพื่อเพิ่ม/ลดความละเอียด
    *   (สำหรับโหมด Emoji) เลือก **Emoji Set** เพื่อเปลี่ยนธีมของอีโมจิ
    *   (สำหรับโหมด ASCII) เลือก **Color** หรือ **Black & White**
3.  **ดาวน์โหลด**: เมื่อพอใจแล้ว กดปุ่ม **Download** เพื่อบันทึกผลงานเป็นไฟล์ PNG

---

พัฒนาด้วย 💖 โดยใช้ React, Vite และ TailwindCSS
