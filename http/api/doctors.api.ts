import { AxiosResponse } from "axios";
import { api, authApi } from "../instances";
import { DOCTORS_PATHS, USER_PATHS } from "../paths/index.paths";
import { AuthRefreshReq, AuthRefreshRes, LoginReq, LoginRes } from "../../types/api/user.api.types";
import { AllDoctorsGetReq, AllDoctorsGetRes, GetWorkDaysByDoctorIdReq, GetWorkDaysByDoctorIdRes, GetWorkTimesByDateDoctorIdReq, GetWorkTimesByDateDoctorIdRes, OrderToDoctorReq, OrderToDoctorRes } from "../../types/api/doctors.api.types";
import { сonvertDataToGetParams } from "../../utils/сonvertDataToGetParams";

export class DoctorsApi {
    static async GetAll(req: AllDoctorsGetReq): Promise<AxiosResponse<AllDoctorsGetRes>> {
        const res: AxiosResponse<AllDoctorsGetRes> = await api.get(`${DOCTORS_PATHS.GET_ALL}${сonvertDataToGetParams(req)}`);
        return res;
    }
    static async GetWorkDaysById(req: GetWorkDaysByDoctorIdReq): Promise<AxiosResponse<GetWorkDaysByDoctorIdRes>> {
        const res: AxiosResponse<GetWorkDaysByDoctorIdRes> = await api.get(`${DOCTORS_PATHS.GET_ALL}${сonvertDataToGetParams(req)}`);
        return res;
    }
    static async GetWorkTimesByDayAndId(req: GetWorkTimesByDateDoctorIdReq): Promise<AxiosResponse<GetWorkTimesByDateDoctorIdRes>> {
        const res: AxiosResponse<GetWorkTimesByDateDoctorIdRes> = await api.get(`${DOCTORS_PATHS.GET_ALL}${сonvertDataToGetParams(req)}`);
        return res;
    }
    static async OrderToDoctor(req: OrderToDoctorReq): Promise<AxiosResponse<OrderToDoctorRes>> {
        const res: AxiosResponse<OrderToDoctorRes> = await api.post(DOCTORS_PATHS.GET_ALL, req);
        return res;
    }
}