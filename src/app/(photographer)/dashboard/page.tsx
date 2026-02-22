'use client'

import { useState } from 'react'

interface Project {
  id: string
  name: string
  customerName: string
  status: 'progress' | 'waiting' | 'completed'
  selectedCount: number
  totalCount: number
  daysLeft: number
  lastActivityTime: string
}

interface Activity {
  id: string
  customerName: string
  projectName: string
  action: string
  time: string
}

const PROJECTS: Project[] = [
  {
    id: '1',
    name: '김수진 커플 촬영',
    customerName: '김수진',
    status: 'progress',
    selectedCount: 142,
    totalCount: 200,
    daysLeft: 18,
    lastActivityTime: '2분 전',
  },
  {
    id: '2',
    name: '이순신 가족 촬영',
    customerName: '이순신',
    status: 'waiting',
    selectedCount: 0,
    totalCount: 250,
    daysLeft: 14,
    lastActivityTime: '1시간 전',
  },
  {
    id: '3',
    name: '박영희 프로필 촬영',
    customerName: '박영희',
    status: 'completed',
    selectedCount: 50,
    totalCount: 50,
    daysLeft: 0,
    lastActivityTime: '3시간 전',
  },
  {
    id: '4',
    name: '최수진 웨딩 촬영',
    customerName: '최수진',
    status: 'progress',
    selectedCount: 180,
    totalCount: 200,
    daysLeft: 3,
    lastActivityTime: '1일 전',
  },
]

const ACTIVITIES: Activity[] = [
  { id: '1', customerName: '김수진', projectName: '김수진 커플 촬영', action: '142/200 선택 완료', time: '2분 전' },
  { id: '2', customerName: '이순신', projectName: '이순신 가족 촬영', action: '프로젝트 생성', time: '1시간 전' },
  { id: '3', customerName: '박영희', projectName: '박영희 프로필 촬영', action: '보정 완료', time: '3시간 전' },
  { id: '4', customerName: '최수진', projectName: '최수진 웨딩 촬영', action: '최종 확정', time: '1일 전' },
  { id: '5', customerName: '김민준', projectName: '김민준 가족 촬영', action: '사진 업로드 완료', time: '2일 전' },
]

export default function DashboardPage() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'progress' | 'waiting' | 'completed'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedActivitySection, setExpandedActivitySection] = useState<'today' | 'yesterday' | 'week' | null>('today')

  // 필터링된 프로젝트
  const filteredProjects = PROJECTS.filter(p => {
    const statusMatch = filterStatus === 'all' || p.status === filterStatus
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.customerName.toLowerCase().includes(searchQuery.toLowerCase())
    return statusMatch && searchMatch
  })

  // 통계
  const stats = {
    progress: PROJECTS.filter(p => p.status === 'progress').length,
    waiting: PROJECTS.filter(p => p.status === 'waiting').length,
    completed: PROJECTS.filter(p => p.status === 'completed').length,
    totalCustomers: 36,
  }

  // 긴급 프로젝트
  const urgentProject = PROJECTS.find(p => p.daysLeft <= 3 && p.status !== 'completed')

  // 활동 분류
  const todayActivities = ACTIVITIES.filter(a => a.time.includes('분') || a.time.includes('시간'))
  const yesterdayActivities = ACTIVITIES.filter(a => a.time.includes('1일'))
  const weekActivities = ACTIVITIES.filter(a => a.time.includes('2일'))

  const getProgressPercent = (selected: number, total: number) => Math.round((selected / total) * 100)

  const getStatusColor = (status: string, daysLeft: number) => {
    if (status === 'completed') return 'bg-neutral-200 text-neutral-900 border border-neutral-400'
    if (status === 'waiting') return 'bg-neutral-100 text-neutral-700 border border-neutral-400'
    if (daysLeft <= 3) return 'bg-red-50 text-red-900 border border-red-200'
    return 'bg-primary-100 text-primary-900 border border-primary-300'
  }

  const getStatusText = (status: string, daysLeft: number) => {
    if (status === 'completed') return '✓ 완료'
    if (status === 'waiting') return '⊙ 업로드 중'
    if (daysLeft <= 3) return '! 기한 임박'
    return '∘ 진행 중'
  }

  const getProgressBarColor = (status: string, daysLeft: number) => {
    if (status === 'completed') return 'bg-primary-600'
    if (status === 'waiting') return 'bg-neutral-400'
    if (daysLeft <= 3) return 'bg-red-600'
    return 'bg-primary-700'
  }

  return (
    <div className="space-y-8">
      {/* 긴급 알림 배너 */}
      {urgentProject && (
        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg sticky top-0 z-20">
          <div className="flex justify-between items-start gap-4">
            <div>
              <p className="font-semibold text-red-900 text-sm">기한 {urgentProject.daysLeft}일 남음</p>
              <p className="text-xs text-red-800 mt-1">
                {urgentProject.name} • {urgentProject.selectedCount}/{urgentProject.totalCount}
              </p>
            </div>
            <button className="px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-900 transition-colors text-xs font-medium whitespace-nowrap">
              관리하기
            </button>
          </div>
        </div>
      )}

      {/* 페이지 헤더 */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-primary-900">대시보드</h2>
        <button className="px-6 py-2.5 bg-primary-700 text-white rounded-lg hover:bg-primary-900 transition-colors font-medium text-sm">
          + 새 프로젝트
        </button>
      </div>

      {/* 통계 카드 - 4개 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-neutral-300 rounded-lg p-6 hover:border-accent-gold hover:shadow-md transition-all">
          <p className="text-neutral-600 text-xs font-semibold uppercase mb-2">진행 중</p>
          <p className="text-4xl font-bold text-primary-900 mb-2">{stats.progress}</p>
          <p className="text-xs text-neutral-500">▲ +1 from last week</p>
        </div>
        <div className="bg-white border border-neutral-300 rounded-lg p-6 hover:border-accent-gold hover:shadow-md transition-all">
          <p className="text-neutral-600 text-xs font-semibold uppercase mb-2">대기 중</p>
          <p className="text-4xl font-bold text-primary-900 mb-2">{stats.waiting}</p>
          <p className="text-xs text-neutral-500">▼ -0 from last week</p>
        </div>
        <div className="bg-white border border-neutral-300 rounded-lg p-6 hover:border-accent-gold hover:shadow-md transition-all">
          <p className="text-neutral-600 text-xs font-semibold uppercase mb-2">완료됨</p>
          <p className="text-4xl font-bold text-primary-900 mb-2">{stats.completed}</p>
          <p className="text-xs text-neutral-500">▲ +1 from last week</p>
        </div>
        <div className="bg-white border border-neutral-300 rounded-lg p-6 hover:border-accent-gold hover:shadow-md transition-all">
          <p className="text-neutral-600 text-xs font-semibold uppercase mb-2">총 고객</p>
          <p className="text-4xl font-bold text-primary-900 mb-2">{stats.totalCustomers}</p>
          <p className="text-xs text-neutral-500">▲ +3 from last week</p>
        </div>
      </div>

      {/* 필터 & 검색 */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          {(['all', 'progress', 'waiting', 'completed'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                filterStatus === status
                  ? 'bg-primary-700 text-white'
                  : 'bg-white text-neutral-700 border border-neutral-300 hover:border-primary-700'
              }`}
            >
              {status === 'all' && '모두'}
              {status === 'progress' && '진행 중'}
              {status === 'waiting' && '대기 중'}
              {status === 'completed' && '완료됨'}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="프로젝트 또는 고객명 검색..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-700/10 text-sm"
        />
      </div>

      {/* 메인 콘텐츠 - 프로젝트 + 활동 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 프로젝트 목록 (좌측 70%) */}
        <div className="lg:col-span-2 space-y-4">
          {filteredProjects.length === 0 ? (
            <div className="bg-white border border-neutral-300 rounded-lg p-16 text-center">
              <p className="text-5xl mb-4">📸</p>
              <p className="text-lg font-semibold text-primary-900 mb-2">프로젝트가 없습니다</p>
              <p className="text-sm text-neutral-600 mb-6">새 프로젝트를 만들어 시작해보세요.</p>
              <button className="px-6 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-900 transition-colors font-medium text-sm">
                + 새 프로젝트
              </button>
            </div>
          ) : (
            filteredProjects.map(project => {
              const percent = getProgressPercent(project.selectedCount, project.totalCount)
              return (
                <div
                  key={project.id}
                  className="bg-white border border-neutral-300 rounded-lg p-6 hover:shadow-md hover:border-accent-gold transition-all group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-primary-900 group-hover:text-primary-700 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-xs text-neutral-600 mt-1">고객: {project.customerName}</p>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400 hover:text-primary-900 text-lg">
                      ⋮
                    </button>
                  </div>

                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status, project.daysLeft)}`}>
                      {getStatusText(project.status, project.daysLeft)}
                    </span>
                    <span className="text-xs text-neutral-500">{project.lastActivityTime}</span>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-neutral-900">
                        선택: {project.selectedCount}/{project.totalCount}
                      </span>
                      <span className="text-sm font-medium text-neutral-600">{percent}%</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-300 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getProgressBarColor(project.status, project.daysLeft)} transition-all`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-neutral-300">
                    <span className="text-xs text-neutral-600">
                      {project.status === 'completed' ? '완료됨' : `기한: ${project.daysLeft}일`}
                    </span>
                    <div className="space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="px-3 py-1 text-xs font-medium bg-primary-100 text-primary-900 rounded hover:bg-primary-200 transition-colors">
                        관리
                      </button>
                      <button className="px-3 py-1 text-xs font-medium bg-neutral-200 text-neutral-900 rounded hover:bg-neutral-300 transition-colors">
                        보기
                      </button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* 최근 활동 (우측 30%) */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-neutral-300 rounded-lg p-6 sticky top-24">
            <h3 className="text-base font-semibold text-primary-900 mb-4">최근 활동</h3>

            {/* 활동 섹션들 */}
            <div className="space-y-3">
              {/* 오늘 */}
              {todayActivities.length > 0 && (
                <div>
                  <button
                    onClick={() => setExpandedActivitySection(expandedActivitySection === 'today' ? null : 'today')}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 rounded transition-colors"
                  >
                    <span className="text-neutral-600">{expandedActivitySection === 'today' ? '▼' : '▶'}</span>
                    <span>오늘 ({todayActivities.length})</span>
                  </button>
                  {expandedActivitySection === 'today' && (
                    <div className="space-y-2 pl-4 mt-2">
                      {todayActivities.slice(0, 3).map(activity => (
                        <div key={activity.id} className="pb-2 border-b border-neutral-200 hover:bg-neutral-50 p-2 rounded transition-colors last:border-b-0 cursor-pointer">
                          <p className="font-medium text-xs text-primary-900 hover:text-primary-700">{activity.customerName}</p>
                          <p className="text-xs text-neutral-600 truncate mt-0.5">{activity.projectName}</p>
                          <p className="text-xs text-neutral-700 mt-1">&quot;{activity.action}&quot;</p>
                          <p className="text-xs text-neutral-500 mt-0.5">{activity.time}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 어제 */}
              {yesterdayActivities.length > 0 && (
                <div>
                  <button
                    onClick={() => setExpandedActivitySection(expandedActivitySection === 'yesterday' ? null : 'yesterday')}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 rounded transition-colors"
                  >
                    <span className="text-neutral-600">{expandedActivitySection === 'yesterday' ? '▼' : '▶'}</span>
                    <span>어제 ({yesterdayActivities.length})</span>
                  </button>
                  {expandedActivitySection === 'yesterday' && (
                    <div className="space-y-2 pl-4 mt-2">
                      {yesterdayActivities.slice(0, 3).map(activity => (
                        <div key={activity.id} className="pb-2 border-b border-neutral-200 hover:bg-neutral-50 p-2 rounded transition-colors last:border-b-0 cursor-pointer">
                          <p className="font-medium text-xs text-primary-900 hover:text-primary-700">{activity.customerName}</p>
                          <p className="text-xs text-neutral-600 truncate mt-0.5">{activity.projectName}</p>
                          <p className="text-xs text-neutral-700 mt-1">&quot;{activity.action}&quot;</p>
                          <p className="text-xs text-neutral-500 mt-0.5">{activity.time}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 이번주 */}
              {weekActivities.length > 0 && (
                <div>
                  <button
                    onClick={() => setExpandedActivitySection(expandedActivitySection === 'week' ? null : 'week')}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 rounded transition-colors"
                  >
                    <span className="text-neutral-600">{expandedActivitySection === 'week' ? '▼' : '▶'}</span>
                    <span>이번주 ({weekActivities.length})</span>
                  </button>
                  {expandedActivitySection === 'week' && (
                    <div className="space-y-2 pl-4 mt-2">
                      {weekActivities.slice(0, 3).map(activity => (
                        <div key={activity.id} className="pb-2 border-b border-neutral-200 hover:bg-neutral-50 p-2 rounded transition-colors last:border-b-0 cursor-pointer">
                          <p className="font-medium text-xs text-primary-900 hover:text-primary-700">{activity.customerName}</p>
                          <p className="text-xs text-neutral-600 truncate mt-0.5">{activity.projectName}</p>
                          <p className="text-xs text-neutral-700 mt-1">&quot;{activity.action}&quot;</p>
                          <p className="text-xs text-neutral-500 mt-0.5">{activity.time}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 더보기 */}
              <button className="w-full mt-4 px-3 py-2 text-xs font-semibold text-accent-gold hover:text-primary-900 transition-colors">
                + 더보기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
