import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { LoginRes, RegisterReq, RegisterRes } from "../../../types/api/user.api.types";
import { AxiosResponse } from "axios";
import { UserApi } from "../../../http/api/user.api";
import { storeTokens } from "../../../utils/auth/storeTokens";
import { ResponseStates } from "../../../types/common.types";

type RegisterSliceType = {
    data: {
        phone: string
    }
} & ResponseStates

const initialState: RegisterSliceType = {
    success: null,
    error: "",
    loading: false,
    data: {
        phone: "+7",
    }
}
export const sendRegister = createAsyncThunk(
    'register',
    async (req: RegisterReq, { dispatch }) => {
        // console.log(req);
        // alert("sas")
        // const res: AxiosResponse<RegisterRes> = await UserApi.Register(req)
        // if (!res.data) {
        //     throw new Error("Ошибка сервера!")
        // }
        // if (res.status === 401) {
        //     throw new Error("Неверный код!")
        // }
        // console.log(res.data);
        
        // return res.data
        return new Promise<RegisterRes>((res, rej) => {
            setTimeout(() => {
                res({
                    status: true
                })
            }, 1000)
        })

    }
)

export const RegisterSlice = createSlice({
    name: "register",
    initialState,
    reducers: {
        handleRegisterForm: (state, action: PayloadAction<{ key: keyof typeof initialState.data, val: string }>) => {
            if (state.error) {
                state.error = ""
            }
            state.data[action.payload.key] = action.payload.val
        },
        resetRegisterForm: (state) => {
            state.success = initialState.success
            state.error = initialState.error
            state.data = initialState.data
        },

    },
    extraReducers: (builder) => {
        builder.addCase(sendRegister.pending, (state, action) => {
            state.loading = true
            state.success = null
            state.error = ""
        })
        builder.addCase(sendRegister.fulfilled, (state, action) => {
            state.loading = false
            state.success = true
            state.data = initialState.data
        })
        builder.addCase(sendRegister.rejected, (state, action) => {
            console.log(action.error);
            
            state.loading = false
            state.success = false
            state.error = "Не удалось зарегистрироваться."
        })
    },
})

export const {
    handleRegisterForm,
    resetRegisterForm,
} = RegisterSlice.actions


export const registerReducer = RegisterSlice.reducer