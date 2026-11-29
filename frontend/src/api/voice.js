import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
});

export const analyzeVoice = (file) => {
  const formData = new FormData();

  formData.append("audio", file);

  return API.post(
    "/voice/analyze",
    formData
  );
};