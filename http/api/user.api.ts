import { AxiosResponse } from "axios";
import { api, authApi } from "../instances";
import { USER_PATHS } from "../paths/index.paths";
import { AuthRefreshReq, AuthRefreshRes, GetProfileFilledRes, LoginReq, LoginRes, ProfileEditReq, ProfileEditRes, ProfileGetRes, RegisterReq, RegisterRes, RestoreReq, RestoreRes } from "../../types/api/user.api.types";

export class UserApi {
    static async Login(req: LoginReq): Promise<AxiosResponse<LoginRes>> {
        const res: AxiosResponse<LoginRes> = await api.post(USER_PATHS.LOGIN, req);
        return res;
    }
    static async Register(req: RegisterReq): Promise<AxiosResponse<RegisterRes>> {
        const res: AxiosResponse<RegisterRes> = await api.post(USER_PATHS.REGISTER, req);
        return res;
    }
    static async RefreshToken(req: AuthRefreshReq): Promise<AxiosResponse<AuthRefreshRes>> {
        const res: AxiosResponse<AuthRefreshRes> = await api.post(USER_PATHS.REFRESH, req);
        console.log("Перезапись токен: ", res.data);
        return res;
    }
    static async RestorePassword(req: RestoreReq): Promise<AxiosResponse<RestoreRes>> {
        const res: AxiosResponse<RestoreRes> = await api.post(USER_PATHS.RESTORE_PASSWORD, req);
        return res;
    }
    static async GetProfileFilled(): Promise<AxiosResponse<GetProfileFilledRes>> {
        const res: AxiosResponse<GetProfileFilledRes> = await authApi.get(USER_PATHS.GET_PROFILE_FILLED);
        return res;
    }
    static async GetProfile(): Promise<AxiosResponse<ProfileGetRes>> {
        const res: AxiosResponse<ProfileGetRes> = await authApi.get(USER_PATHS.GET_PROFILE);
        return res;
    }
    static async EditProfile(req: ProfileEditReq): Promise<AxiosResponse<ProfileEditRes>> {
        const res: AxiosResponse<ProfileEditRes> = await authApi.post(USER_PATHS.GET_PROFILE, req);
        return res;
    }


}