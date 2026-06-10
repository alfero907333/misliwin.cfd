// src/utils/api.js

export const API_BASE_URL = import.meta.env.API || import.meta.env.PUBLIC_API_URL || "https://streamed.pk";

export const ENDPOINTS = {
  SPORTS: `${API_BASE_URL}/api/sports`,
  MATCHES_ALL: `${API_BASE_URL}/api/matches/all`,
  MATCHES_TODAY: `${API_BASE_URL}/api/matches/all-today`,
  MATCHES_LIVE: `${API_BASE_URL}/api/matches/live`,
  MATCHES_POPULAR: `${API_BASE_URL}/api/matches/all/popular`,
  STREAM: (source, id) => `${API_BASE_URL}/api/stream/${source}/${id}`,
  BADGE: (id) => `${API_BASE_URL}/api/images/badge/${id}.webp`,
  POSTER: (badge1, badge2) => `${API_BASE_URL}/api/images/poster/${badge1}/${badge2}.webp`,
  PROXY: (poster) => `${API_BASE_URL}/api/images/proxy/${poster}.webp`,
};

export const fetchSports = async () => {
  try {
    const res = await fetch(ENDPOINTS.SPORTS);
    return res.ok ? await res.json() : [];
  } catch (error) {
    console.error("Error fetching sports:", error);
    return [];
  }
};

export const fetchMatches = async (type = 'all') => {
  try {
    let url = ENDPOINTS.MATCHES_ALL;
    if (type === 'today') url = ENDPOINTS.MATCHES_TODAY;
    if (type === 'live') url = ENDPOINTS.MATCHES_LIVE;
    
    const res = await fetch(url);
    return res.ok ? await res.json() : [];
  } catch (error) {
    console.error(`Error fetching ${type} matches:`, error);
    return [];
  }
};

export const fetchStreams = async (source, id) => {
  try {
    const res = await fetch(ENDPOINTS.STREAM(source, id));
    return res.ok ? await res.json() : [];
  } catch (error) {
    console.error(`Error fetching streams for ${source}/${id}:`, error);
    return [];
  }
};
