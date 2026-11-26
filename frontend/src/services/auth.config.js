const BASE_HOST = (process.env.REACT_APP_API_URL || "http://localhost:8080").replace(/\/$/, "");
const API_BASE_URL = `${BASE_HOST}/mywallet`;

export default API_BASE_URL;