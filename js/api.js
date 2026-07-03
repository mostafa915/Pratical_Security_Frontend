const API_BASE_URL = "https://localhost:7163/api";

const ApiService = {
  async call(controller, action, payload) {
    try {
      const response = await fetch(`${API_BASE_URL}/${controller}/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Server Error: ${response.status}`
        );
      }

      // Backend typically returns the string directly or wrapped in { result: "..." }
      // Adapt this based on your exact C# return type
      const data = await response.json();
      return typeof data === "object" ? data.result || data.text || data : data;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },
};
