import api from "./axios";

export const saveAnalytics = (data) => {

    return api.post(

        "/interview/analytics",

        data

    );

};