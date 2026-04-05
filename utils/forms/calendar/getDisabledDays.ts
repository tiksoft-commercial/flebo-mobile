import { BusyDay } from "../../../types/entities/doctors.types";
import { normalizeDate } from "../dates/normalizeDate";

export const getDisabledDays = (dates: BusyDay[], monthDate: string, last_work_hours: number) => {
    const resultObj: Record<string, { disabled: boolean }> = {}
    dates.forEach(item => {

        if (item.isBusy) {
            const normalizedDate = `${String(item.day).padStart(2, '0')}.${monthDate}`
            const normalizedDateSplitted = normalizedDate.split(".")
            const dateCorrected = `${normalizedDateSplitted[2]}-${normalizedDateSplitted[1]}-${normalizedDateSplitted[0]}`
            //console.log(dateCorrected);

            resultObj[`${dateCorrected}`] = { disabled: true }
        }
    })

    return resultObj
}