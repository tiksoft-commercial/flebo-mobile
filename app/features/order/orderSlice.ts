import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit"
import { GetWorkDaysByDoctorIdRes, GetWorkTimesByDateDoctorIdReq, GetWorkTimesByDateDoctorIdRes, OrderToDoctorReq, OrderToDoctorRes } from "../../../types/api/doctors.api.types"
import { HasId, ResponseStates } from "../../../types/common.types"
import { BusyDay, BusyTime } from "../../../types/entities/doctors.types"
import { ProfileData } from "../../../types/entities/user.types"

type OrdersSliceState = {
    loadings: {
        work_days: boolean,
        work_times: boolean
    }
    work_days: BusyDay[]
    work_times: (BusyTime & HasId)[]
    data: OrderToDoctorReq & { time_id?: number }
    success_data: {
        start_time: string,
        end_time: string,
        date: string,
        doctor: {
            first_name: string
            last_name: string
            middle_name: string
        }
    }
} & ResponseStates

const initialState: OrdersSliceState = {
    loadings: {
        work_days: false,
        work_times: false
    },
    work_days: [],
    work_times: [],
    data: {
        start_time: "",
        time_id: undefined,
        end_time: "",
        date: "",
        doctor_id: 0,
    },
    success_data: {
        start_time: "",
        end_time: "",
        doctor: {
            first_name: "",
            last_name: "",
            middle_name: ""
        },
        date: ""
    },
    loading: false,
    success: null,
    error: ""
}
export const getWorkDays = createAsyncThunk(
    'work-days/get',
    async (_, { dispatch }) => {
        // const res: AxiosResponse<ProfileGetRes> = await handleTokenRefreshedRequest(null, UserApi.GetProfile)
        // console.log("profile ", res.data);
        // return res.data
        return new Promise<GetWorkDaysByDoctorIdRes>((res, rej) => {
            setTimeout(() => {
                res({
                    status: true,
                    dates: [
                        {
                            isBusy: 0,
                            day: 1,
                        },
                        {
                            isBusy: 1,
                            day: 2,
                        },
                        {
                            isBusy: 0,
                            day: 3,
                        },
                        {
                            isBusy: 1,
                            day: 29,
                        },
                        {
                            isBusy: 1,
                            day: 30,
                        }
                    ]
                })
            }, 1000)
        })
    }
)
export const sendOrder = createAsyncThunk(
    'order/send',
    async (req: OrderToDoctorReq, { dispatch }) => {
        // const res: AxiosResponse<ProfileGetRes> = await handleTokenRefreshedRequest(null, UserApi.GetProfile)
        // console.log("profile ", res.data);
        // return res.data
        return new Promise<OrderToDoctorRes>((res, rej) => {
            setTimeout(() => {
                res({
                    status: true
                })
            }, 1000)
        })
    }
)
export const getWorkTimes = createAsyncThunk(
    'work-times/get',
    async (_, { dispatch }) => {
        // const res: AxiosResponse<ProfileGetRes> = await handleTokenRefreshedRequest(null, UserApi.GetProfile)
        // console.log("profile ", res.data);
        // return res.data
        return new Promise<GetWorkTimesByDateDoctorIdRes>((res, rej) => {
            setTimeout(() => {
                res({
                    status: true,
                    times: [
                        {
                            isBusy: 0,
                            start_time: "20:00",
                            end_time: "8:30"
                        },
                        {
                            isBusy: 0,
                            start_time: "20:50",
                            end_time: "9:00"
                        },
                        {
                            isBusy: 1,
                            start_time: "21:00",
                            end_time: "9:30"
                        },
                        {
                            isBusy: 0,
                            start_time: "21:30",
                            end_time: "10:30"
                        }
                    ]
                })
            }, 1000)
        })
    }
)
export const OrderSlice = createSlice({
    name: "modals",
    initialState,
    reducers: {
        handleDoctorId: (state, action: PayloadAction<number>) => {
            state.data.doctor_id = action.payload
        },
        handleOrderDate: (state, action: PayloadAction<string>) => {
            state.data.date = action.payload
        },
        handleOrderTime: (state, action: PayloadAction<number>) => {
            state.data.time_id = action.payload
            state.data.start_time = String(state.work_times.find(item => item.id === action.payload)?.start_time)
            state.data.end_time = String(state.work_times.find(item => item.id === action.payload)?.end_time)
        },
        setSuccessData: (state, action: PayloadAction<typeof initialState.success_data>) => {
            state.success_data = action.payload
        },
        resetSuccessData: (state) => {
            state.success_data = initialState.success_data
        },
        resetOrderDateTime: (state) => {
            state.data.start_time = initialState.data.start_time
            state.data.end_time = initialState.data.end_time
            state.data.time_id = initialState.data.time_id
            state.data.date = initialState.data.date
        },
        resetOrderData: (state) => {
            state.data = initialState.data
        }
    },
    extraReducers(builder) {
        //WORK DAYS
        builder.addCase(getWorkDays.pending, (state, action) => {
            state.loadings.work_days = true

        })
        builder.addCase(getWorkDays.fulfilled, (state, action) => {
            state.work_days = action.payload.dates
            state.loadings.work_days = false
        })
        builder.addCase(getWorkDays.rejected, (state, action) => {
            state.loadings.work_days = false

        })
        //WORK TIMES
        builder.addCase(getWorkTimes.pending, (state, action) => {
            state.loadings.work_times = true

        })
        builder.addCase(getWorkTimes.fulfilled, (state, action) => {
            state.work_times = action.payload.times.map((item, index) => {
                return {
                    ...item,
                    id: index - 1

                }
            })
            state.loadings.work_times = false
        })
        builder.addCase(getWorkTimes.rejected, (state, action) => {
            state.loadings.work_times = false
        })
        //WORK TIMES
        builder.addCase(sendOrder.pending, (state, action) => {
            state.loading = true
            if (state.error) {
                state.error = ""
            }
        })
        builder.addCase(sendOrder.fulfilled, (state, action) => {
            state.success = action.payload.status
            state.loading = false
        })
        builder.addCase(sendOrder.rejected, (state, action) => {
            state.success = false
            state.error = "Не удалось записаться"
            state.loading = false

        })
    },
})

export const {
    handleDoctorId,
    handleOrderDate,
    resetOrderDateTime,
    setSuccessData,
    resetSuccessData,
    handleOrderTime,
    resetOrderData
} = OrderSlice.actions

export const orderReducer = OrderSlice.reducer
