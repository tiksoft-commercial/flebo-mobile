import React, { FC, useEffect } from 'react'
import { View, Text, TouchableOpacity } from "react-native";
import AppContainer from '../../components/AppContainer';
import { cs } from '../../common/styles';
import { BackIcon } from '../../icons';
import { InputField } from '../../components/InputField';
import MainButton from '../../components/MainButton';
import { phoneMask } from '../../config/masks';
import { useAppDispatch, useAppSelector } from '../../app/base/hooks';
import { handleRestoreForm, resetRestoreForm, sendRestore } from '../../app/features/auth/restorePasswordSlice';
import { MainContainer } from '../../components/MainContainer';
import { normalizePhone } from '../../utils/forms/phone/normalizePhone';
import { NavProps } from '../../types/common.types';

export const RestorePassword: FC<NavProps> = ({ navigation }) => {
    const dispatch = useAppDispatch()
    const { data, loading, success, error } = useAppSelector(state => state.restorePassword)

    const handleRestorePassword = () => {
        dispatch(sendRestore({
            username: normalizePhone(data.phone),
        }))
    }

    useEffect(() => {
        if (success) {
            navigation.navigate("restore_successfull")
        }
    }, [success])

    useEffect(() => {
        return () => {
            dispatch(resetRestoreForm())
        }
    }, [])

    return (
        <MainContainer>
            <AppContainer style={{ height: "100%" }}>
                <View style={[cs.flexOne, cs.fColumnBetw]}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <BackIcon />
                    </TouchableOpacity>
                    <View style={[cs.fColumnBetw, { flex: 1, paddingTop: "26%" }]}>
                        <View style={[cs.fColumn, cs.spaceL]}>
                            <Text style={[cs.title]}>Восстановление пароля</Text>
                            <View style={[cs.fColumn, cs.spaceM]}>
                                <View style={[cs.fColumn, cs.spaceM]}>
                                    <View style={[cs.fColumn, cs.spaceM]}>
                                        <Text style={[cs.fzS, cs.text]}>Введите номер телефона</Text>

                                        <View style={[cs.fColumn, cs.spaceS]}>
                                            <InputField type={"number-pad"} placeholder='+7' mask={phoneMask} val={data.phone} onChange={(val) => dispatch(handleRestoreForm({ key: "phone", val }))} />
                                            {
                                                error ? <Text style={[cs.fzXS, cs.fReg, cs.colorRed]}>{error}</Text> : null
                                            }
                                        </View>

                                    </View>
                                    <MainButton loading={loading} disabled={data.phone.length < 17} handlePress={handleRestorePassword}>
                                        <Text style={[cs.txtCenter, cs.fzM, cs.colorWhite, cs.fSemi]}>Далее</Text>
                                    </MainButton>
                                </View>
                            </View>
                        </View>
                        <View style={[cs.fAlCenter]}>
                            <Text style={[{ width: "78%" }, cs.txtCenter, cs.fzS, cs.fReg]}>Нажимая на кнопку, я даю согласие на обработку <Text style={[cs.blueLink, cs.fSemi]}>персональных данных</Text></Text>
                        </View>
                    </View>
                </View>
            </AppContainer>
        </MainContainer>

    )
}
