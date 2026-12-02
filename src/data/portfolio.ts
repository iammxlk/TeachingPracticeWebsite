export interface NavItem {
  href: string;
  label: string;
  shortLabel: string;
  description: string;
  iconName:
    | 'Home'
    | 'Building2'
    | 'CalendarDays'
    | 'BookOpen'
    | 'CalendarCheck2'
    | 'UserRound'
    | 'ClipboardCheck'
    | 'FlaskConical';
}

export interface GalleryPhoto {
  id: string;
  fileId: string;
  caption: string;
}

export interface LessonPlanUnit {
  id: string;
  title: string;
  subtitle: string;
  fileId: string;
  isProject?: boolean;
}

export interface EvaluationBook {
  id: string;
  bookLabel: string;
  title: string;
  evaluatorRole: string;
  evaluatorName: string;
  fileId: string;
}

export const PORTFOLIO_DATA = {
  siteTitle: 'รายงานผลการฝึกประสบการณ์วิชาชีพครู — อนุพงศ์ พลายรักษา',
  academicYear: '2569',
  navigation: [
    {
      href: '/',
      label: 'หน้าแรก',
      shortLabel: 'หน้าแรก',
      description: 'ภาพรวมพอร์ตโฟลิโอ ครูพี่เลี้ยง และประมวลภาพการฝึกสอน',
      iconName: 'Home',
    },
    {
      href: '/school',
      label: 'เกี่ยวกับโรงเรียน',
      shortLabel: 'โรงเรียน',
      description: 'โรงเรียนจิตรลดาวิชาชีพ สถาบันเทคโนโลยีจิตรลดา (CDTI)',
      iconName: 'Building2',
    },
    {
      href: '/schedule',
      label: 'ตารางสอน',
      shortLabel: 'ตารางสอน',
      description: 'ตารางปฏิบัติการสอนประจำภาคเรียนที่ 1 และ 2/2569',
      iconName: 'CalendarDays',
    },
    {
      href: '/lesson-plans',
      label: 'แผนการสอน',
      shortLabel: 'แผนการสอน',
      description: 'แผนการจัดการเรียนรู้วิชาการสร้างเว็บไซต์ 8 เล่มและฉบับรวมเล่ม',
      iconName: 'BookOpen',
    },
    {
      href: '/teaching-log',
      label: 'บันทึกการฝึกสอน',
      shortLabel: 'บันทึกการสอน',
      description: 'ปฏิทินสถิติการปฏิบัติงานจริงและคลังภาพรายสัปดาห์ 48 สัปดาห์',
      iconName: 'CalendarCheck2',
    },
    {
      href: '/profile',
      label: 'ข้อมูลนักศึกษาฝึกสอน',
      shortLabel: 'ประวัติ',
      description: 'ประวัตินักศึกษา การศึกษา และช่องทางการติดต่อ',
      iconName: 'UserRound',
    },
    {
      href: '/evaluation',
      label: 'แบบประเมินการฝึกสอน',
      shortLabel: 'แบบประเมิน',
      description: 'แบบประเมินสมรรถนะวิชาชีพครูจากครูพี่เลี้ยงและอาจารย์นิเทศก์',
      iconName: 'ClipboardCheck',
    },
    {
      href: '/research',
      label: 'วิจัยในชั้นเรียน',
      shortLabel: 'วิจัย',
      description: 'งานวิจัยเพื่อพัฒนาการเรียนรู้ในชั้นเรียน (กำลังพัฒนาและปรับปรุง)',
      iconName: 'FlaskConical',
    },
  ] satisfies NavItem[],

  student: {
    fullName: 'นายอนุพงศ์ พลายรักษา',
    nickname: 'อาร์ท',
    birthDateIso: '2004-09-12',
    birthDateThai: '12 กันยายน 2547',
    placement: 'โรงเรียนจิตรลดาวิชาชีพ แผนกเทคโนโลยีสารสนเทศ',
    placementShort: 'โรงเรียนจิตรลดาวิชาชีพ',
    academicYearLabel: 'ปีการศึกษา 2569',
    university: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ',
    department: 'ภาควิชาคอมพิวเตอร์ศึกษา (หลักสูตร 4 ปี)',
    yearLevel: 'นักศึกษาชั้นปีที่ 4 ภาควิชาคอมพิวเตอร์ศึกษา',
    phone: '065-920-6718',
    phoneHref: 'tel:0659206718',
    email: 's6602041620149@email.kmutnb.ac.th',
    portraitId: '1hsfGrH5bwU2EK3KwKPWcr6MXV1XyISz2',
    intro:
      'เว็บไซต์นี้จัดทำขึ้นเพื่อรวบรวมข้อมูล หลักฐาน และนำเสนอผลการปฏิบัติการสอนในสถานศึกษา โดยบูรณาการความรู้ทางวิชาการและทักษะวิชาชีพครู ข้อมูลทั้งหมดถูกจัดเรียงอย่างเป็นระบบเพื่อการประเมินและการศึกษา',
  },

  mentor: {
    fullName: 'ครูกิจจารักษ์ หิรัญน้อย',
    nickname: 'ครูบิว',
    role: 'ครูพี่เลี้ยงผู้ดูแลและให้คำปรึกษาตลอดการปฏิบัติการสอน',
    department: 'แผนกเทคโนโลยีสารสนเทศ โรงเรียนจิตรลดาวิชาชีพ',
    portraitId: '1tndWW_7CmYWKj61C9vyTrU99qdRNaL8n',
  },

  school: {
    name: 'โรงเรียนจิตรลดาวิชาชีพ',
    institution: 'สถาบันเทคโนโลยีจิตรลดา (CDTI)',
    summary:
      'สถาบันการศึกษานำร่องการจัดการศึกษาตามแนวพระราชดำริ เน้นเทคโนโลยีและนวัตกรรม เพื่อสร้างคนดี มีฝีมือ มีวินัย และจรรยาบรรณวิชาชีพ',
    visionQuote: 'เรียนคู่งาน งานคู่เรียน',
    visionDescription:
      'จัดการศึกษาในสายวิชาชีพ มุ่งเน้นสร้างสมรรถนะการทำงานจริง (Work-Integrated Learning) ควบคู่ไปกับความรู้ทางวิชาการ',
    logoId: '1qh1a7VN2rJysJQYzxdS5wpEsb-myED46',
    buildingId: '1k310Mcjkop9wLmrCZG0SNBhRHl7glQkk',
    buildingCaption: 'บรรยากาศสถาบันเทคโนโลยีจิตรลดา',
    symbols: [
      {
        title: 'สีประจำสถาบัน',
        description:
          'สีเหลือง (วันจันทร์) และ สีฟ้า (วันศุกร์) หมายถึง สีประจำวันพระราชสมภพของผู้ทรงก่อตั้งโรงเรียน',
      },
      {
        title: 'ต้นไม้ประจำสถาบัน',
        description:
          'ต้นราชพฤกษ์ (ต้นคูน) ดอกสีเหลืองอร่าม สัญลักษณ์แห่งพุทธศาสนาและต้นไม้ของรัชกาลที่ ๙',
      },
      {
        title: 'ตราสัญลักษณ์',
        description:
          'พระมหามงกุฎประจำรัชกาลที่ ๙ เป็นสัญลักษณ์ที่อยู่ติดตัวนักเรียนทุกคน',
      },
    ],
    timeline: [
      {
        year: '2498',
        title: 'กำเนิดโรงเรียนจิตรลดา',
        description:
          'ก่อตั้งขึ้นเมื่อวันที่ 10 มกราคม พ.ศ. 2498 โดยพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร',
      },
      {
        year: '2547',
        title: 'ขยายสู่สายวิชาชีพ',
        description:
          'สมเด็จพระกนิษฐาธิราชเจ้า กรมสมเด็จพระเทพรัตนราชสุดาฯ ทรงโปรดเกล้าฯ ให้ขยายการศึกษา ก่อตั้ง "โรงเรียนจิตรลดา (สายวิชาชีพ)"',
      },
      {
        year: '2561',
        title: 'สถาบันเทคโนโลยีจิตรลดา',
        description:
          'ควบรวมเป็นสถาบันอุดมศึกษาในกำกับของรัฐ และเปลี่ยนชื่อส่วนสายวิชาชีพเป็น "โรงเรียนจิตรลดาวิชาชีพ"',
      },
    ],
    addressLine1: 'สถาบันเทคโนโลยีจิตรลดา อาคาร ๖๐ พรรษา ราชสุดาสมภพ',
    addressLine2:
      'สำนักพระราชวัง สนามเสือป่า ถนนศรีอยุธยา แขวงดุสิต เขตดุสิต กรุงเทพมหานคร 10300',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=%E0%B8%AA%E0%B8%96%E0%B8%B2%E0%B8%9A%E0%B8%B1%E0%B8%99%E0%B9%80%E0%B8%97%E0%B8%84%E0%B9%82%E0%B8%99%E0%B9%82%E0%B8%A5%E0%B8%A2%E0%B8%B5%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B8%A3%E0%B8%A5%E0%B8%94%E0%B8%B2',
  },

  homeGalleries: {
    semester1: {
      label: 'ภาคเรียนที่ 1 / 2569',
      teaching: [
        {
          id: 's1-teach-1',
          fileId: '1dn98s7-f6D9gjCTzcfVcSatgdpLbK-BE',
          caption: 'บรรยากาศการจัดการเรียนการสอน ภาพที่ 1',
        },
        {
          id: 's1-teach-2',
          fileId: '1MSOrW1yXHD1noKp1kNOipEdY77zBhOcy',
          caption: 'บรรยากาศการจัดการเรียนการสอน ภาพที่ 2',
        },
        {
          id: 's1-teach-3',
          fileId: '1pRoSYLjohhuS43MjP42dhKsuS8m8jBuw',
          caption: 'บรรยากาศการจัดการเรียนการสอน ภาพที่ 3',
        },
        {
          id: 's1-teach-4',
          fileId: '1Gb0ow626Y9Yoh8QEFz-fXVQAZFHCCmDg',
          caption: 'บรรยากาศการจัดการเรียนการสอน ภาพที่ 4',
        },
      ] satisfies GalleryPhoto[],
      activities: [
        {
          id: 's1-act-1',
          fileId: '1t3T0wYkSQCtbHt9TSmzlXNKDfgiSRiX_',
          caption: 'กิจกรรมสถานศึกษาและโครงการนักเรียน ภาพที่ 1',
        },
        {
          id: 's1-act-2',
          fileId: '1c_VCHgHHb3cfWz7Z-OkYjqILUbJtNdhM',
          caption: 'กิจกรรมสถานศึกษาและโครงการนักเรียน ภาพที่ 2',
        },
        {
          id: 's1-act-3',
          fileId: '1dpUts8KAJqjJwuMULUPETLE7iHKQ7vDu',
          caption: 'กิจกรรมสถานศึกษาและโครงการนักเรียน ภาพที่ 3',
        },
        {
          id: 's1-act-4',
          fileId: '11KbX_2rvmoypsj_U7iv65hbqNbM_nr9c',
          caption: 'กิจกรรมสถานศึกษาและโครงการนักเรียน ภาพที่ 4',
        },
        {
          id: 's1-act-5',
          fileId: '1LCRRxhx77ibawN1UZ3dqsx2bXLifEYQs',
          caption: 'กิจกรรมสถานศึกษาและโครงการนักเรียน ภาพที่ 5',
        },
        {
          id: 's1-act-6',
          fileId: '1qu8N6OfnVQ_Ijj0hagP7khVszKDNUZJH',
          caption: 'กิจกรรมสถานศึกษาและโครงการนักเรียน ภาพที่ 6',
        },
      ] satisfies GalleryPhoto[],
    },
  },

  schedule: {
    semester1: {
      label: 'ภาคเรียนที่ 1 / 2569',
      imageId: '15qyyuz5kJpOrhHp5bKZS60YIPNyVJI83',
      alt: 'ตารางปฏิบัติการสอน ภาคเรียนที่ 1/2569',
    },
    semester2: {
      label: 'ภาคเรียนที่ 2 / 2569',
      placeholderTitle: 'รอการอัปเดตข้อมูล',
      placeholderDescription:
        'ตารางสอนภาคเรียนที่ 2/2569 จะถูกนำมาแสดงผลที่นี่เมื่อข้อมูลพร้อมใช้งาน',
    },
  },

  lessonPlans: {
    semester1: {
      label: 'ภาคเรียนที่ 1 / 2569',
      courseCode: '21901-2002',
      courseName: 'วิชาการสร้างเว็บไซต์ (Website Creation)',
      fullBundle: {
        title: 'รวมเล่มแผนการจัดการเรียนรู้',
        subtitle: 'ฉบับสมบูรณ์ (รวมแผนการสอนทุกหน่วย และมินิโปรเจกต์)',
        fileId: '1MJr631Di8-AdAXyMQccDSqEXoDfMYSf6',
      },
      units: [
        {
          id: 'plan-1',
          title: 'แผนการสอน เล่มที่ 1',
          subtitle: 'หน่วยที่ 1.1',
          fileId: '1rKprIB4W5eyi_IRIjFW_vOwk9IT1bPBd',
        },
        {
          id: 'plan-2',
          title: 'แผนการสอน เล่มที่ 2',
          subtitle: 'หน่วยที่ 1.2',
          fileId: '1iM1Cy4nPcB6Gk4fkPfRtV4P5aDaMMKnr',
        },
        {
          id: 'plan-3',
          title: 'แผนการสอน เล่มที่ 3',
          subtitle: 'หน่วยที่ 2.1',
          fileId: '1y8Ry-5q7joyXhc_9JFpdAkPXr389jnrW',
        },
        {
          id: 'plan-4',
          title: 'แผนการสอน เล่มที่ 4',
          subtitle: 'หน่วยที่ 2.2',
          fileId: '1kbjDi8SuN5rzREKfB7Jenz-tqIsPYfD7',
        },
        {
          id: 'plan-5',
          title: 'แผนการสอน เล่มที่ 5',
          subtitle: 'หน่วยที่ 2.3',
          fileId: '1dezyOUFygxnuMAHrTtADFnQYJ79nV5fi',
        },
        {
          id: 'plan-6',
          title: 'แผนการสอน เล่มที่ 6',
          subtitle: 'หน่วยที่ 3.1',
          fileId: '1LivteY3GG5Q5rS0ot3EUn0DyQo7ALEW3',
        },
        {
          id: 'plan-7',
          title: 'แผนการสอน เล่มที่ 7',
          subtitle: 'หน่วยที่ 3.2',
          fileId: '1NAzlZBQaopuIQuS4uRxwfabGW1Ktizr3',
        },
        {
          id: 'plan-8',
          title: 'แผนการสอน (Mini-Project)',
          subtitle: 'มินิโปรเจกต์นักเรียน',
          fileId: '1wP8g31ytbF4x-45zHg7dQrANF2R8ff-C',
          isProject: true,
        },
      ] satisfies LessonPlanUnit[],
    },
    semester2: {
      label: 'ภาคเรียนที่ 2 / 2569',
      // Assigned courses whose lesson plans are still being written
      courses: [
        { code: '21901-2017', name: 'วิชาเทคโนโลยีการนำเข้าข้อมูลเข้าสู่ระบบคอมพิวเตอร์' },
        { code: '20001-1005', name: 'วิชาการใช้เทคโนโลยีดิจิทัลเพื่ออาชีพ' },
      ],
      status: 'กำลังพัฒนา',
    },
  },

  evaluations: {
    semester1: [
      {
        id: 'eval-mentor',
        bookLabel: 'เล่มที่ 1',
        title: 'แบบประเมินผลการปฏิบัติการสอนในสถานศึกษา',
        evaluatorRole: 'ครูพี่เลี้ยง',
        evaluatorName: 'ครูกิจจารักษ์ หิรัญน้อย',
        fileId: '1Q6PwxYjQ3ZX3-H2syR8QE2wjOOw1L4iT',
      },
      {
        id: 'eval-supervisor',
        bookLabel: 'เล่มที่ 2',
        title: 'แบบประเมินผลการปฏิบัติการสอนในสถานศึกษา',
        evaluatorRole: 'อาจารย์นิเทศก์',
        evaluatorName: 'อาจารย์นิเทศก์ มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ',
        fileId: '1jQUX6-QpSDSFUVCC3feWLKOtrRsUctYg',
      },
    ] satisfies EvaluationBook[],
  },

  googleSources: {
    sheetId: '1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0/edit?usp=sharing',
    semester1Gid: '724143025',
    semester2Gid: '2030352110',
    weeklyRootFolderId: '1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_',
    weeklyRootFolderUrl:
      'https://drive.google.com/drive/folders/1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_?usp=sharing',
  },
} as const;
