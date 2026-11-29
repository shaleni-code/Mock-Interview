import api from "./axios";

export const downloadPDF = (id) =>

    api.get(

        `/interview/pdf/${id}`,

        {

            responseType:"blob"

        }

    );