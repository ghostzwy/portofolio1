import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Github, Mail, Phone, MapPin, Code, Database, Server, Palette, Menu, X, ChevronDown, ExternalLink, Download, Star, Calendar, Tag, ChevronRight, ArrowUpRight, Eye, Users, Zap, Shield, Award, Sun, Moon, Settings, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState('purple'); // purple, blue, green, orange, dark
  const cursorRef = useRef(null);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [language, setLanguage] = useState('id'); // 'id', 'en', 'zh'
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false); // State for language dropdown toggle

  // Translation dictionary
  const translations = {
    id: {
      home: 'Beranda',
      about: 'Tentang',
      skills: 'Kemampuan',
      projects: 'Proyek',
      contact: 'Kontak',
      aboutMe: 'Tentang Saya',
      mySkills: 'Kemampuan Saya',
      myProjects: 'Proyek Saya',
      getInTouch: 'Hubungi Saya',
      location: 'Lokasi',
      phone: 'Telepon',
      email: 'Email',
      github: 'GitHub',
      education: 'Pendidikan & Pengalaman',
      smk: 'SMK Taruna Bangsa',
      smkDesc: 'Teknik Komputer dan Jaringan',
      programmingLanguages: 'Bahasa Pemrograman',
      frameworksDatabases: 'Framework & Database',
      hello: 'Halo, Saya',
      intro: 'Full Stack Developer • Siswa SMK Taruna Bangsa',
      aboutText1: 'Saya adalah developer berusia 16 tahun yang sedang menempuh pendidikan Teknik Komputer dan Jaringan di SMK Taruna Bangsa.',
      aboutText2: 'Saya memiliki minat besar dalam pengembangan web dan telah membangun beberapa proyek menggunakan Laravel, PHP, dan JavaScript.',
      contactText: 'Punya proyek atau ingin berdiskusi? Jangan ragu untuk menghubungi saya!',
      professionalInquiries: 'Untuk keperluan profesional',
      availableForCalls: 'Tersedia untuk panggilan',
      checkMyRepositories: 'Lihat repositori saya',
      viewProjects: 'Lihat Proyek Saya',
      craftedWith: 'Dibuat dengan ❤️ menggunakan React, Tailwind CSS, dan Framer Motion',
      completed: 'Selesai',
      inProgress: 'Dalam Pengerjaan',
      elearning: 'Platform E-Learning',
      inventory: 'Sistem Manajemen Inventaris',
      events: 'Manajemen Acara Sekolah'
    },
    en: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      aboutMe: 'About Me',
      mySkills: 'My Skills',
      myProjects: 'My Projects',
      getInTouch: 'Get In Touch',
      location: 'Location',
      phone: 'Phone',
      email: 'Email',
      github: 'GitHub',
      education: 'Education & Experience',
      smk: 'SMK Taruna Bangsa',
      smkDesc: 'Computer and Network Engineering',
      programmingLanguages: 'Programming Languages',
      frameworksDatabases: 'Frameworks & Databases',
      hello: 'Hello, I\'m',
      intro: 'Full Stack Developer • SMK Taruna Bangsa Student',
      aboutText1: 'I\'m a passionate 16-year-old developer currently studying Computer and Network Engineering at SMK Taruna Bangsa.',
      aboutText2: 'I have a great interest in web development and have built several projects using Laravel, PHP, and JavaScript.',
      contactText: 'Have a project in mind or want to discuss opportunities? Feel free to reach out!',
      professionalInquiries: 'Professional inquiries',
      availableForCalls: 'Available for calls',
      checkMyRepositories: 'Check my repositories',
      viewProjects: 'View My Projects',
      craftedWith: 'Crafted with ❤️ using React, Tailwind CSS, and Framer Motion',
      completed: 'Completed',
      inProgress: 'In Progress',
      elearning: 'E-Learning Platform',
      inventory: 'Inventory Management System',
      events: 'School Event Management'
    },
    zh: {
      home: '首页',
      about: '关于',
      skills: '技能',
      projects: '项目',
      contact: '联系',
      aboutMe: '关于我',
      mySkills: '我的技能',
      myProjects: '我的项目',
      getInTouch: '取得联系',
      location: '位置',
      phone: '电话',
      email: '电子邮件',
      github: 'GitHub',
      education: '教育与经验',
      smk: '塔鲁纳邦萨职业学校',
      smkDesc: '计算机与网络工程',
      programmingLanguages: '编程语言',
      frameworksDatabases: '框架和数据库',
      hello: '你好，我是',
      intro: '全栈开发者 • 塔鲁纳邦萨职业学校学生',
      aboutText1: '我是塔鲁纳邦萨职业学校计算机与网络工程专业的16岁学生。',
      aboutText2: '我对网页开发有浓厚兴趣，并已使用 Laravel、PHP 和 JavaScript 构建了多个项目。',
      contactText: '想要合作或有问题吗？请随时联系我！',
      professionalInquiries: '专业咨询',
      availableForCalls: '可接听电话',
      checkMyRepositories: '查看我的代码库',
      viewProjects: '查看我的项目',
      craftedWith: '使用 React、Tailwind CSS 和 Framer Motion 精心制作',
      completed: '已完成',
      inProgress: '进行中',
      elearning: '在线学习平台',
      inventory: '库存管理系统',
      events: '学校活动管理'
    }
  };

  const t = translations[language];

  // Theme configurations
  const themes = {
    purple: {
      name: 'Purple Gradient',
      bg: 'from-slate-900 via-purple-900 to-slate-900',
      primary: 'from-purple-500 to-pink-500',
      secondary: 'from-purple-600 to-pink-600',
      accent: 'text-purple-400',
      cardBg: 'bg-slate-800/50',
      border: 'border-white/10',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      textMuted: 'text-gray-400',
      navBg: 'bg-black/20',
      buttonHover: 'hover:from-purple-700 hover:to-pink-700',
      statusCompleted: 'bg-green-500/20 text-green-400',
      statusProgress: 'bg-yellow-500/20 text-yellow-400'
    },
    blue: {
      name: 'Ocean Blue',
      bg: 'from-slate-900 via-blue-900 to-slate-900',
      primary: 'from-blue-500 to-cyan-500',
      secondary: 'from-blue-600 to-cyan-600',
      accent: 'text-blue-400',
      cardBg: 'bg-slate-800/50',
      border: 'border-white/10',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      textMuted: 'text-gray-400',
      navBg: 'bg-black/20',
      buttonHover: 'hover:from-blue-700 hover:to-cyan-700',
      statusCompleted: 'bg-green-500/20 text-green-400',
      statusProgress: 'bg-yellow-500/20 text-yellow-400'
    },
    green: {
      name: 'Emerald Green',
      bg: 'from-slate-900 via-emerald-900 to-slate-900',
      primary: 'from-emerald-500 to-teal-500',
      secondary: 'from-emerald-600 to-teal-600',
      accent: 'text-emerald-400',
      cardBg: 'bg-slate-800/50',
      border: 'border-white/10',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      textMuted: 'text-gray-400',
      navBg: 'bg-black/20',
      buttonHover: 'hover:from-emerald-700 hover:to-teal-700',
      statusCompleted: 'bg-green-500/20 text-green-400',
      statusProgress: 'bg-yellow-500/20 text-yellow-400'
    },
    orange: {
      name: 'Sunset Orange',
      bg: 'from-slate-900 via-orange-900 to-slate-900',
      primary: 'from-orange-500 to-red-500',
      secondary: 'from-orange-600 to-red-600',
      accent: 'text-orange-400',
      cardBg: 'bg-slate-800/50',
      border: 'border-white/10',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      textMuted: 'text-gray-400',
      navBg: 'bg-black/20',
      buttonHover: 'hover:from-orange-700 hover:to-red-700',
      statusCompleted: 'bg-green-500/20 text-green-400',
      statusProgress: 'bg-yellow-500/20 text-yellow-400'
    },
    dark: {
      name: 'Midnight Dark',
      bg: 'from-slate-900 to-slate-950',
      primary: 'from-gray-600 to-gray-700',
      secondary: 'from-gray-700 to-gray-800',
      accent: 'text-gray-400',
      cardBg: 'bg-slate-800/30',
      border: 'border-gray-700/30',
      text: 'text-gray-200',
      textSecondary: 'text-gray-300',
      textMuted: 'text-gray-500',
      navBg: 'bg-black/40',
      buttonHover: 'hover:from-gray-600 hover:to-gray-700',
      statusCompleted: 'bg-green-500/20 text-green-400',
      statusProgress: 'bg-yellow-500/20 text-yellow-400'
    }
  };

  const currentTheme = themes[theme];

  // Loading animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Custom cursor effect
  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current) {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Scroll highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const toggleThemeSelector = () => {
    setShowThemeSelector(!showThemeSelector);
  };

  // Toggle language dropdown
  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  // Skills data
  const skills = [
    { name: 'HTML', level: 95, color: 'from-red-500 to-orange-500' },
    { name: 'CSS', level: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', level: 85, color: 'from-yellow-500 to-amber-500' },
    { name: 'PHP', level: 80, color: 'from-purple-500 to-fuchsia-500' },
    { name: 'Laravel', level: 75, color: 'from-red-600 to-rose-600' },
    { name: 'Tailwind CSS', level: 90, color: 'from-teal-500 to-emerald-500' },
    { name: 'Node.js', level: 70, color: 'from-green-500 to-lime-500' },
    { name: 'MySQL', level: 85, color: 'from-blue-600 to-indigo-600' },
    { name: 'MariaDB', level: 80, color: 'from-orange-500 to-red-500' }
  ];

  // Projects data
  const projects = [
    {
      id: 1,
      title: t.elearning,
      shortDescription: language === 'id' ? 'Sistem manajemen pembelajaran komprehensif untuk SMK Taruna Bangsa' : language === 'en' ? 'A comprehensive learning management system for SMK Taruna Bangsa' : '塔鲁纳邦萨职业学校的综合学习管理系统',
      description: language === 'id' ? 'Platform e-learning berfitur lengkap yang dibangun dengan Laravel dan MySQL...' : language === 'en' ? 'A full-featured e-learning platform built with Laravel & MySQL...' : '使用 Laravel 和 MySQL 构建的全功能 e-learning 平台...',
      features: [
        language === 'id' ? 'Autentikasi pengguna dan manajemen peran' : language === 'en' ? 'User authentication and role management' : '用户身份验证和角色管理',
        language === 'id' ? 'Sistem pembuatan dan manajemen kursus' : language === 'en' ? 'Course creation and management system' : '课程创建和管理系统',
        language === 'id' ? 'Pengumpulan tugas dan penilaian' : language === 'en' ? 'Assignment submission and grading' : '作业提交和评分',
        language === 'id' ? 'Notifikasi real-time' : language === 'en' ? 'Real-time notifications' : '实时通知',
        language === 'id' ? 'Desain responsif untuk semua perangkat' : language === 'en' ? 'Responsive design for all devices' : '所有设备的响应式设计'
      ],
      technologies: ['Laravel', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      image: 'https://placehold.co/800x500/4f46e5/white?text=E-Learning+Platform',
      github: 'https://github.com/ghostzwy/e-learning-platform',
      live: 'https://elearning.smktarunabangsa.sch.id',
      date: 'Jan 2024 - Mar 2024',
      status: t.completed
    },
    {
      id: 2,
      title: t.inventory,
      shortDescription: language === 'id' ? 'Sistem inventaris berbasis database untuk pelacakan peralatan sekolah' : language === 'en' ? 'Database-driven inventory system for school equipment tracking' : '基于数据库的学校设备跟踪库存系统',
      description: language === 'id' ? 'Sistem manajemen inventaris yang dirancang untuk melacak dan mengelola peralatan sekolah...' : language === 'en' ? 'An inventory management system designed to track and manage school equipment...' : '设计用于跟踪和管理学校设备的库存管理系统...',
      features: [
        language === 'id' ? 'Integrasi pemindaian barcode' : language === 'en' ? 'Barcode scanning integration' : '条码扫描集成',
        language === 'id' ? 'Pelacakan peminjaman dan pengembalian peralatan' : language === 'en' ? 'Equipment borrowing and return tracking' : '设备借用和返回跟踪',
        language === 'id' ? 'Peringatan stok rendah otomatis' : language === 'en' ? 'Automated low-stock alerts' : '自动低库存警报',
        language === 'id' ? 'Dasbor pelaporan komprehensif' : language === 'en' ? 'Comprehensive reporting dashboard' : '综合报告仪表板',
        language === 'id' ? 'Tingkat izin pengguna' : language === 'en' ? 'User permission levels' : '用户权限级别'
      ],
      technologies: ['PHP', 'MariaDB', 'JavaScript', 'HTML/CSS'],
      image: 'https://placehold.co/800x500/ec4899/white?text=Inventory+System',
      github: 'https://github.com/ghostzwy/inventory-system',
      live: 'https://inventory.smktarunabangsa.sch.id',
      date: 'Sep 2023 - Nov 2023',
      status: t.completed
    },
    {
      id: 3,
      title: t.events,
      shortDescription: language === 'id' ? 'Sistem manajemen acara untuk kegiatan dan kompetisi sekolah' : language === 'en' ? 'Event management system for school activities and competitions' : '学校活动和比赛事件管理系统',
      description: language === 'id' ? 'Aplikasi web yang membantu mengatur dan mengelola acara sekolah...' : language === 'en' ? 'A web application that helps organize and manage school events...' : '帮助组织和管理学校活动的 Web 应用...',
      features: [
        language === 'id' ? 'Pembuatan dan penjadwalan acara' : language === 'en' ? 'Event creation and scheduling' : '事件创建和调度',
        language === 'id' ? 'Sistem pendaftaran online' : language === 'en' ? 'Online registration system' : '在线注册系统',
        language === 'id' ? 'Dasbor manajemen peserta' : language === 'en' ? 'Participant management dashboard' : '参与者管理仪表板',
        language === 'id' ? 'Hasil dan peringkat real-time' : language === 'en' ? 'Real-time results and standings' : '实时结果和排名',
        language === 'id' ? 'Notifikasi email untuk peserta' : language === 'en' ? 'Email notifications for participants' : '参赛者电子邮件通知'
      ],
      technologies: ['Laravel', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      image: 'https://placehold.co/800x500/8b5cf6/white?text=Event+Management',
      github: 'https://github.com/ghostzwy/school-events',
      live: 'https://events.smktarunabangsa.sch.id',
      date: 'Apr 2024 - Jun 2024',
      status: t.inProgress
    }
  ];

  if (isLoading) {
    return (
      <div className={`fixed inset-0 bg-gradient-to-br ${currentTheme.bg} flex items-center justify-center z-50`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity }}
            className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${currentTheme.primary} flex items-center justify-center`}
          >
            <Code size={32} className={currentTheme.text} />
          </motion.div>
          <motion.h1 
            className={`text-2xl md:text-4xl font-bold mb-2 ${currentTheme.accent}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Danang Satya Pratama
          </motion.h1>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.bg} ${currentTheme.text} overflow-x-hidden font-sans`}>
      {/* Custom cursor */}
      <div 
        ref={cursorRef}
        className={`fixed w-6 h-6 border-2 ${currentTheme.accent.replace('text-', 'border-')} rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-100 hidden md:block`}
      />

      {/* Navigation */}
      <motion.nav 
        className={`fixed top-0 w-full ${currentTheme.navBg} backdrop-blur-md z-40 ${currentTheme.border}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div className="text-2xl font-bold">
              <span className={currentTheme.accent}>Danang</span>
              <span className={currentTheme.textMuted}>.dev</span>
            </motion.div>
            
            <div className="hidden md:flex items-center space-x-6">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors hover:${currentTheme.accent.replace('text-', 'text-')} ${
                    activeSection === item ? `${currentTheme.accent} font-semibold` : currentTheme.textSecondary
                  }`}
                >
                  {t[item] || item}
                </motion.button>
              ))}
              
              {/* Language Selector */}
              <div className="relative group">
                <button onClick={toggleLanguageDropdown} className="flex items-center space-x-1 p-2 rounded-lg hover:bg-slate-700 transition-colors">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {language === 'id' ? 'ID' : language === 'en' ? 'EN' : 'CN'}
                  </span>
                </button>
                <AnimatePresence>
                  {showLanguageDropdown && (
                    <motion.div
                      className={`absolute right-0 mt-2 w-32 ${currentTheme.cardBg} rounded-lg shadow-lg py-1 z-50 ${currentTheme.border}`}
                      initial={{ opacity: 1, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button 
                        onClick={() => { setLanguage('id'); setShowLanguageDropdown(false); }}
                        className={`block w-full text-left px-4 py-2 text-sm ${currentTheme.textSecondary} hover:${currentTheme.accent}`}
                      >
                        Indonesia
                      </button>
                      <button 
                        onClick={() => { setLanguage('en'); setShowLanguageDropdown(false); }}
                        className={`block w-full text-left px-4 py-2 text-sm ${currentTheme.textSecondary} hover:${currentTheme.accent}`}
                      >
                        English
                      </button>
                      <button 
                        onClick={() => { setLanguage('zh'); setShowLanguageDropdown(false); }}
                        className={`block w-full text-left px-4 py-2 text-sm ${currentTheme.textSecondary} hover:${currentTheme.accent}`}
                      >
                        中文
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <motion.button
                onClick={() => setShowThemeSelector(true)}
                className={`p-2 rounded-full ${currentTheme.navBg} ${currentTheme.border} hover:${currentTheme.accent.replace('text-', 'text-')}`}
              >
                <Settings size={20} />
              </motion.button>
            </div>
            
            <div className="flex items-center md:hidden">
              <motion.button
                onClick={toggleLanguageDropdown}
                className={`p-2 mr-3 rounded-full ${currentTheme.navBg} ${currentTheme.border}`}
              >
                <Globe size={20} />
              </motion.button>
              <motion.button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} className={currentTheme.text} /> : <Menu size={24} className={currentTheme.text} />}
              </motion.button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                className="md:hidden py-4 border-t border-white/10"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                  <motion.button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`block w-full text-left py-2 text-sm capitalize hover:${currentTheme.accent.replace('text-', 'text-')}`}
                  >
                    {t[item] || item}
                  </motion.button>
                ))}
                {/* Language selector in mobile menu */}
                <div className="pt-4 border-t border-white/10">
                  <div className="px-4 py-2 text-sm font-medium">Language</div>
                  {['id', 'en', 'zh'].map((lang) => (
                    <motion.button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setIsMenuOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm ${
                        language === lang ? currentTheme.accent : currentTheme.textSecondary
                      }`}
                    >
                      {lang === 'id' ? 'Indonesia' : lang === 'en' ? 'English' : '中文'}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Theme Selector Modal */}
      <AnimatePresence>
        {showThemeSelector && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowThemeSelector(false)}
          >
            <motion.div
              className={`${currentTheme.cardBg} rounded-2xl max-w-md w-full p-6 border ${currentTheme.border}`}
              initial={{ scale: 0.8, opacity: 1 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Choose Theme</h3>
                <button onClick={() => setShowThemeSelector(false)}>
                  <X size={16} className={currentTheme.text} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(themes).map(([key, themeData]) => (
                  <motion.button
                    key={key}
                    onClick={() => {
                      setTheme(key);
                      setShowThemeSelector(false);
                    }}
                    className={`p-3 rounded-lg border-2 ${
                      theme === key 
                        ? 'border-purple-500 ring-2 ring-purple-500/30' 
                        : `border-${themeData.border.replace('border-', '')} hover:border-slate-500`
                    } bg-gradient-to-br ${themeData.bg}`}
                  >
                    <div className="text-xs font-medium text-white">{themeData.name}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 ${currentTheme.accent.replace('text-', 'bg-')} rounded-full opacity-20`}
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="relative inline-block">
              <motion.div
                className={`w-48 h-48 mx-auto rounded-full bg-gradient-to-br ${currentTheme.primary} p-2`}
                animate={{ 
                  rotate: 360,
                }}
                transition={{ 
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                  <Code size={64} className={currentTheme.accent} />
                </div>
              </motion.div>
              <motion.div
                className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-slate-900"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <span className="text-slate-900 font-bold text-lg">16</span>
              </motion.div>
            </div>
          </motion.div>
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="block">Danang Satya</span>
            <span className={currentTheme.accent}>
              Pratama
            </span>
          </motion.h1>
          <motion.p 
            className={`text-xl md:text-2xl ${currentTheme.textSecondary} mb-10 max-w-3xl mx-auto leading-relaxed`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {t.intro}
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.button
              onClick={() => scrollToSection('projects')}
              className={`px-8 py-4 bg-gradient-to-r ${currentTheme.secondary} rounded-full font-semibold flex items-center justify-center gap-2 ${currentTheme.buttonHover} transition-all`}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(168, 85, 247, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Palette size={20} />
              {t.viewProjects}
            </motion.button>
            <motion.button
              onClick={() => scrollToSection('contact')}
              className={`px-8 py-4 border-2 ${currentTheme.accent.replace('text-', 'border-')} rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-opacity-10 transition-all`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={20} />
              {t.getInTouch}
            </motion.button>
          </motion.div>
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown size={32} className={currentTheme.accent} />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className={currentTheme.accent}>
              {t.aboutMe}
            </span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className={`text-3xl font-semibold mb-6 flex items-center gap-3 ${currentTheme.text}`}>
                <span className={`w-10 h-10 bg-gradient-to-r ${currentTheme.primary} rounded-full flex items-center justify-center`}>
                  <Code size={20} className="text-white" />
                </span>
                Hello, I'm Danang!
              </h3>
              <p className={`mb-6 leading-relaxed text-lg ${currentTheme.textSecondary}`}>
                {t.aboutText1}
              </p>
              <p className={`mb-8 leading-relaxed text-lg ${currentTheme.textSecondary}`}>
                {t.aboutText2}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: MapPin, text: t.location, value: "Bekasi, West Java" },
                  { icon: Phone, text: t.phone, value: "+62 851 8770 2133" },
                  { icon: Mail, text: t.email, value: "danangsatya15@gmail.com" },
                  { icon: Github, text: t.github, value: "@ghostzwy" }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className={`flex items-start space-x-3 p-3 ${currentTheme.cardBg} rounded-xl ${currentTheme.border}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <item.icon size={20} className={`${currentTheme.accent} mt-1 flex-shrink-0`} />
                    <div>
                      <div className="font-medium">{item.text}</div>
                      <div className={`text-sm ${currentTheme.textMuted}`}>{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className={`bg-slate-800/50 p-8 rounded-2xl ${currentTheme.border} relative overflow-hidden`}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${currentTheme.primary} opacity-20 rounded-full -translate-y-16 translate-x-16`}></div>
              <div className={`absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr ${currentTheme.primary} opacity-20 rounded-full translate-y-12 -translate-x-12`}></div>
              <h4 className={`text-2xl font-semibold mb-6 flex items-center gap-2 ${currentTheme.text}`}>
                <span className={`w-8 h-8 bg-gradient-to-r ${currentTheme.primary} rounded-full flex items-center justify-center`}>
                  <Server size={16} className="text-white" />
                </span>
                {t.education}
              </h4>
              <div className="space-y-8 relative">
                <div className={`absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b ${currentTheme.primary}`}></div>
                <motion.div 
                  className="relative pl-12 border-l-4 border-transparent"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <div className={`absolute -left-12 top-0 w-8 h-8 bg-gradient-to-r ${currentTheme.primary} rounded-full flex items-center justify-center`}>
                    <span className="text-white font-bold text-sm">2022</span>
                  </div>
                  <h5 className={`text-xl font-semibold ${currentTheme.accent}`}>{t.smk}</h5>
                  <p className={currentTheme.textMuted}>{t.smkDesc}</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 px-4 ${currentTheme.cardBg} relative`}>
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className={currentTheme.accent}>
              {t.mySkills}
            </span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className={`text-2xl font-semibold mb-8 flex items-center gap-3 ${currentTheme.text}`}>
                <span className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Code size={20} className="text-white" />
                </span>
                {t.programmingLanguages}
              </h3>
              <div className="space-y-6">
                {skills.slice(0, 4).map((skill, index) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className={`font-medium text-lg ${currentTheme.text}`}>{skill.name}</span>
                      <span className={`font-semibold ${currentTheme.accent}`}>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                      <motion.div
                        className={`h-4 rounded-full bg-gradient-to-r ${skill.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className={`text-2xl font-semibold mb-8 flex items-center gap-3 ${currentTheme.text}`}>
                <span className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <Server size={20} className="text-white" />
                </span>
                {t.frameworksDatabases}
              </h3>
              <div className="space-y-6">
                {skills.slice(4).map((skill, index) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className={`font-medium text-lg ${currentTheme.text}`}>{skill.name}</span>
                      <span className={`font-semibold ${currentTheme.accent}`}>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                      <motion.div
                        className={`h-4 rounded-full bg-gradient-to-r ${skill.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className={currentTheme.accent}>
              {t.myProjects}
            </span>
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`bg-slate-800/50 rounded-2xl overflow-hidden ${currentTheme.border} hover:${currentTheme.accent.replace('text-', 'border-')} transition-all duration-300 group cursor-pointer`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className={`text-xl font-semibold group-hover:${currentTheme.accent} transition-colors ${currentTheme.text}`}>{project.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      project.status === 'Completed' ? currentTheme.statusCompleted : currentTheme.statusProgress
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p className={`mb-4 text-sm ${currentTheme.textSecondary}`}>{project.shortDescription}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`px-2 py-1 bg-gradient-to-r ${currentTheme.primary} opacity-20 ${currentTheme.textSecondary} rounded text-xs ${currentTheme.border.replace('border-', 'border-')}`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className={`px-2 py-1 bg-slate-700/50 ${currentTheme.textMuted} rounded text-xs`}>
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {project.date}
                    </span>
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-4 ${currentTheme.cardBg} relative`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl font-bold mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className={currentTheme.accent}>
              {t.getInTouch}
            </span>
          </motion.h2>
          <motion.p 
            className={`text-xl ${currentTheme.textSecondary} mb-12 max-w-2xl mx-auto`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {t.contactText}
          </motion.p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Mail, title: t.email, value: "danangsatya15@gmail.com", desc: t.professionalInquiries },
              { icon: Phone, title: t.phone, value: "+62 851 8770 2133", desc: t.availableForCalls },
              { icon: Github, title: t.github, value: "@ghostzwy", desc: t.checkMyRepositories }
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`bg-slate-800/50 p-6 rounded-2xl ${currentTheme.border} hover:${currentTheme.accent.replace('text-', 'border-')} transition-all duration-300 group`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${currentTheme.primary} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <item.icon size={32} className="text-white" />
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${currentTheme.text}`}>{item.title}</h3>
                <p className={`font-medium mb-2 ${currentTheme.accent}`}>{item.value}</p>
                <p className={`text-sm ${currentTheme.textMuted}`}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 px-4 ${currentTheme.border.replace('border-', 'border-t-')}`}>
        <div className="max-w-6xl mx-auto text-center">
          <motion.p className={currentTheme.textMuted}>
            &copy; {new Date().getFullYear()} Danang Satya Pratama. All rights reserved.
          </motion.p>
          <motion.p className={`${currentTheme.textMuted} mt-2 text-sm`}>
            {t.craftedWith}
          </motion.p>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className={`bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto ${currentTheme.border}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <X size={24} className={currentTheme.text} />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedProject.status === 'Completed' ? currentTheme.statusCompleted : currentTheme.statusProgress
                  }`}>
                    {selectedProject.status}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className={`text-2xl font-bold ${currentTheme.text}`}>{selectedProject.title}</h3>
                  <div className="flex gap-2">
                    <a 
                      href={selectedProject.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                    >
                      <Github size={20} className={currentTheme.text} />
                    </a>
                    <a 
                      href={selectedProject.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`p-2 bg-gradient-to-r ${currentTheme.secondary} rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all`}
                    >
                      <ExternalLink size={20} className="text-white" />
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{selectedProject.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag size={16} />
                    <span>{selectedProject.technologies.join(', ')}</span>
                  </div>
                </div>
                <p className={`mb-6 ${currentTheme.textSecondary}`}>{selectedProject.description}</p>
                <h4 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${currentTheme.text}`}>
                  <Star size={18} className="text-yellow-400" />
                  Key Features
                </h4>
                <ul className="space-y-3 mb-8">
                  {selectedProject.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className={currentTheme.textSecondary}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href={selectedProject.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
                  >
                    <Github size={20} />
                    View Source Code
                  </a>
                  <a 
                    href={selectedProject.live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 py-3 bg-gradient-to-r ${currentTheme.secondary} hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all`}
                  >
                    <ArrowUpRight size={20} className="text-white" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;