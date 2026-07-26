import axios from 'axios';

// Base URL-ka backend-ka. Haddii URL-ku is bedelo (tusaale: environment kale
// ama port kale), waa halkan kaliya ee aad wax ka bedeli lahayd.
const axiosInstance = axios.create({
  baseURL: 'https://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;
