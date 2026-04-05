import React, { FC, useEffect } from 'react'
import { StyleSheet, View, Text, ScrollView } from "react-native";
import AppContainer from '../../components/AppContainer';
import { cs } from '../../common/styles';
import { BackIcon, DocsIcon, HistoryIcon, PenDrawedUnderIcon, PlanIcon, ProfileIcon, SuccessIcon } from '../../icons';
import { InputField } from '../../components/InputField';
import MainButton from '../../components/MainButton';
import { phoneMask } from '../../config/masks';
import { useAppDispatch, useAppSelector } from '../../app/base/hooks';
import { handleLoginForm } from '../../app/features/auth/loginSlice';
import { NavProps } from '../../types/common.types';
import { MainContainer } from '../../components/MainContainer';
import ProfileEditModal from '../../components/Modals/ProfileEditModal';
import { handleProfileEditModal } from '../../app/features/modals/modalsSlice';
import OrderModal from '../../components/Modals/OrderModal';
import { SkeletonView } from '../../components/SkeletonView';
import { SkeletonContainer } from 'react-native-skeleton-component';
import { useRefresh } from '../../hooks/useRefresh';
import { RefreshContainer } from '../../components/RefreshContainer';
import { resetOrderData, resetSuccessData } from '../../app/features/order/orderSlice';

export const OrderSuccessfull: FC<NavProps> = ({ navigation }) => {
    const dispatch = useAppDispatch()
    const { success_data: {date, doctor, start_time, end_time} } = useAppSelector(state => state.order)
    const handleToHome = () => {
        navigation.navigate("home")
    }

    useEffect(() => {
        return () => {
            dispatch(resetSuccessData())
        }
    }, [])

    return (
        <View style={[cs.flexOne, cs.fCenterCol, { width: "100%" }]}>
            <MainContainer style={{ width: "100%" }}>
                <AppContainer style={[cs.fColumn, cs.spaceXL]}>
                    <View style={[cs.fCenterCol]}>
                        <SuccessIcon />
                    </View>
                    <View style={[cs.fColumn, cs.spaceL]}>
                        <Text style={[cs.subTitle, { fontSize: 44 }]}>Вы успешно записаны!</Text>
                        <View style={[cs.fColumn, cs.spaceS]}>
                            <Text style={[cs.fzM, cs.fReg]}>Врач: <Text style={[cs.fSemi]}>{doctor.last_name} {doctor.first_name} {doctor.middle_name}</Text></Text>
                            <Text style={[cs.fzM, cs.fReg]}>Дата: <Text style={[cs.fSemi]}>{date}</Text></Text>
                            <Text style={[cs.fzM, cs.fReg]}>Время: <Text style={[cs.fSemi]}>{start_time}-{end_time}</Text></Text>
                        </View>
                        <MainButton handlePress={handleToHome}>
                            <Text style={[cs.txtCenter, cs.fzM, cs.colorWhite, cs.fSemi]}>На главную</Text>
                        </MainButton>
                    </View>
                </AppContainer>
            </MainContainer>
        </View>

    )
}

const styles = StyleSheet.create({
    hubBtn: {
        height: 64
    }
})