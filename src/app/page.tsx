export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[3rem] border border-gray-800/70 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 px-8 py-16 sm:px-12 lg:px-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-[-12%] top-[-20%] h-72 w-72 rounded-full bg-yellow-400/25 blur-[120px] sm:h-[20rem] sm:w-[20rem]" />
          <div className="absolute right-[-18%] bottom-[-25%] h-[22rem] w-[22rem] rounded-full bg-yellow-500/20 blur-[140px]" />
          <div className="absolute left-1/2 top-[30%] h-48 w-[32rem] -translate-x-1/2 rounded-full bg-gray-800/50 blur-[160px]" />
        </div>
        <div className="relative mx-auto flex max-w-4xl flex-col gap-8 text-gray-100">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-yellow-300/60 bg-yellow-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-yellow-200">
            CIS Community
          </span>
          <h1 className="text-3xl font-semibold leading-snug sm:text-4xl lg:text-5xl">
            ศูนย์กลางของนักศึกษาวิทยาการคอมพิวเตอร์และสารสนเทศ <span className="text-yellow-200">คณะสหวิทยาการ</span>
          </h1>
          <p className="text-base text-gray-400 sm:text-lg">
            สร้างเครือข่ายการเรียนรู้ แลกเปลี่ยนผลงาน และอัปเดตกิจกรรมล่าสุดของมหาวิทยาลัยขอนแก่น ในพื้นที่เดียวที่ออกแบบมาเพื่อคนสายเทคโนโลยีโดยเฉพาะ
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <a
              href="/login"
              className="inline-flex items-center gap-2 rounded-2xl bg-yellow-300 px-6 py-3 text-gray-900 shadow-[0_15px_35px_-20px_rgba(250,204,21,0.7)] transition hover:brightness-105"
            >
              เริ่มต้นใช้งาน
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path
                  fillRule="evenodd"
                  d="M12.293 4.293a1 1 0 011.414 0l4 4a1 1 0 01.21 1.09l-.21.324-4 4a1 1 0 01-1.497-1.32l.083-.094L14.586 11H4a1 1 0 01-.117-1.993L4 9h10.586l-2.293-2.293a1 1 0 01-.083-1.32l.083-.094z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="/feed"
              className="inline-flex items-center gap-2 rounded-2xl border border-gray-700 px-6 py-3 text-gray-200 transition hover:border-yellow-300/50 hover:text-yellow-200"
            >
              ดูฟีดกลาง
            </a>
          </div>
          <div className="grid gap-6 pt-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-800 bg-gray-900/70 p-5">
              <p className="text-3xl font-semibold text-yellow-200">1K+</p>
              <p className="text-sm text-gray-500">การมีส่วนร่วมจากนักศึกษาทุกชั้นปี</p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-gray-900/70 p-5">
              <p className="text-3xl font-semibold text-yellow-200">24/7</p>
              <p className="text-sm text-gray-500">ติดตามข่าวสารและประกาศกิจกรรมได้ตลอดเวลา</p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-gray-900/70 p-5">
              <p className="text-3xl font-semibold text-yellow-200">5</p>
              <p className="text-sm text-gray-500">สาขาความเชี่ยวชาญที่แชร์ความรู้ร่วมกัน</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[2.25rem] border border-gray-800 bg-gray-900/80 p-8">
            <h2 className="text-2xl font-semibold text-gray-100">หัวใจของชุมชนสายเทคโนโลยี</h2>
            <p className="mt-3 text-sm text-gray-400">
              CIS Community คือพื้นที่ที่รวมข้อมูลและเรื่องราวของนักศึกษาสาขาวิทยาการคอมพิวเตอร์และสารสนเทศ ไม่ว่าจะเป็นผลงานโปรเจกต์ ข่าวสารทุนการศึกษา หรือกิจกรรมสร้างประสบการณ์จริงจากคณะสหวิทยาการ
            </p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-yellow-300/20 text-xs font-semibold text-yellow-200">
                  01
                </span>
                <span>สำรวจฟีดกลางเพื่อรับแรงบันดาลใจจากรุ่นพี่และเพื่อนร่วมรุ่น</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-yellow-300/20 text-xs font-semibold text-yellow-200">
                  02
                </span>
                <span>สร้างโพสต์เพื่อแบ่งปันผลงาน รายงานกิจกรรม หรือเล่าประสบการณ์การเรียนรู้</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-yellow-300/20 text-xs font-semibold text-yellow-200">
                  03
                </span>
                <span>ค้นหาเพื่อนร่วมสาขาตามปีการศึกษาเพื่อสร้างเครือข่ายการพัฒนาตนเอง</span>
              </li>
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-gray-800 bg-gray-900/70 p-6">
              <p className="text-sm text-yellow-200">กิจกรรมเด่น</p>
              <h3 className="mt-2 text-lg font-semibold text-gray-100">Tech Meetup & Showcase</h3>
              <p className="mt-2 text-xs text-gray-400">นำเสนอโปรเจกต์เด่นของนักศึกษา พร้อมเวิร์กช็อปจากศิษย์เก่ามืออาชีพ</p>
            </div>
            <div className="rounded-3xl border border-gray-800 bg-gray-900/70 p-6">
              <p className="text-sm text-yellow-200">Career Support</p>
              <h3 className="mt-2 text-lg font-semibold text-gray-100">โอกาสฝึกงานและทุนการศึกษา</h3>
              <p className="mt-2 text-xs text-gray-400">อัปเดตโครงการจากพันธมิตรอุตสาหกรรมและแหล่งทุนภายในคณะ</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-yellow-300/30 bg-yellow-300/10 p-8 text-gray-900">
            <div aria-hidden className="pointer-events-none absolute inset-0 z-[-1]">
              <div className="absolute left-[-15%] top-[-10%] h-40 w-40 rounded-full bg-yellow-200/50 blur-[120px]" />
              <div className="absolute right-[-10%] bottom-[-15%] h-48 w-48 rounded-full bg-white/30 blur-[140px]" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-900/70">Spotlight</p>
            <h3 className="mt-3 text-2xl font-semibold">
              สร้างพอร์ตโฟลิโอและเครือข่ายในสายงานเทคโนโลยีพร้อมกัน
            </h3>
            <p className="mt-4 text-sm text-gray-800">
              เชื่อมต่อกับเพื่อนร่วมทีม โชว์ผลงานที่คุณภูมิใจ และรับคำแนะนำจากรุ่นพี่ที่ประสบความสำเร็จเพื่อเตรียมตัวสู่โลกการทำงานจริง
            </p>
            <a
              href="/compose"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-gray-900/30 bg-gray-900/10 px-5 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-900/20"
            >
              แชร์ผลงานของคุณ
            </a>
          </div>
          <div className="rounded-[2.25rem] border border-gray-800 bg-gray-900/80 p-8 text-sm text-gray-300">
            <h3 className="text-lg font-semibold text-gray-100">แหล่งเรียนรู้จากชุมชน</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-yellow-200" />
                <span>บทความเทคนิคและโน้ตสรุปวิชาในหลักสูตรวิทยาการคอมพิวเตอร์และสารสนเทศ</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-yellow-200" />
                <span>คู่มือเตรียมสอบ โครงงาน และงานวิจัยจากอาจารย์และศิษย์เก่า</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-yellow-200" />
                <span>ปฏิทินกิจกรรมของคณะสหวิทยาการพร้อมระบบแจ้งเตือนล่วงหน้า</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="rounded-[2.5rem] border border-gray-800 bg-gray-900/80 px-10 py-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-100">พร้อมก้าวสู่สังคมการเรียนรู้ดิจิทัล</h2>
        <p className="mx-auto mt-3 max-w-3xl text-sm text-gray-400">
          ไม่ว่าคุณจะกำลังพัฒนาแอปพลิเคชัน สร้างงานวิจัย หรือฝึกทักษะใหม่ ๆ CIS Community คือพื้นที่ที่สนับสนุนทุกความสนใจในสายเทคโนโลยีของคุณ
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold">
          <a
            href="/login"
            className="inline-flex items-center gap-2 rounded-full bg-yellow-300 px-6 py-3 text-gray-900 transition hover:brightness-105"
          >
            เข้าสู่ระบบเพื่อเชื่อมต่อเพื่อนใหม่
          </a>
          <a
            href="/members"
            className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-6 py-3 text-gray-200 transition hover:border-yellow-300/50 hover:text-yellow-200"
          >
            ค้นหารายชื่อเพื่อนร่วมสาขา
          </a>
        </div>
      </section>
    </div>
  );
}
