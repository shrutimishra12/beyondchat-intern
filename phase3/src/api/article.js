import axios from "axios";

const API_URL = process.env.REACT_APP_LARAVEL_API;

export const fetchArticles = async () => {
    const res = await axios.get(`${API_URL}/articles`);
    return res.data;
};
