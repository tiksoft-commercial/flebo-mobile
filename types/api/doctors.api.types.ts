import { CanLoadPart, HasPart, ResponseStatus } from "../common.types"
import { BusyDay, BusyTime, DoctorApi } from "../entities/doctors.types"

//Получить всех врачей
export type AllDoctorsGetReq = HasPart
export type AllDoctorsGetRes = {
    doctors: DoctorApi[]
} & ResponseStatus & CanLoadPart

//Получить врача
export type DoctorByIdGetReq = { id: number }
export type DoctorByIdGetRes = {
    doctor: DoctorApi
} & ResponseStatus

//Получить дни работы врача в месяце
export type GetWorkDaysByDoctorIdReq = {
    date: string
    doctor_id: number
}

export type GetWorkDaysByDoctorIdRes = {
    dates: BusyDay[]
} & ResponseStatus

//Получить часы работы врача в конкретный день  
export type GetWorkTimesByDateDoctorIdReq = {
    fulldate: string
    doctor_id: number
}
export type GetWorkTimesByDateDoctorIdRes = {
    times: BusyTime[]
} & ResponseStatus

//Записаться ко врачу
export type OrderToDoctorReq = {
    date: string,
    start_time: string,
    end_time: string
    doctor_id: number
}
export type OrderToDoctorRes = {

} & ResponseStatus