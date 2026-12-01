export const experiences = [
  {
    company: 'Doping Hafıza',
    role: 'Management Trainee (MT)',
    period: 'Eki — Kas 2026',
    location: 'İstanbul · Ofisten',
    description:
      'Doping Keşif eğitim oyununun fikir ve full-stack geliştirme süreçlerinde çalıştım. React ile arayüzünü, Java ve Spring Boot ile backend tarafını geliştirdim. Etkileşimli öğrenme akışları ve üç aylık büyüme stratejisine katkı sağladım.',
    descriptionEn:
      'I worked on the concept and full-stack development of Doping Keşif, building its UI with React and its backend with Java and Spring Boot. I also contributed to interactive learning flows and a three-month growth strategy.',
    tags: ['React', 'Java', 'Spring Boot'],
    tagsEn: ['React', 'Java', 'Spring Boot'],
  },
  {
    company: 'NeveraTech',
    role: 'Frontend Developer',
    period: 'Şub — Mar 2026',
    location: 'İstanbul · Uzaktan',
    description:
      'React ve TypeScript kullanılan bir otel sitesi projesinde arayüz geliştirme çalışmalarına katkı sağladım. API entegrasyonu ve dinamik içeriklerin arayüzde gösterilmesi üzerinde çalıştım. Ekiple Git tabanlı sürüm kontrolü ve kod yönetimi süreçlerine katıldım.',
    descriptionEn:
      'I contributed to UI development for a hotel website built with React and TypeScript. I worked on API integration and displaying dynamic content, collaborating with the team through Git-based version control and code management workflows.',
    tags: ['React', 'TypeScript', 'Git'],
    tagsEn: ['React', 'TypeScript', 'Git'],
  },
  {
    company: 'Rast Mobile',
    role: 'Software Developer Intern',
    period: 'Eki 2025 — Oca 2026',
    location: 'İstanbul · Ofisten',
    description:
      'React Native ile iOS ve Android uygulamaları geliştirdim; navigasyon akışlarını ve durum yönetimini uyguladım. Farklı ekran boyutlarında tasarım tutarlılığı sağlayan, uyumlu mobil arayüz bileşenleri tasarlayıp geliştirdim.',
    descriptionEn:
      'I built iOS and Android apps with React Native, implementing navigation flows and state management. I designed and developed responsive mobile UI components to maintain design consistency across screen sizes.',
    tags: ['React Native', 'iOS', 'Android'],
    tagsEn: ['React Native', 'iOS', 'Android'],
  },
  {
    company: 'FLO Group',
    role: 'Intern',
    period: 'Ağu — Eyl 2025',
    location: 'İstanbul · Uzaktan',
    description:
      'Yapay zekâ, dijital pazarlama ve iş teknolojileri odaklı çevrim içi staj programına katıldım.',
    descriptionEn:
      'I participated in an online internship programme focused on artificial intelligence, digital marketing and business technologies.',
    tags: ['Yapay zekâ', 'Dijital pazarlama', 'İş teknolojileri'],
    tagsEn: ['AI', 'Digital marketing', 'Business technologies'],
  },
  {
    company: 'Smartiks Technology Solutions',
    role: 'Long-Term Software Intern',
    period: 'Eki 2024 — Haz 2025',
    location: 'İstanbul · Ofisten',
    description:
      'React ve TypeScript ile farklı ekran boyutlarına uyumlu web uygulamaları geliştirdim. React Native ile alıştırma uygulamaları yaparak iOS ve Android için mobil geliştirme deneyimi kazandım.',
    descriptionEn:
      'I developed responsive web applications with React and TypeScript. I built practice applications with React Native, gaining experience in mobile development for iOS and Android.',
    tags: ['React', 'TypeScript', 'React Native'],
    tagsEn: ['React', 'TypeScript', 'React Native'],
  },
];
export type Experience = (typeof experiences)[number];
