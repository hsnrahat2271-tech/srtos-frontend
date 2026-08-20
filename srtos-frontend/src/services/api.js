const API_BASE = (process.env.REACT_APP_API_BASE_URL || "http://127.0.0.1:4173").replace(/\/$/, "");

export const apiClient = {
  getAuthHeaders(extra = {}) {
    const token = localStorage.getItem("token");
    return { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...extra };
  },
  async makeRequest(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers: this.getAuthHeaders(options.headers || {})
      });
      let data = {};
      try { data = await response.json(); } catch { data = {}; }
      if (response.status === 401 && !endpoint.startsWith("/api/auth/")) {
        localStorage.removeItem("token");
        window.dispatchEvent(new Event("srtos-auth-expired"));
      }
      if (!response.ok) return { success: false, status: response.status, error: data.error || data.message || `Request failed (${response.status})`, ...data };
      return data;
    } catch (error) {
      return { success: false, status: 0, error: error.message || "Backend connection failed" };
    }
  },
  register(email,password,firstName,lastName){return this.makeRequest("/api/auth/register",{method:"POST",body:JSON.stringify({email,password,firstName,lastName})});},
  login(email,password){return this.makeRequest("/api/auth/login",{method:"POST",body:JSON.stringify({email,password})});},
  getProfile(){return this.makeRequest("/api/profile");},
  updateProfile(data){return this.makeRequest("/api/profile",{method:"PUT",body:JSON.stringify(data)});},
  getSavedRoutes(){return this.makeRequest("/api/routes");},
  getFavoriteRoutes(){return this.makeRequest("/api/routes/favorites");},
  getRecentRoutes(){return this.makeRequest("/api/routes/recent");},
  getFrequentRoutes(){return this.makeRequest("/api/routes/frequent");},
  saveRoute(routeName,fromLocation,toLocation,routeData={},coordinates={}){return this.makeRequest("/api/routes/save",{method:"POST",body:JSON.stringify({routeName,fromLocation,toLocation,routeData,coordinates})});},
  updateSavedRoute(routeId,data){return this.makeRequest(`/api/routes/${routeId}`,{method:"PUT",body:JSON.stringify(data)});},
  markRouteUsed(routeId){return this.makeRequest(`/api/routes/${routeId}/use`,{method:"POST"});},
  deleteSavedRoute(routeId){return this.makeRequest(`/api/routes/${routeId}`,{method:"DELETE"});},
  getAlertPreferences(){return this.makeRequest("/api/alerts/preferences");},
  updateAlertPreferences(preferences){return this.makeRequest("/api/alerts/preferences",{method:"PUT",body:JSON.stringify(preferences)});},
  getAlerts(){return this.makeRequest("/api/alerts");},
  getAlertSummary(){return this.makeRequest("/api/alerts/summary");},
  markAllAlertsRead(){return this.makeRequest("/api/alerts/read-all",{method:"PUT"});},
  markAlertRead(id){return this.makeRequest(`/api/alerts/${id}/read`,{method:"PUT"});},
  deleteAlert(id){return this.makeRequest(`/api/alerts/${id}`,{method:"DELETE"});},
  health(){return this.makeRequest("/api/health");}
};
