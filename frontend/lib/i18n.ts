const translations: Record<string, Record<string, string>> = {
  // Navigation
  "nav.home": { en: "Home", ru: "Главная", kk: "Басты бет" },
  "nav.search": { en: "Search", ru: "Поиск", kk: "Іздеу" },
  "nav.favorites": { en: "Favorites", ru: "Избранное", kk: "Таңдаулылар" },
  "nav.dashboard": { en: "Dashboard", ru: "Кабинет", kk: "Кабинет" },
  "nav.admin": { en: "Admin", ru: "Админ", kk: "Админ" },
  "nav.login": { en: "Login", ru: "Войти", kk: "Кіру" },
  "nav.register": { en: "Register", ru: "Регистрация", kk: "Тіркелу" },
  "nav.logout": { en: "Logout", ru: "Выйти", kk: "Шығу" },

  // Hero
  "hero.title": { en: "Find Your Perfect University", ru: "Найди свой идеальный университет", kk: "Өзіңе лайық университетті тап" },
  "hero.subtitle": {
    en: "Search through 6000+ US universities. Compare tuition, acceptance rates, SAT scores and more.",
    ru: "Ищите среди 6000+ университетов США. Сравнивайте стоимость, процент приёма, баллы SAT и многое другое.",
    kk: "АҚШ-тағы 6000+ университеттен іздеңіз. Оқу ақысын, қабылдау пайызын, SAT ұпайларын салыстырыңыз.",
  },
  "hero.search.placeholder": { en: "Search by university name, city, or state...", ru: "Поиск по названию, городу или штату...", kk: "Аты, қаласы немесе штаты бойынша іздеу..." },
  "hero.search.button": { en: "Search", ru: "Искать", kk: "Іздеу" },
  "hero.trusted": { en: "Trusted by students worldwide", ru: "Доверяют студенты по всему миру", kk: "Әлемдегі студенттер сенеді" },

  // Stats
  "stats.universities": { en: "Universities", ru: "Университетов", kk: "Университеттер" },
  "stats.filters": { en: "Filter Parameters", ru: "Параметров фильтров", kk: "Сүзгі параметрлері" },
  "stats.states": { en: "US States", ru: "Штатов США", kk: "АҚШ штаттары" },

  // Popular
  "popular.title": { en: "Top Universities", ru: "Лучшие университеты", kk: "Үздік университеттер" },
  "popular.subtitle": { en: "The most selective institutions in the US", ru: "Самые селективные учебные заведения США", kk: "АҚШ-тың ең таңдаулы оқу орындары" },
  "popular.viewAll": { en: "View All", ru: "Смотреть все", kk: "Барлығын көру" },

  // Search page
  "search.title": { en: "University Search", ru: "Поиск университетов", kk: "Университет іздеу" },
  "search.results": { en: "results found", ru: "результатов найдено", kk: "нәтиже табылды" },
  "search.noResults": { en: "No universities found matching your criteria", ru: "Университеты не найдены по вашим критериям", kk: "Сіздің критерийлеріңізге сәйкес университет табылмады" },
  "search.filters": { en: "Filters", ru: "Фильтры", kk: "Сүзгілер" },
  "search.clearFilters": { en: "Clear All", ru: "Сбросить", kk: "Тазалау" },
  "search.sortBy": { en: "Sort by", ru: "Сортировка", kk: "Сұрыптау" },
  "search.sort.ranking": { en: "Ranking", ru: "Рейтинг", kk: "Рейтинг" },
  "search.sort.tuition": { en: "Tuition", ru: "Стоимость", kk: "Оқу ақысы" },
  "search.sort.acceptance": { en: "Acceptance Rate", ru: "Процент приёма", kk: "Қабылдау пайызы" },
  "search.sort.name": { en: "Name", ru: "Название", kk: "Атауы" },

  // Filters
  "filter.state": { en: "State", ru: "Штат", kk: "Штат" },
  "filter.type": { en: "University Type", ru: "Тип университета", kk: "Университет түрі" },
  "filter.type.Public": { en: "Public", ru: "Государственный", kk: "Мемлекеттік" },
  "filter.type.Private": { en: "Private", ru: "Частный", kk: "Жеке меншік" },
  "filter.type.For-Profit": { en: "For-Profit", ru: "Коммерческий", kk: "Коммерциялық" },
  "filter.tuition": { en: "Tuition Range", ru: "Стоимость обучения", kk: "Оқу ақысы аралығы" },
  "filter.acceptance": { en: "Acceptance Rate", ru: "Процент приёма", kk: "Қабылдау пайызы" },
  "filter.sat": { en: "SAT Score", ru: "Баллы SAT", kk: "SAT ұпайы" },
  "filter.all": { en: "All", ru: "Все", kk: "Барлығы" },

  // University card
  "card.ranking": { en: "Rank", ru: "Рейтинг", kk: "Рейтинг" },
  "card.tuition": { en: "Tuition", ru: "Обучение", kk: "Оқу ақысы" },
  "card.acceptance": { en: "Acceptance", ru: "Приём", kk: "Қабылдау" },
  "card.details": { en: "View Details", ru: "Подробнее", kk: "Толығырақ" },
  "card.addFavorite": { en: "Add to Favorites", ru: "В избранное", kk: "Таңдаулыларға қосу" },
  "card.removeFavorite": { en: "Remove from Favorites", ru: "Убрать из избранного", kk: "Таңдаулылардан алып тастау" },

  // University detail
  "detail.overview": { en: "Overview", ru: "Обзор", kk: "Шолу" },
  "detail.admissions": { en: "Admissions", ru: "Поступление", kk: "Қабылдау" },
  "detail.costs": { en: "Costs", ru: "Стоимость", kk: "Құны" },
  "detail.outcomes": { en: "Outcomes", ru: "Результаты", kk: "Нәтижелер" },
  "detail.enrollment": { en: "Enrollment", ru: "Студентов", kk: "Студенттер саны" },
  "detail.tuitionInState": { en: "In-State Tuition", ru: "Обучение (резидент)", kk: "Оқу ақысы (резидент)" },
  "detail.tuitionOutState": { en: "Out-of-State Tuition", ru: "Обучение (нерезидент)", kk: "Оқу ақысы (нерезидент)" },
  "detail.roomBoard": { en: "Room & Board", ru: "Проживание и питание", kk: "Тұру және тамақтану" },
  "detail.website": { en: "Official Website", ru: "Официальный сайт", kk: "Ресми сайт" },
  "detail.avgSat": { en: "Average SAT", ru: "Средний SAT", kk: "Орташа SAT" },
  "detail.avgAct": { en: "Average ACT", ru: "Средний ACT", kk: "Орташа ACT" },
  "detail.acceptanceRate": { en: "Acceptance Rate", ru: "Процент приёма", kk: "Қабылдау пайызы" },
  "detail.retentionRate": { en: "Retention Rate", ru: "Удержание студентов", kk: "Студенттерді ұстап қалу" },
  "detail.medianEarnings": { en: "Median Earnings (10yr)", ru: "Средняя зарплата (10 лет)", kk: "Орташа жалақы (10 жыл)" },
  "detail.medianDebt": { en: "Median Debt", ru: "Средний долг", kk: "Орташа қарыз" },
  "detail.avgFacSalary": { en: "Avg Faculty Salary", ru: "Ср. зарплата преподавателей", kk: "Орташа оқытушы жалақысы" },
  "detail.pctFullTime": { en: "Full-Time Faculty", ru: "Штатные преподаватели", kk: "Толық уақытты оқытушылар" },
  "detail.accreditation": { en: "Accreditation", ru: "Аккредитация", kk: "Аккредиттеу" },
  "detail.highestDegree": { en: "Highest Degree", ru: "Высшая степень", kk: "Ең жоғары дәреже" },
  "detail.degree.0": { en: "Non-degree", ru: "Без степени", kk: "Дәрежесіз" },
  "detail.degree.1": { en: "Certificate", ru: "Сертификат", kk: "Сертификат" },
  "detail.degree.2": { en: "Associate", ru: "Ассоциат", kk: "Ассоциат" },
  "detail.degree.3": { en: "Bachelor's", ru: "Бакалавр", kk: "Бакалавр" },
  "detail.degree.4": { en: "Graduate", ru: "Магистратура+", kk: "Магистратура+" },
  "detail.quickFacts": { en: "Quick Facts", ru: "Основные факты", kk: "Негізгі мәліметтер" },
  "detail.links": { en: "External Links", ru: "Ссылки", kk: "Сілтемелер" },
  "detail.backToSearch": { en: "Back to Search", ru: "Назад к поиску", kk: "Іздеуге оралу" },

  // Auth
  "auth.login.title": { en: "Sign In", ru: "Вход", kk: "Кіру" },
  "auth.register.title": { en: "Create Account", ru: "Создать аккаунт", kk: "Аккаунт жасау" },
  "auth.email": { en: "Email", ru: "Email", kk: "Email" },
  "auth.password": { en: "Password", ru: "Пароль", kk: "Құпия сөз" },
  "auth.firstName": { en: "First Name", ru: "Имя", kk: "Аты" },
  "auth.lastName": { en: "Last Name", ru: "Фамилия", kk: "Тегі" },
  "auth.loginButton": { en: "Sign In", ru: "Войти", kk: "Кіру" },
  "auth.registerButton": { en: "Sign Up", ru: "Зарегистрироваться", kk: "Тіркелу" },
  "auth.noAccount": { en: "Don't have an account?", ru: "Нет аккаунта?", kk: "Аккаунтыңыз жоқ па?" },
  "auth.hasAccount": { en: "Already have an account?", ru: "Уже есть аккаунт?", kk: "Аккаунтыңыз бар ма?" },

  // Favorites
  "favorites.title": { en: "My Favorites", ru: "Моё избранное", kk: "Менің таңдаулыларым" },
  "favorites.empty": { en: "No favorites yet. Start exploring universities!", ru: "Пока нет избранных. Начните поиск университетов!", kk: "Таңдаулылар әлі жоқ. Университеттерді іздей бастаңыз!" },
  "favorites.compare": { en: "Compare Selected", ru: "Сравнить выбранные", kk: "Таңдалғандарды салыстыру" },
  "favorites.saved": { en: "universities saved", ru: "университетов сохранено", kk: "университет сақталды" },
  "favorites.selectHint": { en: "Click checkboxes to select universities for comparison (2-4)", ru: "Выберите университеты для сравнения (2-4)", kk: "Салыстыру үшін университеттерді таңдаңыз (2-4)" },

  // Dashboard
  "dashboard.title": { en: "My Dashboard", ru: "Мой кабинет", kk: "Менің кабинетім" },
  "dashboard.favorites": { en: "My Favorites", ru: "Мои избранные", kk: "Менің таңдаулыларым" },
  "dashboard.profile": { en: "Profile", ru: "Профиль", kk: "Профиль" },
  "dashboard.role": { en: "Role", ru: "Роль", kk: "Рөл" },
  "dashboard.favCount": { en: "Favorites", ru: "Избранных", kk: "Таңдаулылар" },
  "dashboard.joined": { en: "Joined", ru: "Дата регистрации", kk: "Тіркелген күні" },
  "dashboard.viewAll": { en: "View All", ru: "Все", kk: "Барлығы" },
  "dashboard.noFavHint": { en: "No favorites yet. Add universities!", ru: "Нет избранных. Добавьте университеты!", kk: "Таңдаулылар жоқ. Университеттерді қосыңыз!" },

  // Admin
  "admin.title": { en: "Admin Panel", ru: "Панель администратора", kk: "Админ панелі" },
  "admin.stats": { en: "Statistics", ru: "Статистика", kk: "Статистика" },
  "admin.users": { en: "Users", ru: "Пользователи", kk: "Пайдаланушылар" },
  "admin.totalUniversities": { en: "Total Universities", ru: "Всего университетов", kk: "Барлық университеттер" },
  "admin.totalUsers": { en: "Total Users", ru: "Всего пользователей", kk: "Барлық пайдаланушылар" },
  "admin.totalFavorites": { en: "Total Favorites", ru: "Всего в избранном", kk: "Барлық таңдаулылар" },
  "admin.role": { en: "Role", ru: "Роль", kk: "Рөл" },
  "admin.registered": { en: "Registered", ru: "Дата", kk: "Тіркелген" },

  // Navigation (extra)
  "nav.map": { en: "Map", ru: "Карта", kk: "Карта" },
  "nav.calculator": { en: "Calculator", ru: "Калькулятор", kk: "Калькулятор" },
  "nav.recommend": { en: "Recommend", ru: "Рекомендации", kk: "Ұсыныстар" },
  "nav.hackathons": { en: "Hackathons", ru: "Хакатоны", kk: "Хакатондар" },

  // Calculator
  "calc.title": { en: "Cost Calculator", ru: "Калькулятор стоимости", kk: "Құн калькуляторы" },
  "calc.subtitle": {
    en: "Estimate your real cost of education including grants and scholarships",
    ru: "Оцените реальную стоимость обучения с учётом грантов и стипендий",
    kk: "Гранттар мен стипендияларды ескере отырып, оқудың нақты құнын бағалаңыз",
  },
  "calc.inputTitle": { en: "Your Information", ru: "Ваши данные", kk: "Сіздің деректеріңіз" },
  "calc.tuition": { en: "Tuition", ru: "Стоимость обучения", kk: "Оқу ақысы" },
  "calc.roomBoard": { en: "Room & Board", ru: "Проживание и питание", kk: "Тұру және тамақтану" },
  "calc.inState": { en: "In-State Resident", ru: "Резидент штата", kk: "Штат резиденті" },
  "calc.familyIncome": { en: "Family Income", ru: "Доход семьи", kk: "Отбасы табысы" },
  "calc.satScore": { en: "SAT Score", ru: "Балл SAT", kk: "SAT ұпайы" },
  "calc.gpa": { en: "GPA", ru: "Средний балл (GPA)", kk: "Орташа балл (GPA)" },
  "calc.results": { en: "Estimated Net Cost", ru: "Расчётная чистая стоимость", kk: "Болжалды таза құн" },
  "calc.perYear": { en: "year", ru: "год", kk: "жыл" },
  "calc.fourYear": { en: "4-Year Total", ru: "За 4 года", kk: "4 жылға" },
  "calc.stickerPrice": { en: "Sticker Price", ru: "Полная стоимость", kk: "Толық құны" },
  "calc.totalAid": { en: "Total Aid", ru: "Общая помощь", kk: "Жалпы көмек" },
  "calc.needBased": { en: "Need-Based Aid", ru: "Помощь по доходу", kk: "Табыс бойынша көмек" },
  "calc.meritBased": { en: "Merit Scholarship", ru: "Стипендия за заслуги", kk: "Жетістік стипендиясы" },
  "calc.breakdown": { en: "Cost Breakdown", ru: "Разбивка стоимости", kk: "Құн бөлінісі" },
  "calc.inStateDisc": { en: "In-State Discount", ru: "Скидка резидента", kk: "Резидент жеңілдігі" },
  "calc.netCost": { en: "Net Cost", ru: "Чистая стоимость", kk: "Таза құны" },
  "calc.disclaimer": {
    en: "These are rough estimates. Actual costs depend on your specific situation and university policies.",
    ru: "Это приблизительные оценки. Фактические расходы зависят от вашей ситуации и политики университета.",
    kk: "Бұл шамамен бағалау. Нақты шығындар сіздің жағдайыңыз бен университет саясатына байланысты.",
  },

  // Map
  "map.title": { en: "University Map", ru: "Карта университетов", kk: "Университеттер картасы" },
  "map.showing": { en: "shown", ru: "показано", kk: "көрсетілген" },
  "map.maxTuition": { en: "Max Tuition", ru: "Макс. стоимость", kk: "Макс. оқу ақысы" },

  // Recommendations
  "recommend.title": { en: "University Recommendations", ru: "Рекомендации университетов", kk: "Университет ұсыныстары" },
  "recommend.button": { en: "Find Recommendations", ru: "Найти рекомендации", kk: "Ұсыныстарды табу" },
  "recommend.noResults": { en: "No universities found matching your criteria.", ru: "Университеты по вашим критериям не найдены.", kk: "Сіздің критерийлеріңізге сәйкес университет табылмады." },

  // Comparison
  "compare.title": { en: "Compare Universities", ru: "Сравнение университетов", kk: "Университеттерді салыстыру" },
  "compare.table": { en: "Table", ru: "Таблица", kk: "Кесте" },
  "compare.charts": { en: "Charts", ru: "Графики", kk: "Графиктер" },
  "compare.tuitionChart": { en: "Tuition Comparison", ru: "Сравнение стоимости", kk: "Оқу ақысын салыстыру" },
  "compare.inState": { en: "In-State", ru: "Резидент", kk: "Резидент" },
  "compare.outState": { en: "Out-of-State", ru: "Нерезидент", kk: "Нерезидент" },
  "compare.roomBoard": { en: "Room & Board", ru: "Проживание", kk: "Тұру" },
  "compare.radarTitle": { en: "Overall Comparison", ru: "Общее сравнение", kk: "Жалпы салыстыру" },
  "compare.acceptance": { en: "Acceptance", ru: "Приём", kk: "Қабылдау" },
  "compare.sat": { en: "SAT", ru: "SAT", kk: "SAT" },
  "compare.earnings": { en: "Earnings", ru: "Зарплата", kk: "Жалақы" },
  "compare.retention": { en: "Retention", ru: "Удержание", kk: "Ұстап қалу" },

  // Admin Monitoring
  "admin.monitoring": { en: "Monitoring", ru: "Мониторинг", kk: "Мониторинг" },
  "admin.byType": { en: "Universities by Type", ru: "Университеты по типу", kk: "Университеттер түрі бойынша" },
  "admin.topStates": { en: "Top 10 States", ru: "Топ 10 штатов", kk: "Топ 10 штат" },
  "admin.avgTuition": { en: "Average Tuition by Type", ru: "Средняя стоимость по типу", kk: "Түрі бойынша орташа оқу ақысы" },
  "admin.acceptanceDist": { en: "Acceptance Rate Distribution", ru: "Распределение по приёму", kk: "Қабылдау пайызы бойынша бөліну" },
  "admin.tuitionDist": { en: "Tuition Distribution", ru: "Распределение по стоимости", kk: "Оқу ақысы бойынша бөліну" },
  "admin.count": { en: "Count", ru: "Количество", kk: "Саны" },
  "admin.actions": { en: "Actions", ru: "Действия", kk: "Әрекеттер" },
  "admin.deleteUser": { en: "Delete", ru: "Удалить", kk: "Жою" },
  "admin.makeAdmin": { en: "Make Admin", ru: "Сделать админом", kk: "Админ жасау" },
  "admin.makeUser": { en: "Make User", ru: "Сделать юзером", kk: "Пайдаланушы жасау" },
  "admin.confirmDelete": {
    en: "Are you sure you want to delete this user?",
    ru: "Вы уверены, что хотите удалить этого пользователя?",
    kk: "Бұл пайдаланушыны жойғыңыз келетініне сенімдісіз бе?",
  },

  // Hackathons
  "hack.title": { en: "Student Hackathons", ru: "Хакатоны для студентов", kk: "Студенттерге арналған хакатондар" },
  "hack.subtitle": {
    en: "Discover upcoming hackathons and coding events — build, learn, and connect with other students",
    ru: "Найдите предстоящие хакатоны и события — создавайте, учитесь и общайтесь с другими студентами",
    kk: "Алдағы хакатондар мен іс-шараларды табыңыз — жасаңыз, үйреніңіз және басқа студенттермен байланысыңыз",
  },
  "hack.searchPlaceholder": { en: "Search by name, city, or country...", ru: "Поиск по названию, городу или стране...", kk: "Аты, қаласы немесе елі бойынша іздеу..." },
  "hack.all": { en: "All", ru: "Все", kk: "Барлығы" },
  "hack.inPerson": { en: "In-Person", ru: "Очный", kk: "Бетпе-бет" },
  "hack.virtual": { en: "Virtual", ru: "Онлайн", kk: "Онлайн" },
  "hack.hybrid": { en: "Hybrid", ru: "Гибридный", kk: "Гибридті" },
  "hack.eventsFound": { en: "events found", ru: "событий найдено", kk: "іс-шара табылды" },
  "hack.noResults": { en: "No hackathons found matching your criteria.", ru: "Хакатоны по вашим критериям не найдены.", kk: "Сіздің критерийлеріңізге сәйкес хакатон табылмады." },
  "hack.learnMore": { en: "Learn More", ru: "Подробнее", kk: "Толығырақ" },
  "hack.tba": { en: "TBA", ru: "Уточняется", kk: "Нақтыланады" },

  // Footer
  "footer.description": {
    en: "Your ultimate university search platform. Find, compare, and apply to your dream university.",
    ru: "Ваша лучшая платформа для поиска университетов. Находите, сравнивайте и поступайте в университет мечты.",
    kk: "Университет іздеудің ең жақсы платформасы. Армандағы университетіңізді табыңыз, салыстырыңыз және түсіңіз.",
  },
  "footer.quickLinks": { en: "Quick Links", ru: "Ссылки", kk: "Сілтемелер" },
  "footer.searchUniversities": { en: "Search Universities", ru: "Поиск университетов", kk: "Университеттерді іздеу" },
  "footer.favorites": { en: "Favorites", ru: "Избранное", kk: "Таңдаулылар" },
  "footer.dashboard": { en: "Dashboard", ru: "Кабинет", kk: "Кабинет" },
  "footer.resources": { en: "Resources", ru: "Ресурсы", kk: "Ресурстар" },
  "footer.rights": { en: "All rights reserved.", ru: "Все права защищены.", kk: "Барлық құқықтар қорғалған." },

  // Auth errors
  "auth.error.invalidCredentials": { en: "Invalid email or password", ru: "Неверный email или пароль", kk: "Қате email немесе құпия сөз" },
  "auth.error.registrationFailed": {
    en: "Registration failed. Email may already be in use.",
    ru: "Ошибка регистрации. Возможно, email уже используется.",
    kk: "Тіркелу сәтсіз аяқталды. Email бұрыннан қолданыста болуы мүмкін.",
  },

  // Common
  "common.loading": { en: "Loading...", ru: "Загрузка...", kk: "Жүктелуде..." },
  "common.error": { en: "An error occurred", ru: "Произошла ошибка", kk: "Қате орын алды" },
  "common.perYear": { en: "/year", ru: "/год", kk: "/жыл" },
  "common.location": { en: "Location", ru: "Город", kk: "Орналасқан жері" },
  "common.type": { en: "Type", ru: "Тип", kk: "Түрі" },
};

export type Locale = "en" | "ru" | "kk";

export function t(key: string, locale: Locale): string {
  const entry = translations[key];
  if (!entry) return key;
  return entry[locale] || entry["en"] || key;
}

export default translations;
