"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Users,
  Award,
  Clock,
  Star,
  Menu,
  X,
  CheckCircle,
  MessageCircle,
  Globe,
  TrendingUp,
} from "lucide-react";

export default function EnglishCourseWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      id: 1,
      title: "English for Beginners",
      level: "Beginner",
      duration: "3 Bulan",
      students: "2,500+",
      price: "Rp 1,500,000",
      rating: 4.9,
      description: "Mulai dari dasar dengan materi yang mudah dipahami",
      features: [
        "Vocabulary Building",
        "Basic Grammar",
        "Simple Conversation",
        "Pronunciation Practice",
      ],
    },
    {
      id: 2,
      title: "Intermediate English",
      level: "Intermediate",
      duration: "4 Bulan",
      students: "1,800+",
      price: "Rp 2,000,000",
      rating: 4.8,
      description: "Tingkatkan kemampuan berbicara dan menulis Anda",
      features: [
        "Advanced Grammar",
        "Writing Skills",
        "Public Speaking",
        "Business English Basics",
      ],
    },
    {
      id: 3,
      title: "Advanced English",
      level: "Advanced",
      duration: "5 Bulan",
      students: "1,200+",
      price: "Rp 2,500,000",
      rating: 4.9,
      description: "Kuasai bahasa Inggris seperti native speaker",
      features: [
        "Complex Grammar",
        "Academic Writing",
        "Debate & Discussion",
        "IELTS/TOEFL Prep",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Andi Pratama",
      role: "Software Engineer",
      image: "AP",
      text: "Kursus di sini benar-benar mengubah karir saya. Sekarang saya bisa berkomunikasi dengan klien internasional dengan percaya diri!",
      rating: 5,
    },
    {
      name: "Siti Nurhaliza",
      role: "Mahasiswa",
      image: "SN",
      text: "Pengajarnya sangat sabar dan metode belajarnya fun. Dalam 3 bulan, kemampuan speaking saya meningkat drastis!",
      rating: 5,
    },
    {
      name: "Budi Santoso",
      role: "Entrepreneur",
      image: "BS",
      text: "Investasi terbaik untuk bisnis saya. Sekarang saya bisa negosiasi langsung dengan partner dari luar negeri.",
      rating: 5,
    },
  ];

  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Kelas Kecil",
      description:
        "Maksimal 8 siswa per kelas untuk pembelajaran yang lebih personal",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Native Speaker",
      description:
        "Belajar langsung dari pengajar native speaker berpengalaman",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Fleksibel",
      description: "Jadwal kelas yang bisa disesuaikan dengan kesibukan Anda",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Sertifikat",
      description: "Dapatkan sertifikat resmi setelah menyelesaikan kursus",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                EnglishPro
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Beranda
              </a>
              <a
                href="#courses"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Kursus
              </a>
              <a
                href="#features"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Keunggulan
              </a>
              <a
                href="#testimonials"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Testimoni
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Kontak
              </a>
            </div>

            <div className="hidden md:block">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transform hover:scale-105 transition">
                Daftar Sekarang
              </button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a
                href="#home"
                className="block text-gray-700 hover:text-blue-600"
              >
                Beranda
              </a>
              <a
                href="#courses"
                className="block text-gray-700 hover:text-blue-600"
              >
                Kursus
              </a>
              <a
                href="#features"
                className="block text-gray-700 hover:text-blue-600"
              >
                Keunggulan
              </a>
              <a
                href="#testimonials"
                className="block text-gray-700 hover:text-blue-600"
              >
                Testimoni
              </a>
              <a
                href="#contact"
                className="block text-gray-700 hover:text-blue-600"
              >
                Kontak
              </a>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full">
                Daftar Sekarang
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                🎉 Promo Spesial: Diskon 30% untuk pendaftar baru!
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Kuasai Bahasa Inggris dengan
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {" "}
                  Percaya Diri
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Belajar bahasa Inggris dengan metode interaktif, pengajar
                berpengalaman, dan materi berkualitas internasional.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition">
                  Mulai Belajar Gratis
                </button>
                <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition">
                  Lihat Demo Kelas
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">5,500+</div>
                  <div className="text-gray-600">Siswa Aktif</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">98%</div>
                  <div className="text-gray-600">Kepuasan</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">4.9⭐</div>
                  <div className="text-gray-600">Rating</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition duration-300">
                <div className="bg-white rounded-2xl p-6 transform -rotate-3 hover:rotate-0 transition duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                    alt="Students learning"
                    className="w-full h-80 object-cover rounded-xl"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-6 h-6 text-green-500" />
                      <div>
                        <div className="text-sm text-gray-600">
                          Progress Rate
                        </div>
                        <div className="text-xl font-bold text-gray-900">
                          +40%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-xl text-gray-600">
              Keunggulan yang membuat pembelajaran lebih efektif
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Program Kursus Kami
            </h2>
            <p className="text-xl text-gray-600">
              Pilih program yang sesuai dengan level dan kebutuhan Anda
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                  <div className="text-sm font-semibold mb-2">
                    {course.level}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {course.duration}
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {course.students}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl font-bold text-gray-900">
                      {course.price}
                    </div>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-5 h-5 fill-current" />
                      <span className="ml-1 font-semibold">
                        {course.rating}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  <div className="space-y-2 mb-6">
                    {course.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center text-gray-700"
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedCourse(course)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition"
                  >
                    Daftar Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-xl text-gray-600">
              Testimoni dari siswa yang telah merasakan transformasi
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 hover:shadow-xl transition"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-500 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold mr-3">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Siap Memulai Perjalanan Anda?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Daftar sekarang dan dapatkan akses ke kelas trial gratis!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition">
              Daftar Gratis
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="w-8 h-8 text-blue-400" />
                <span className="text-2xl font-bold">EnglishPro</span>
              </div>
              <p className="text-gray-400">
                Tempat terbaik untuk belajar bahasa Inggris dengan percaya diri.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Program</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Beginner
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Intermediate
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Advanced
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Business English
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Pengajar
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Karir
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📧 info@englishpro.com</li>
                <li>📞 +62 812-3456-7890</li>
                <li>📍 Jakarta, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 EnglishPro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Course Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {selectedCourse.title}
            </h3>
            <p className="text-gray-600 mb-6">
              Lengkapi formulir pendaftaran dan tim kami akan menghubungi Anda
              dalam 24 jam.
            </p>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nama Lengkap"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="tel"
                placeholder="Nomor Telepon"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition">
                Kirim Pendaftaran
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
