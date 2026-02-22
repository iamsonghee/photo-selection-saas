'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function PhotographerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-neutral-50">
      {/* 사이드바 - 고정 위치 */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-neutral-300 fixed left-0 top-0 h-screen z-40 transition-all duration-300 flex flex-col`}
      >
        {/* 로고 영역 */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-neutral-300 flex-shrink-0">
          {sidebarOpen ? (
            <span className="text-sm font-bold text-primary-900">Photo</span>
          ) : (
            <span className="text-center w-full">📷</span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-neutral-100 rounded text-primary-700 text-xs"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        {/* 메뉴 */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-primary-50 text-primary-900 font-medium text-sm"
          >
            <span className="text-lg flex-shrink-0">🏠</span>
            {sidebarOpen && <span>대시보드</span>}
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-neutral-100 text-neutral-700 text-sm"
          >
            <span className="text-lg flex-shrink-0">📁</span>
            {sidebarOpen && <span>프로젝트</span>}
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-neutral-100 text-neutral-700 text-sm"
          >
            <span className="text-lg flex-shrink-0">👥</span>
            {sidebarOpen && <span>고객 관리</span>}
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-neutral-100 text-neutral-700 text-sm"
          >
            <span className="text-lg flex-shrink-0">⚙️</span>
            {sidebarOpen && <span>설정</span>}
          </Link>
        </nav>

        {/* 프로필 */}
        <div className="px-2 py-4 border-t border-neutral-300 flex-shrink-0">
          <button className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg hover:bg-neutral-100 text-sm">
            <span className="text-lg flex-shrink-0">👤</span>
            {sidebarOpen && <span className="font-medium text-neutral-900">프로필</span>}
          </button>
        </div>
      </aside>

      {/* 메인 콘텐츠 영역 */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} flex-1 flex flex-col transition-all duration-300`}>
        {/* 헤더 */}
        <header className="h-16 bg-white border-b border-neutral-300 px-8 flex items-center justify-between sticky top-0 z-30">
          <h1 className="text-lg font-semibold text-primary-900">Photo Selection</h1>
          <button className="text-neutral-700 hover:text-primary-900 font-medium text-sm">
            로그아웃
          </button>
        </header>

        {/* 스크롤 가능한 콘텐츠 영역 */}
        <main className="flex-1 overflow-y-auto">
          <div className="w-full px-8 py-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
