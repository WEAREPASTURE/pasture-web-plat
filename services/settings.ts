import { getFirebaseDb } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export interface SiteSettings {
  showComingSoon: boolean;
  maintenance: {
    enabled: boolean;
    message: string;
  };
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  socialLinks: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export class SettingsService {
  private db = getFirebaseDb();
  private settingsCollection = 'settings';
  private siteSettingsDoc = 'site';

  /**
   * Get site settings
   * @returns Promise<SiteSettings>
   */
  public async getSiteSettings(): Promise<SiteSettings> {
    try {
      // For now, use localStorage until Firebase is fully set up
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('pasture-site-settings');
        if (stored) {
          return JSON.parse(stored);
        }
      }
      
      // Return default settings if no stored settings
      const defaultSettings = this.getDefaultSettings();
      
      // Store default settings in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('pasture-site-settings', JSON.stringify(defaultSettings));
      }
      
      return defaultSettings;
    } catch (error) {
      console.error('Error fetching site settings:', error);
      return this.getDefaultSettings();
    }
  }

  /**
   * Update site settings
   * @param settings Partial settings to update
   * @param userId The ID of the user making the update
   * @returns Promise<void>
   */
  public async updateSiteSettings(settings: Partial<SiteSettings>, userId: string): Promise<void> {
    try {
      const currentSettings = await this.getSiteSettings();
      
      const updatedSettings = {
        ...currentSettings,
        ...settings,
        updatedAt: new Date().toISOString(),
        updatedBy: userId
      };
      
      // Store in localStorage for now
      if (typeof window !== 'undefined') {
        localStorage.setItem('pasture-site-settings', JSON.stringify(updatedSettings));
        
        // Also update the coming soon setting separately for easier access
        if (settings.showComingSoon !== undefined) {
          localStorage.setItem('pasture-coming-soon', JSON.stringify(settings.showComingSoon));
        }
      }
    } catch (error) {
      console.error('Error updating site settings:', error);
      throw error;
    }
  }

  /**
   * Toggle Coming Soon mode
   * @param show Whether to show or hide the Coming Soon page
   * @param userId The ID of the user making the update
   * @returns Promise<void>
   */
  public async toggleComingSoon(show: boolean, userId: string): Promise<void> {
    return this.updateSiteSettings({ showComingSoon: show }, userId);
  }

  /**
   * Toggle maintenance mode
   * @param enabled Whether to enable or disable maintenance mode
   * @param message Maintenance message
   * @param userId The ID of the user making the update
   * @returns Promise<void>
   */
  public async toggleMaintenance(enabled: boolean, message: string, userId: string): Promise<void> {
    return this.updateSiteSettings({
      maintenance: {
        enabled,
        message
      }
    }, userId);
  }

  /**
   * Get default site settings
   * @returns SiteSettings
   */
  private getDefaultSettings(): SiteSettings {
    return {
      showComingSoon: true,
      maintenance: {
        enabled: false,
        message: 'We are currently performing maintenance. Please check back later.'
      },
      siteName: 'Pasture Marketplace',
      siteDescription: 'Your local marketplace for fresh produce and artisanal goods',
      contactEmail: 'hello@pasture.com',
      socialLinks: {}
    };
  }
}

export const settingsService = new SettingsService();
