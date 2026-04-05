import React, { FC, useEffect } from 'react'
import { StyleSheet, View, Text, ScrollView } from "react-native";
import AppContainer from '../../components/AppContainer';
import { cs } from '../../common/styles';
import { BackIcon, DocsIcon, HistoryIcon, PenDrawedUnderIcon, PlanIcon, ProfileIcon, SuccessIcon, SuccessRestorePasswordIcon } from '../../icons';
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
import { resetRestoreSuccess } from '../../app/features/auth/restorePasswordSlice';

export const RestorePasswordSuccessfull: FC<NavProps> = ({ navigation }) => {
    const dispatch = useAppDispatch()

    const handleToLogin = () => {
        navigation.navigate("login")
    }

    useEffect(() => {
        return () => {
            dispatch(resetRestoreSuccess())
        }
    }, [])

    return (
        <View style={[cs.flexOne, cs.fCenterCol, { width: "100%" }]}>
            <MainContainer style={{ width: "100%" }}>
                <AppContainer style={[cs.fColumn, cs.spaceXL]}>
                    <View style={[cs.fCenterCol]}>
                        <SuccessRestorePasswordIcon />
                    </View>
                    <View style={[cs.fColumn, cs.spaceXL]}>

                        <View style={[cs.fColumn]}>
                            <Text style={[cs.subTitle, { fontSize: 44 }]}>Пароль восстановлен</Text>
                            <Text style={[cs.text]}>Вам необходимо использовать новый пароль, который пришёл в SMS, чтобы войти в аккаунт.</Text>
                        </View>
                        <MainButton handlePress={handleToLogin}>
                            <Text style={[cs.txtCenter, cs.fzM, cs.colorWhite, cs.fSemi]}>Войти</Text>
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