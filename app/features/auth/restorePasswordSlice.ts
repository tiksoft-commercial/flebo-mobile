import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ResponseStates } from "../../../types/common.types";
import { RestoreReq, RestoreRes } from "../../../types/api/user.api.types";
import { UserApi } from "../../../http/api/user.api";
import { AxiosResponse } from "axios";

type RestorePasswordSliceType = {
    data: {
        phone: string
    }
} & ResponseStates

const initialState: RestorePasswordSliceType = {
    success: null,
    loading: false,
    error: "",
    data: {
        phone: "+7",
    }
}
export const sendRestore = createAsyncThunk(
    'restore',
    async (req: RestoreReq, { dispatch }) => {
        // const res: AxiosResponse<RestoreRes> = await UserApi.RestorePassword(req)
        // if (!res.data) {
        //     throw new Error("Ошибка сервера!")
        // }
        // if (res.status === 401) {
        //     throw new Error("Неверный код!")
        // }
        // console.log(res.data);
        // return res.data
        return new Promise<RestoreRes>((res, rej) => {
            setTimeout(() => {
                res({
                    status: true
                })
            }, 1000)
        })

    }
)


export const RestorePasswordSlice = createSlice({
    name: "restore-password",
    initialState,
    reducers: {
        handleRestoreForm: (state, action: PayloadAction<{ key: keyof typeof initialState.data, val: string }>) => {
            if (state.error) {
                state.error = ""
            }
            state.data[action.payload.key] = action.payload.val
        },
        resetRestoreSuccess: state => {
            state.success = initialState.success
        },
        resetRestoreForm: (state) => {
            state.error = initialState.error
            state.data = initialState.data
        },

    },
    extraReducers: (builder) => {
        builder.addCase(sendRestore.pending, (state, action) => {
            state.loading = true
            state.success = null
            state.error = ""
        })
        //SAVE TOKENS
        builder.addCase(sendRestore.fulfilled, (state, action) => {
            state.loading = false
            state.success = true
            state.data = initialState.data

        })
        builder.addCase(sendRestore.rejected, (state, action) => {
            const isBadCode = action.error.code === "ERR_BAD_REQUEST"

            state.loading = false
            state.success = false
            state.error = String(isBadCode ? "Неверный код" : action.error.message)
        })
    },
})

export const {
    handleRestoreForm,
    resetRestoreForm,
    resetRestoreSuccess,
} = RestorePasswordSlice.actions


export const restorePasswordReducer = RestorePasswordSlice.reducer