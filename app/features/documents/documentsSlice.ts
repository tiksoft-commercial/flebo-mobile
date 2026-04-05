import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HasPagination } from "../../../types/common.types";
import { AxiosResponse } from "axios";

import { AllDoctorsGetReq, AllDoctorsGetRes } from "../../../types/api/doctors.api.types";
import { DoctorApi } from "../../../types/entities/doctors.types";
import { DocumentApi, DocumentType } from "../../../types/entities/documents.types";
import { AllDocumentsGetReq, AllDocumentsGetRes } from "../../../types/api/documents.api.types";
import { DoctorsApi } from "../../../http/api/doctors.api";


type DocumentsSliceSection = {
    items: DocumentApi[]
    loading: boolean
} & HasPagination

type DocumentsSliceState = {
    current_type: DocumentType
    current_type_id: number
    main_showed_document: DocumentApi
    all: DocumentsSliceSection
}
export const documentsTypes = [
    {
        id: 1,
        name: "Документы"
    },
    {
        id: 2,
        name: "Исследования"
    },
    {
        id: 3,
        name: "Осмотры"
    }
]

const initialState: DocumentsSliceState = {
    current_type: "Документы",
    current_type_id: 1,
    main_showed_document: {
        id: 0,
        name: "",
        created: "",
        url: ""
    },
    all: {
        items: [],
        loading: false,
        part: 0,
        part_loading: false,
        can_next: true
    }
}
export const getAllDocuments = createAsyncThunk(
    'documents/get',
    async (req: AllDocumentsGetReq, { dispatch }) => {
        // const preparedReq: PatientsDocumentGetReq = {
        //     part: req.part || 1
        // }
        // const res: AxiosResponse<PatientsDocumentGetRes> = await handleTokenRefreshedRequest(null, PatientsApi.GetAll, preparedReq)
        // console.log(res.data);
        // return res.data
        return new Promise<AllDocumentsGetRes & { category_name: typeof initialState.current_type }>((res, rej) => {
            setTimeout(() => {
                res({
                    category_name: req.document_type,
                    status: true,
                    can_next: true,
                    docx: {
                        Документы: [
                            {
                                id: 1,
                                created: "2023-11-03T11:24:20.844",
                                name: "Договор на оказание платных медицинских услуг",
                                url: "https://example.com/docs/public/RTm2aTIO1DC10ssa47wwgt4Di.pdf"
                            }
                        ],
                        Исследования: [
                            {
                                id: 1,
                                created: "2023-11-03T11:24:20.844",
                                name: "Исследование 1",
                                url: "https://example.com/docs/public/RTm2aTIO1DC10ssa47wwgt4Di.pdf"
                            }
                        ],
                        Осмотры: [
                            {
                                id: 1,
                                created: "2023-11-03T11:24:20.844",
                                name: "Осмотр 1",
                                url: "https://example.com/docs/public/RTm2aTIO1DC10ssa47wwgt4Di.pdf"
                            }
                        ]
                    }
                })
            }, 1000)
        })
    }
)

export const DocumentsSlice = createSlice({
    name: "documents",
    initialState,
    reducers: {
        resetListDocuments: state => {
            state.all.items = []
        },
        resetAllDocuments: state => {
            state.all = initialState.all
        },
        incrementDocumentsPart: state => {
            state.all.part += 1
        },
        setCurrentTypeId: (state, action: PayloadAction<number>) => {
            state.current_type_id = action.payload
        },
        resetDocumentsPart: state => {
            state.all.part = 0
        }
    },
    extraReducers: (builder) => {
        //DOCUMENTS PAGE
        builder.addCase(getAllDocuments.pending, (state, action) => {
            if (state.all.part > 1) {
                state.all.part_loading = true
                return
            }
            state.all.loading = true
        })
        builder.addCase(getAllDocuments.fulfilled, (state, action) => {
            if (!state.main_showed_document.id) {
                state.main_showed_document = action.payload.docx.Документы[0]
            }
            state.all.items = [...state.all.items, ...action.payload.docx[action.payload.category_name]]
            state.all.can_next = action.payload.can_next
            state.all.loading = false
            state.all.part_loading = false
            if (state.all.part === 0) {
                state.all.part = 1
            }
            console.log("Докумнты");

        })
        builder.addCase(getAllDocuments.rejected, (state, action) => {
            state.all.loading = false
        })

    },
})

export const {
    resetAllDocuments,
    incrementDocumentsPart,

    setCurrentTypeId,
    resetListDocuments,
    resetDocumentsPart
} = DocumentsSlice.actions


export const documentsReducer = DocumentsSlice.reducer