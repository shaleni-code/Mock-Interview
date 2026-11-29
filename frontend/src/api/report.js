import api from "./axios";

export const getReport = (id) =>

    api.get(

        `/interview/report/${id}`

    );