export interface DashboardStats {
  totalEvents: number
  eventsTrend: number
  activeTraders: number
  tradersTrend: number
  pendingApplications: number
  applicationsTrend: number
  pendingMessages: number
  messagesTrend: number
}

export interface DashboardData {
  stats: DashboardStats
  recentEvents: {
    id: string
    title: string
    date: Date
    status: string
  }[]
  recentApplications: {
    id: string
    businessName: string
    date: Date
    status: string
  }[]
}

