import { DashboardStats, DashboardData } from "@/types/dashboard"

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    // Mock data for now - will be replaced with actual Firebase calls
    return {
      totalEvents: 12,
      eventsTrend: 2,
      activeTraders: 45,
      tradersTrend: 5,
      pendingApplications: 8,
      applicationsTrend: 3,
      pendingMessages: 3,
      messagesTrend: 1
    }
  },

  async getDashboardData(): Promise<DashboardData> {
    try {
      console.log("Getting dashboard stats...")
      const stats = await this.getStats()
      console.log("Dashboard stats:", stats)

      // Mock recent events data
      const recentEvents = [
        {
          id: "1",
          title: "Spring Market",
          date: new Date(),
          status: "active"
        },
        {
          id: "2", 
          title: "Summer Festival",
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          status: "upcoming"
        }
      ]

      // Mock recent applications data
      const recentApplications = [
        {
          id: "1",
          businessName: "Artisan Crafts Co",
          date: new Date(),
          status: "pending"
        },
        {
          id: "2",
          businessName: "Handmade Pottery", 
          date: new Date(Date.now() - 24 * 60 * 60 * 1000),
          status: "approved"
        }
      ]

      return {
        stats,
        recentEvents,
        recentApplications
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      // Return empty data structure rather than throwing
      return {
        stats: {
          totalEvents: 0,
          eventsTrend: 0,
          activeTraders: 0,
          tradersTrend: 0,
          pendingApplications: 0, 
          applicationsTrend: 0,
          pendingMessages: 0,
          messagesTrend: 0
        },
        recentEvents: [],
        recentApplications: []
      }
    }
  },

  async getRecentActivity(): Promise<unknown[]> {
    // Mock recent activity data
    return [
      {
        id: "1",
        type: "event",
        title: "New event created",
        createdAt: new Date()
      },
      {
        id: "2", 
        type: "application",
        title: "New trader application",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      }
    ]
  },

  async debugApplications(): Promise<unknown> {
    // Mock debug data
    return {
      totalApplications: 8,
      withStatus: 8,
      withEventType: 5,
      withEvent: 3,
      sampleData: [
        {
          id: "1",
          fields: ["businessName", "applicationStatus", "eventType"],
          applicationStatus: "pending",
          eventType: "craft_mooket",
          event: "Spring Market",
          date: new Date(),
          createdAt: new Date()
        }
      ]
    }
  }
}

