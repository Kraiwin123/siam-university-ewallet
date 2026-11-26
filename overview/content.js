const functionalDesign = 'https://docs.google.com/document/d/1Z-irx8Y9m6eMHk7Guuxth5lG3RAvHHeCA1q_YN9_0aQ/edit?tab='
export const sharedRules = functionalDesign + 't.0'
const erdFolder = './docs/erd/'
const dictionaryFolder = './docs/data-dictionary/'
export const dictionary = dictionaryFolder + 'Siam_EWallet_Data_Dictionary_V2.html'

export const systems = [
  {
    id: 'access', name: 'User & Access Management', short: 'บัญชีและสิทธิ์',
    purpose: 'จัดการบัญชี การยืนยันสมาชิก สิทธิ์รายบทบาท และใบสมัครร้านค้า',
    actors: 'สมาชิก ผู้สมัคร เจ้าของร้าน พนักงาน และผู้ดูแลระบบ',
    design: 'ยืนยันสมาชิกเพื่อเปิดบริการและสร้าง Wallet หนึ่งใบ บัญชี active ที่เข้าเงื่อนไขยื่นสมัครร้านได้ เจ้าของจัดการพนักงานและสิทธิ์เฉพาะร้านของตน',
    demo: 'สลับบัญชีจำลอง เปิดโปรไฟล์ ยื่นใบสมัคร และรับบทบาทเจ้าของร้านหลังผู้ดูแลอนุมัติ',
    connects: ['wallet', 'merchant', 'admin'],
    shot: 'บัญชีผู้สมัครร้านค้าจำลอง ก่อนมีสิทธิ์เจ้าของร้าน',
    tab: 't.dafo39jgfwfe', erd: '01_User_Access_Management.svg',
  },
  {
    id: 'wallet', name: 'E-Wallet & Payment', short: 'กระเป๋าเงินและการชำระ',
    purpose: 'ให้สมาชิกเติมเงิน จ่ายร้านค้า และติดตามสถานะชำระเงินหรือคืนเงิน',
    actors: 'สมาชิก เจ้าของร้าน พนักงานที่ได้รับสิทธิ์ และผู้ดูแลระบบ',
    design: 'จัดการบัตรจำลอง ชำระผ่าน QR บันทึกยอดใน Ledger โอนยอดให้ร้าน และดำเนินการคืนเงินตามผลพิจารณา',
    demo: 'เติมเงินด้วยบัตรเดโม เลือก QR จำลอง ทดสอบผลหักยอดและโอนเงิน ดูประวัติและลองขอคืนเงินแบบระบุยอด',
    connects: ['access', 'groups', 'merchant', 'admin'],
    shot: 'Wallet สมาชิก แสดงยอดคงเหลือและประวัติธุรกรรม',
    tab: 't.62dqt49uh7i8', erd: '02_E_Wallet_Payment.svg',
  },
  {
    id: 'today', name: 'Siam Today', short: 'ข่าว ร้านค้า และโปรโมชัน',
    purpose: 'รวมข่าวมหาวิทยาลัยและข้อมูลร้านค้าให้สมาชิกค้นหาได้ง่าย',
    actors: 'สมาชิก ทีมข่าว เจ้าของร้านหรือพนักงานตามสิทธิ์ และผู้ดูแลระบบ',
    design: 'จัดการข่าวและโปรโมชันตามสถานะเผยแพร่ จัดหมวดร้าน และกำกับเนื้อหา โปรโมชันใช้ประชาสัมพันธ์ เงื่อนไขส่วนลดแสดงเป็นข้อมูลให้สมาชิกอ่าน',
    demo: 'เปิดข่าว ค้นหา Siam Café อ่านรายละเอียดและโปรโมชัน หรือสลับเป็นทีมข่าวเพื่อเขียนและเผยแพร่ข่าว',
    connects: ['access', 'merchant', 'admin'],
    shot: 'หน้าข่าวและค้นหาร้านของสมาชิก',
    tab: 't.c529upc09lvw', erd: '03_Siam_Today.svg',
  },
  {
    id: 'queue', name: 'Queue Management', short: 'การจัดการคิว',
    purpose: 'ให้สมาชิกติดตามคิวของตนและให้ร้านจัดลำดับการให้บริการ',
    actors: 'สมาชิก เจ้าของร้าน พนักงานที่ได้รับสิทธิ์ และผู้ดูแลระบบ',
    design: 'จัดคิวรายวันตามช่องบริการ เรียกคิว เปลี่ยนสถานะ และเก็บประวัติ ผู้ดูแลช่วยจัดการกรณีพิเศษตามสิทธิ์',
    demo: 'รับคิวที่ Siam Café สลับไปร้านเพื่อเรียกคิว เริ่มบริการ และบันทึกว่าสำเร็จ แล้วกลับมาดูประวัติ',
    connects: ['merchant', 'admin'],
    shot: 'หน้าคิวสมาชิกและรายชื่อร้านที่เปิดรับคิว',
    tab: 't.82phirvbnm24', erd: '04_Queue_Management.svg',
  },
  {
    id: 'groups', name: 'Group Expense Management', short: 'ค่าใช้จ่ายกลุ่ม',
    purpose: 'ติดตามว่าใครสำรองจ่าย ใครมีส่วนแบ่ง และรายการไหนชำระแล้ว',
    actors: 'สมาชิกในบทบาทของกลุ่มและผู้ดูแลระบบตามสิทธิ์',
    design: 'จัดการกลุ่มและคำเชิญ แบ่งยอดเท่ากันหรือตามรายการสินค้า ชำระคืนผ่านบัตรจำลอง และจัดการข้อพิพาทหรือ Debt Waiver ตามเงื่อนไข',
    demo: 'สร้างกลุ่ม เชิญสมาชิก ลองหารเท่ากันและชำระคืนเข้ากระเป๋าผู้สำรองจ่าย รวมถึงทดลองโอนเจ้าของกลุ่ม',
    connects: ['access', 'wallet', 'admin'],
    shot: 'หน้ากลุ่มสำหรับดูรายการและสร้างกลุ่มใหม่',
    tab: 't.l4i2nbkpz748', erd: '05_Group_Expense_Management.svg',
  },
  {
    id: 'merchant', name: 'Merchant Dashboard', short: 'เครื่องมือร้านค้า',
    purpose: 'รวบงานขาย การรับชำระ และคิว พร้อมสรุปยอดขายและสถิติคิวของร้าน',
    actors: 'เจ้าของร้าน พนักงานที่ได้รับสิทธิ์ สมาชิกผู้ซื้อ และผู้ดูแลระบบ',
    design: 'จัดการสินค้าและ Mini POS รับชำระผ่าน Dynamic QR หรือ Static QR ตามแบบ เชื่อมรายการขายกับผลชำระและคืนเงิน และสรุปยอดขายกับสถิติคิว',
    demo: 'สร้างรายการขายและ QR จำลอง รับผลชำระ จัดการคิวและคืนเงิน ดูรายงานร้านและเครื่องมือเฉพาะเจ้าของ',
    connects: ['access', 'wallet', 'today', 'queue'],
    shot: 'หน้าจอเครื่องมือร้านในบัญชีเจ้าของ Siam Café',
    tab: 't.qauoowcbzzex', erd: '06_Merchant_Dashboard.svg',
  },
  {
    id: 'admin', name: 'Administration', short: 'ดูแลระบบและรายงานรวม',
    purpose: 'กำกับบัญชี ร้านค้า และธุรกรรม พร้อมรายงานภาพรวมให้ผู้บริหาร',
    actors: 'ผู้ดูแลระบบ ผู้บริหาร บุคลากรที่ได้รับมอบหมาย และคู่กรณีตามกระบวนการ',
    design: 'จัดการบัญชีและสิทธิ์ตามที่ได้รับมอบหมาย กำกับร้านและเนื้อหา ตัดสินข้อพิพาท และตรวจ Audit Log ผู้บริหารอ่านเฉพาะข้อมูลรวมระดับมหาวิทยาลัย',
    demo: 'ตรวจงานค้าง อนุมัติร้าน พิจารณาข้อพิพาทคืนเงิน ดูสถานะและบันทึก หรือสลับเป็นผู้บริหารเพื่อดูรายงานรวม',
    connects: ['access', 'wallet', 'today', 'queue', 'groups', 'merchant'],
    shot: 'Dashboard ของบัญชีผู้ดูแลระบบสยาม',
    tab: 't.1s7051ountbm', erd: '07_Administration.svg',
  },
].map((system, index) => ({
  ...system,
  number: String(index + 1).padStart(2, '0'),
  docsUrl: functionalDesign + system.tab,
  erdUrl: erdFolder + system.erd,
  dictionaryUrl: dictionary + '#s' + (index + 1),
}))

export const roles = [
  ['สมาชิกมหาวิทยาลัย', 'university_member', 'ใช้ Wallet ชำระหรือขอคืนเงิน อ่านข่าว รับคิว และหารค่าใช้จ่ายเมื่อผ่านการยืนยัน', ['access', 'wallet', 'today', 'queue', 'groups']],
  ['เจ้าของร้านค้า', 'merchant_owner', 'จัดการงานขาย คิว โปรโมชันและรายงานของร้าน รวมถึงตั้งค่าคิว บัญชีรับเงิน และสิทธิ์พนักงาน', ['access', 'wallet', 'today', 'queue', 'merchant']],
  ['พนักงานร้านค้า', 'merchant_staff', 'ดำเนินงานขาย รับชำระ จัดการคิว โปรโมชัน คืนเงิน หรือดูรายงานเฉพาะสิทธิ์ที่ได้รับจากร้านนั้น', ['wallet', 'today', 'queue', 'merchant']],
  ['ผู้ดูแลระบบ', 'administrator', 'พิจารณาคำขอร้าน จัดการบัญชีและสิทธิ์ ตรวจธุรกรรมและข้อพิพาทตามสิทธิ์ที่ได้รับ', ['access', 'wallet', 'today', 'queue', 'groups', 'merchant', 'admin']],
  ['ผู้บริหาร', 'executive', 'ดูรายงานรวมระดับมหาวิทยาลัย ตัวชี้วัดที่เกี่ยวกับบุคคลถูกซ่อนเมื่อมีผู้เกี่ยวข้องน้อยกว่า 5 คน', ['admin']],
  ['บุคลากรที่ได้รับมอบหมาย', 'university_staff', 'จัดทำและเผยแพร่ข่าวมหาวิทยาลัยตามสิทธิ์ที่ได้รับ', ['today', 'admin']],
]

export const journeys = [
  {
    title: 'ซื้ออาหารและจ่ายเงิน', systems: ['merchant', 'wallet'],
    steps: [
      ['ร้านค้า', 'สร้างรายการขายและ QR สำหรับออเดอร์'],
      ['สมาชิก', 'เลือก QR จำลองแล้วกดยืนยันจ่ายจาก Wallet'],
      ['Wallet', 'จำลองผลหักยอดสำเร็จ บันทึก Ledger และสร้างรายการรอผลโอน'],
      ['ร้านค้า', 'จำลองผลโอน และตรวจสถานะรายการขาย'],
    ],
  },
  {
    title: 'รับคิวร้านค้า', systems: ['queue', 'merchant'],
    steps: [
      ['ร้านค้า', 'เปิดรับคิวและกำหนดช่องบริการ'],
      ['สมาชิก', 'เลือก Siam Café และรับคิว'],
      ['ร้านค้า', 'เรียกคิว เริ่มบริการ และบันทึกผลสำเร็จ'],
      ['สมาชิก', 'ดูสถานะและประวัติคิวของตน'],
    ],
  },
  {
    title: 'หารค่าใช้จ่ายกลุ่ม', systems: ['groups', 'wallet'],
    steps: [
      ['สมาชิก A', 'สร้างกลุ่มและเชิญสมาชิก B'],
      ['สมาชิก B', 'ตอบรับคำเชิญเข้ากลุ่ม'],
      ['ผู้สำรองจ่าย', 'บันทึกค่าใช้จ่ายและเลือกสมาชิกที่ร่วมแบ่งยอด'],
      ['ผู้มีส่วนแบ่ง', 'ยืนยันชำระด้วยบัตรจำลอง เมื่อสำเร็จ Wallet ผู้สำรองจ่ายได้รับเครดิต'],
    ],
  },
  {
    title: 'สมัครและอนุมัติร้าน', systems: ['access', 'admin', 'merchant', 'today'],
    steps: [
      ['บัญชีผู้สมัคร', 'ยื่นใบสมัครจากหน้าบัญชีของฉัน'],
      ['ผู้ดูแลระบบ', 'ตรวจใบสมัครและอนุมัติตามสิทธิ์'],
      ['เจ้าของร้าน', 'เข้าเครื่องมือร้าน เปิดบัญชีรับเงินจำลอง และตั้งค่าคิว'],
      ['ผู้ดูแลระบบ', 'จัดหมวดร้านเพื่อให้สมาชิกค้นหาได้ใน Siam Today'],
    ],
  },
  {
    title: 'คืนเงินและข้อพิพาท', systems: ['wallet', 'merchant', 'admin'],
    steps: [
      ['สมาชิก', 'เปิดรายการชำระสำเร็จและส่งคำขอคืนเงิน'],
      ['ร้านค้า', 'หากยื่นภายใน 10 นาที ผู้มีสิทธิ์ของร้านพิจารณา'],
      ['ผู้ดูแลระบบ', 'พิจารณาเมื่อยื่นเกินเวลาหรือเมื่อสมาชิกแจ้งข้อพิพาทหลังร้านปฏิเสธ'],
      ['ระบบคืนเงิน', 'หลังอนุมัติจึงจำลองผลคืนเงิน หากล้มเหลว เดโมให้เริ่มรอบใหม่จากคำอนุมัติเดิม'],
    ],
  },
]

export const diagrams = [
  ['Integrated ERD', erdFolder + '00_Integrated.svg'],
  ...systems.map(({ number, name, erdUrl }) => [number + ' ' + name, erdUrl]),
  ['08 Shared Service', erdFolder + '08_Shared_Service.svg'],
]

export const databaseLinks = [
  ['รวมแผนภาพ ERD', erdFolder + 'Siam_EWallet_Logical_ERD_V2.html'],
  ['Data Dictionary', dictionary],
  ['Relationship Register · CSV', dictionaryFolder + 'Relationship_Register_V2.csv'],
]

export const documentGroups = [
  {
    id: 'requirement-documents', title: 'ออกแบบฟังก์ชัน',
    description: 'ข้อกำหนดต้นฉบับ 8 แท็บ เริ่มจากกฎกลาง SR-01–21 และข้อชี้แจง P5-01–05',
    links: [['Overview · Shared Rules', sharedRules], ...systems.map(({ number, name, docsUrl }) => [number + ' ' + name, docsUrl])],
  },
  {
    id: 'report-documents', title: 'ทำรายงานและส่งต่องาน',
    description: 'ทบทวนที่มา แบบที่ส่งให้ทีม UX และขอบเขตที่ตรวจแล้ว',
    links: [
      ['บทที่ 1 · บทนำ', 'https://docs.google.com/document/d/18deIjIurAe30OHlaqz6j88M7vTGR9DSeNx-tLnUcGqY/edit'],
      ['บทที่ 2 · วิเคราะห์ระบบงานปัจจุบัน', 'https://docs.google.com/document/d/1I9wzET3SBDnSQL1J2tQAvrhV34rAMz4ZwyoItfOlk_Q/edit'],
      ['UX Handoff · เริ่มที่นี่', './docs/handoff/00_READ_ME_FIRST.txt'],
      ['Final Verification Report', './docs/verification/Final_UX_Handoff_Readiness_Report.txt'],
    ],
  },
  {
    id: 'resource-documents', title: 'เปิดไฟล์และลองเดโม',
    description: 'เปิดคู่มือและแหล่งไฟล์สำหรับทำงานต่อ',
    links: [
      ['คู่มือทดลอง App Prototype V2', './docs/prototype/README.txt'],
      ['แผนภาพ ERD ทั้ง 9 และไฟล์ข้อมูล', '#database'],
      ['Google Drive Folder รวม', 'https://drive.google.com/drive/folders/163OXy54HtDs5bvyPAYlgBXvZGdGQmqW6'],
      ['GitHub Repository', 'https://github.com/Kraiwin123/siam-university-ewallet'],
      ['Source of Truth · ที่มาและเวอร์ชัน', './docs/SOURCE_OF_TRUTH.txt'],
    ],
    referenceLinks: [
      ['Archive ใน GitHub', 'https://github.com/Kraiwin123/siam-university-ewallet/tree/main/archive'],
      ['หลักฐานตรวจโครงสร้าง Phase 5', './docs/verification/PHASE5_VALIDATION.txt'],
    ],
  },
]
