import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AxiosResponse } from "axios";
import { UserApi } from "../../../http/api/user.api";
import { storeTokens } from "../../../utils/auth/storeTokens";
import { LoginReq, LoginRes } from "../../../types/api/user.api.types";
import { ResponseStates } from "../../../types/common.types";
import { checkIsValid } from "../../../utils/auth/checkToken";

type LoginSliceType = {
    access_token: string
    token: {
        valid: boolean,
        checking: boolean
    },
    data: {
        phone: string
        password: string
    }
} & ResponseStates

const initialState: LoginSliceType = {
    access_token: "",
    token: {
        checking: true,
        valid: false
    },
    success: null,
    loading: false,
    error: "",
    data: {
        phone: "+7",
        password: ""
    }
}
export const checkToken = createAsyncThunk(
    'login/token-check',
    async (_, { dispatch }) => {
        const isValidToken = await checkIsValid()

        if (!isValidToken) {
            throw isValidToken
        }
        return new Promise<boolean>((res, rej) => {
            res(isValidToken)
        })

    }
)

export const sendLogin = createAsyncThunk(
    'login/get',
    async (req: LoginReq, { dispatch }) => {
        // console.log(req);
        // const res: AxiosResponse<LoginRes> = await UserApi.Login(req)

        // console.log(res);
        // if (!res.data) {
        //     throw new Error("Ошибка сервера!")
        // }
        // if (res.status === 401) {
        //     throw new Error("Неверный код!")
        // }

        // await storeTokens({ refresh: res.data.refresh, access: res.data.access })


        // return res.data
        return new Promise<LoginRes>((res, rej) => {
            setTimeout(() => {
                res({
                    access: "access_token",
                    refresh: "refresh_token"
                })
            }, 1000)
        })

    }
)

export const LoginSlice = createSlice({
    name: "login",
    initialState,
    reducers: {
        handleLoginForm: (state, action: PayloadAction<{ key: keyof typeof initialState.data, val: string }>) => {
            if (state.error) {
                state.error = ""
            }
            state.data[action.payload.key] = action.payload.val
        },
        resetLoginForm: (state) => {
            state.success = initialState.success
            state.error = initialState.error
            state.data = initialState.data
        },

    },
    extraReducers: (builder) => {
        //CHECK TOKEN IS VALID
        builder.addCase(checkToken.pending, (state, action) => {
            state.token.checking = true
        })
        builder.addCase(checkToken.fulfilled, (state, action) => {
            state.token.checking = false
            state.token.valid = action.payload

        })
        builder.addCase(checkToken.rejected, (state, action) => {
            state.token.valid = false
            state.token.checking = false
        })
        //LOGIN
        builder.addCase(sendLogin.pending, (state, action) => {
            state.loading = true
            state.success = null
            state.error = ""
        })
        builder.addCase(sendLogin.fulfilled, (state, action) => {
            state.loading = false
            state.success = true
            state.token.valid = true
            state.data = initialState.data

        })
        builder.addCase(sendLogin.rejected, (state, action) => {
            const isBadCode = action.error.code === "ERR_BAD_REQUEST"

            state.loading = false
            state.success = false
            state.error = String(isBadCode ? "Неверный код" : action.error.message)
        })
    },
})

export const {
    handleLoginForm,
    resetLoginForm,
} = LoginSlice.actions


export const loginReducer = LoginSlice.reducer