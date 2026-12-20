// Analytics utility for tracking social shares and interactions
// This logs events locally and can be extended to send to analytics services

interface AnalyticsEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
  timestamp: string;
}

const STORAGE_KEY = 'site_analytics_events';

export const trackEvent = (
  category: string,
  action: string,
  label?: string,
  value?: number
) => {
  const event: AnalyticsEvent = {
    event: `${category}_${action}`,
    category,
    action,
    label,
    value,
    timestamp: new Date().toISOString(),
  };

  // Log to console in development
  console.log('[Analytics]', event);

  // Store in localStorage for persistence
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const events: AnalyticsEvent[] = stored ? JSON.parse(stored) : [];
    events.push(event);
    // Keep only last 100 events
    const trimmed = events.slice(-100);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch (e) {
    console.error('Failed to store analytics event:', e);
  }

  // If Google Analytics is available, send event
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Convenience functions for common events
export const trackSocialShare = (platform: string, contentTitle?: string) => {
  trackEvent('social_share', platform, contentTitle);
};

export const trackWhatsAppClick = (source: string) => {
  trackEvent('whatsapp', 'click', source);
};

export const trackOutboundLink = (url: string, label?: string) => {
  trackEvent('outbound_link', 'click', label || url);
};

// Get stored analytics events (for admin dashboard)
export const getStoredEvents = (): AnalyticsEvent[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Clear stored events
export const clearStoredEvents = () => {
  localStorage.removeItem(STORAGE_KEY);
};
