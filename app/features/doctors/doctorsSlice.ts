import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HasPagination } from "../../../types/common.types";
import { AxiosResponse } from "axios";

import { AllDoctorsGetReq, AllDoctorsGetRes } from "../../../types/api/doctors.api.types";
import { DoctorApi } from "../../../types/entities/doctors.types";
import { DoctorsApi } from "../../../http/api/doctors.api";


type DoctorsSliceSection = {
    items: DoctorApi[]
    loading: boolean
} & HasPagination

type DoctorsSliceState = {
    main_showed_doctor: DoctorApi,
    all: DoctorsSliceSection
    order: DoctorsSliceSection
}

const initialState: DoctorsSliceState = {
    main_showed_doctor: {
        id: 0,
        id_room: 0,
        slong: 0,
        first_name: "",
        flong: 0,
        last_name: "",
        active: false,
        middle_name: "",
        tags: []
    },
    all: {
        items: [],
        loading: false,
        part: 0,
        part_loading: false,
        can_next: true
    },
    order: {
        items: [],
        loading: false,
        part: 0,
        part_loading: false,
        can_next: true
    }
}
const thunkGetDoctors = async (req: AllDoctorsGetReq) => {
    // const preparedReq: PatientsDoctorGetReq = {
    //     part: req.part || 1
    // }
    // const res: AxiosResponse<PatientsDoctorGetRes> = await handleTokenRefreshedRequest(null, PatientsApi.GetAll, preparedReq)
    // console.log(res.data);
    // return res.data
    return new Promise<AllDoctorsGetRes>((res, rej) => {
        setTimeout(() => {
            res({
                status: true,
                can_next: true,
                doctors: [
                    {
                        active: false,
                        first_name: "Екатерина",
                        flong: 30,
                        id: 1,
                        id_room: 2,
                        last_name: "Тестова",
                        middle_name: "Александровна",
                        slong: 30,
                        tags: [
                            {
                                id: 1,
                                text: "Сердце"
                            }
                        ]
                    },
                    {
                        active: false,
                        first_name: "Борис",
                        flong: 30,
                        id: 2,
                        id_room: 2,
                        last_name: "Донос",
                        middle_name: "Александровна",
                        slong: 30,
                        tags: [
                            {
                                id: 1,
                                text: "Сердце"
                            }
                        ]
                    },
                ]
            })
        }, 1000)
    })
}
export const getAllDoctors = createAsyncThunk(
    'doctors/get',
    async (req: AllDoctorsGetReq, { dispatch }) => {
        const res = await thunkGetDoctors(req)
        return res
    }
)
export const getAllDoctorsOrder = createAsyncThunk(
    'doctors/order/get',
    async (req: AllDoctorsGetReq, { dispatch }) => {
        const res = await thunkGetDoctors(req)
        return res
    }
)

export const DoctorSlice = createSlice({
    name: "doctors",
    initialState,
    reducers: {
        resetAllDoctors(state) {
            state.all = initialState.all
        },
        resetListDoctors(state) {
            state.all.items = initialState.all.items
        },
        resetPartDoctors(state) {
            state.all.part = initialState.all.part
        },
        resetOrderDoctors(state) {
            state.order = initialState.order
        },
        incrementDoctorsPart: state => {
            console.log("sas");
            state.all.part += 1
        },
        incrementSearchedDoctorsPart: state => {
            state.order.part += 1
        },

    },
    extraReducers: (builder) => {
        //ALL DOCTORS
        builder.addCase(getAllDoctors.pending, (state, action) => {
            if (state.all.part > 1) {
                state.all.part_loading = true
                return
            }
            state.all.loading = true
        })
        builder.addCase(getAllDoctors.fulfilled, (state, action) => {
            if (!state.main_showed_doctor.id) {
                state.main_showed_doctor = action.payload.doctors[0]
            }
            state.all.items = [...state.all.items, ...action.payload.doctors]
            state.all.can_next = action.payload.can_next
            state.all.loading = false
            state.all.part_loading = false
            if (state.all.part === 0) {
                state.all.part = 1
            }
            console.log(`Можем загрузить дальше? ${action.payload.can_next}`);

        })
        builder.addCase(getAllDoctors.rejected, (state, action) => {
            state.order.loading = false
        })
        //ALL ORDER DOCTORS
        builder.addCase(getAllDoctorsOrder.pending, (state, action) => {
            if (state.order.part > 1) {
                state.order.part_loading = true
                return
            }
            state.order.loading = true
        })
        builder.addCase(getAllDoctorsOrder.fulfilled, (state, action) => {
            state.order.items = [...state.order.items, ...action.payload.doctors]
            state.order.can_next = action.payload.can_next
            state.order.loading = false
            state.order.part_loading = false
            if (state.order.part === 0) {
                state.order.part = 1
            }
        })
        builder.addCase(getAllDoctorsOrder.rejected, (state, action) => {
            state.order.loading = false
        })

    },
})

export const {
    resetAllDoctors,
    resetOrderDoctors,
    incrementDoctorsPart,
    resetListDoctors,
    resetPartDoctors,
    incrementSearchedDoctorsPart
} = DoctorSlice.actions


export const doctorsReducer = DoctorSlice.reducer