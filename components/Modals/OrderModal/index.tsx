import React, { FC, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from "../../../app/base/hooks";
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, TouchableWithoutFeedback } from "react-native";
import { cs } from "../../../common/styles";
import { containerStyles } from '../../AppContainer';
import WhiteBordered from '../../WhiteBordered';
import MainButton from '../../MainButton';
import { handleOrderModal, handleProfileEditModal } from '../../../app/features/modals/modalsSlice';
import DropdownComponent, { dropDownStyles } from '../../DropDownComponent';
import { getAllDoctorsOrder, resetOrderDoctors } from '../../../app/features/doctors/doctorsSlice';
import { getWorkDays, getWorkTimes, handleDoctorId, handleOrderDate, handleOrderTime, resetOrderData, resetOrderDateTime, sendOrder, setSuccessData } from '../../../app/features/order/orderSlice';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { InputField } from '../../InputField';
import OutsidePressHandler from 'react-native-outside-press';
import { BusyTime } from '../../../types/entities/doctors.types';
import { normalizePhone } from '../../../utils/forms/phone/normalizePhone';
import { normalizeDate } from '../../../utils/forms/dates/normalizeDate';
import { getDisabledDays } from '../../../utils/forms/calendar/getDisabledDays';
import { NavProps } from '../../../types/common.types';

LocaleConfig.locales['ru'] = {
    monthNames: [
        'Январь',
        'Февраль',
        'Март',
        'Апрель',
        'Май',
        'Июнь',
        'Июль',
        'Август',
        'Сентябрь',
        'Октябрь',
        'Ноябрь',
        'Декабрь'
    ],
    monthNamesShort: ['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'],
    dayNames: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
    dayNamesShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
};
LocaleConfig.defaultLocale = 'ru';

const dateNow = new Date()
const dateNowStr = dateNow.toDateString()

const hours = dateNow.getHours()
const minutes = dateNow.getMinutes()
const numberedCurrentTime = Number(`${hours}:${String(minutes).padStart(2, '0')}`.split(":").join(""))

const OrderModal: FC<NavProps> = ({ navigation }) => {
    const dispatch = useAppDispatch()
    const { orderModal } = useAppSelector(state => state.modals)
    const { order } = useAppSelector(state => state.doctors)
    const { data, work_times, work_days, loadings, loading, success, error } = useAppSelector(state => state.order)
    const [monthDate, setMonthDate] = useState("")
    const [lastWorkHours, setLastWorkHours] = useState(0)
    const [dateOpened, setDateOpened] = useState(false)

    const isTodaySelected = dateNowStr === new Date(data.date).toDateString()

    const handleModal = () => {
        dispatch(handleOrderModal())
    }

    const handleSendOrder = () => {
        dispatch(sendOrder(data))
    }

    useEffect(() => {
        if (data.doctor_id) {
            if (data.date) {
                dispatch(resetOrderDateTime())
            }
            const mDate = normalizeDate(dateNow.toDateString()).slice(3)
            dispatch(getWorkTimes())
            setMonthDate(mDate)
        }
    }, [data.doctor_id])

    useEffect(() => {
        if (data.date) {
            console.log(data.date);
            dispatch(getWorkTimes())
        }
    }, [data.date])

    useEffect(() => {
        if (monthDate.length > 0) {
            dispatch(getWorkDays())
        }
    }, [monthDate])

    useEffect(() => {
        if (work_times.length) {
            const lastWorkTime = Number(work_times[work_times.length - 1].start_time.split(":")[0])
            setLastWorkHours(lastWorkTime)
        }
    }, [work_times])

    useEffect(() => {
        if (success) {
            const doctorSelectedData = order.items.find(item => item.id === data.doctor_id)
            dispatch(setSuccessData({
                date: normalizeDate(data.date),
                start_time: data.start_time,
                end_time: data.end_time,
                doctor: {
                    first_name: doctorSelectedData?.first_name || "",
                    last_name: doctorSelectedData?.last_name || "",
                    middle_name: doctorSelectedData?.middle_name || ""
                }
            }))
            navigation.navigate("order_successfull")
            handleModal()
        }
    }, [success])

    useEffect(() => {
        dispatch(getAllDoctorsOrder({ part: 1 }))
        return () => {
            dispatch(resetOrderData())
            dispatch(resetOrderDoctors())
        }
    }, [])

    return (
        <Modal style={{ position: "relative", zIndex: 5 }} animationType={"slide"} visible={orderModal} transparent={true}>
            <WhiteBordered likeBottomSheet={{ maxHeight: 600 }} onOutsideClick={handleModal} isModal style={{ paddingBottom: 20, position: "relative" }}>
                <View style={[cs.flexOne, styles.profileDataBlock, cs.fColumnBetw, cs.spaceXXL]}>
                    <View style={[cs.fRowBetw, cs.fAlCenter]}>
                        <TouchableOpacity onPress={handleModal}>
                            <Text
                                style={[cs.fzM, cs.fSemi, cs.blueLink]}>Закрыть</Text>
                        </TouchableOpacity>
                        <View style={[cs.fAlCenter]}>
                            <Text style={[cs.fzM, { fontFamily: cs.title.fontFamily, fontSize: 24 }]}>Запись ко врачу</Text>
                        </View>
                        <View style={{ flex: 0.4 }}></View>
                    </View>
                    <View style={[styles.profileDataContent, cs.spaceM]}>
                        <View style={[cs.fColumn, cs.spaceM]}>
                            <Text style={[cs.fzS, cs.text]}>Заполните все поля</Text>
                            <DropdownComponent
                                fieldTextKey={"name"}
                                selectHandler={(val) => dispatch(handleDoctorId(val))}
                                placeholder="Выберите доктора"
                                current={data.doctor_id}
                                items={order.items.map(item => {
                                    return {
                                        id: item.id,
                                        name: `${item.last_name} ${item.first_name} ${item.middle_name}`
                                    }
                                })} />
                            <View style={cs.pRel}>
                                <InputField disabled={data.doctor_id === 0} onPress={data.doctor_id === 0 ? undefined : () => setDateOpened(!dateOpened)} readOnly placeholder='Дата посещения' val={data.date ? normalizeDate(data.date) : ""} onChange={() => alert()} />
                                {
                                    dateOpened ?
                                        <OutsidePressHandler
                                            style={[cs.pAbs, { zIndex: 4, width: "100%", borderRadius: 16, overflow: "hidden", top: 0 }, cs.btnShadow]}
                                            onOutsidePress={() => setDateOpened(false)}>
                                            <Calendar
                                                disabledByDefault={loadings.work_days}
                                                displayLoadingIndicator={loadings.work_days}
                                                initialDate={data.date}
                                                current={data.date}
                                                markedDates={{
                                                    [data.date]: { selected: true },
                                                    ...getDisabledDays(work_days, monthDate, lastWorkHours),
                                                }}
                                                onDayPress={(date) => {
                                                    console.log(date);
													console.log(date.dateString);
                                                    dispatch(handleOrderDate(date.dateString))
                                                    setDateOpened(false)
                                                }}
                                                onMonthChange={(date) => {
                                                    const splitted = date.dateString.split("-")
                                                    setMonthDate(`${splitted[1]}.${splitted[0]}`)
                                                }}
                                                firstDay={1}
                                                enableSwipeMonths
                                                disabledDaysIndexes={[0, 6]}
                                                disableAllTouchEventsForDisabledDays={true}
                                                minDate={dateNow.getHours() > lastWorkHours ? (() => {
                                                    const nextDate = new Date()
                                                    nextDate.setDate(nextDate.getDate() + 1)
                                                    return nextDate.toDateString()
                                                })() : dateNowStr}
                                            />
                                        </OutsidePressHandler> : null
                                }
                            </View>
                            <DropdownComponent
                                renderItem={(item: BusyTime) => {
                                    if (item.isBusy) {
                                        return null
                                    }
                                    return (
                                        <View style={dropDownStyles.item}>
                                            <Text style={[dropDownStyles.textItem, cs.fMed, (item.isBusy ? cs.colorGray : null)]}>{item.start_time}</Text>
                                        </View>
                                    );
                                }}

                                valueField='id'
                                fieldTextKey={"start_time"}
                                selectHandler={(val) => dispatch(handleOrderTime(val))}
                                placeholder="Время"
                                current={data.time_id}
                                disabled={data.date.length === 0}
                                items={isTodaySelected ? work_times.filter(item => {
                                    const numberedTime = Number(item.start_time.split(":").join(""))
                                    if (numberedTime > numberedCurrentTime) {
                                        return item
                                    }
                                }) : work_times} />
                            <View style={[cs.fColumn, cs.spaceS]}>
                                <MainButton loading={loading} disabled={data.date.length == 0 || data.start_time.length == 0 || data.doctor_id == 0} handlePress={handleSendOrder}>
                                    <Text style={[cs.txtCenter, cs.fzM, cs.colorWhite, cs.fSemi]}>Записаться</Text>
                                </MainButton>
                                {error ? <Text style={[cs.fzXS, cs.fReg, cs.colorRed]}>{error}</Text> : null}
                            </View>

                        </View>
                    </View>
                </View>
            </WhiteBordered>
        </Modal >
    );
};

const styles = StyleSheet.create({
    inputField: {
        paddingVertical: 16,
        paddingHorizontal: 22,
        borderStyle: "solid",
        borderRadius: 6,
        borderWidth: 1,
        borderColor: "#E2E2E9"
    },
    selectableBtn: {
        minWidth: (containerStyles.container.maxWidth / 2) - 10,
        height: 52
    },
    profileInfo: {
        maxWidth: 228
    },
    avatarBlock: {
        backgroundColor: "white",
        height: 80,
        width: 80,
    },
    block: {
        height: 80,
    },
    bonuses: {
        paddingHorizontal: 15,
        paddingVertical: 6
    },
    profileHubItem: {
        paddingVertical: 14,
        borderRadius: 16,
        overflow: "hidden",
        gap: 18,
        minWidth: 140
    },
    profileItemIcon: {
        height: 64,
        width: 64
    },
    profileDataBlock: {
        minHeight: "100%"
    },
    profileDataContent: {
        flex: 1,
    }
})
export default OrderModal;