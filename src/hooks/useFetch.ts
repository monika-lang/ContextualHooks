import { useState } from "react"

type FetchData = {
    data?: unknown,
    success: boolean,
    error?: string
}

const useFetch = (url?:string) => {

    const fetchMethod = async (url:string):Promise<FetchData> => {
        const response = await fetch(url);
        const json = await response.json();
        if (!response.ok) {
            return {error: `ERROR: ${json.message}`, success: false};
        }
        return {data:json, success:true};
    }

    if (url) {
        fetchMethod(url);
    }

    return fetchMethod;
}

export default useFetch;