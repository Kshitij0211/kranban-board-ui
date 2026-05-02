import axios from "axios"
import { GET_USER, LOGIN, REGISTER, UPDATE_USER } from "./apiConstants"

export const Login = async (data: any) => {
    return await axios.post(LOGIN, data)
}

export const Register = async (data: any) => {
    return await axios.post(REGISTER, data)
}

export const UpdateUser = async (data: any, token: string) => {
    return await axios.patch(UPDATE_USER, data, {
        headers: {
            "auth": `Bearer ${token}`,
        },
    })
}

export const GetUser = async (token: string) => {
    return await axios.get(GET_USER, {
        headers: {
            "auth": `Bearer ${token}`,
        },
    })
}