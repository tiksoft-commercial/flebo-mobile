import React, { FC, useEffect } from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import AppContainer from '../../components/AppContainer';
import { cs } from '../../common/styles';
import { BackIcon } from '../../icons';
import { InputField } from '../../components/InputField';
import MainButton from '../../components/MainButton';
import { phoneMask } from '../../config/masks';
import { useAppDispatch, useAppSelector } from '../../app/base/hooks';
import { NavProps } from '../../types/common.types';
import { handleRegisterForm, resetRegisterForm, sendRegister } from '../../app/features/auth/registerSlice';
import { MainContainer } from '../../components/MainContainer';
import { BlueLink } from '../../components/BlueLink';
import { normalizePhone } from '../../utils/forms/phone/normalizePhone';

export const Register: FC<NavProps> = ({ navigation }) => {
    const dispatch = useAppDispatch()
    const { data, loading, error, success } = useAppSelector(state => state.register)

    const handleRegister = () => {
        dispatch(sendRegister({
            username: normalizePhone(data.phone)
        }))
    }
    useEffect(() => {
        if (success) {
            navigation.navigate("login")
        }
    }, [success])

    useEffect(() => {
        return () => {
            dispatch(resetRegisterForm())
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
                            <Text style={[cs.title]}>Регистрация</Text>
                            <View style={[cs.fColumn, cs.spaceM]}>
                                <View style={[cs.fColumn, cs.spaceM]}>
                                    <View style={[cs.fColumn, cs.spaceM]}>
                                        <Text style={[cs.fzS, cs.text]}>Введите номер телефона</Text>
                                        <View style={[cs.fColumn, cs.spaceS]}>
                                            <InputField type={"number-pad"} placeholder='+7' mask={phoneMask} val={data.phone} onChange={(val) => dispatch(handleRegisterForm({ key: "phone", val }))} />
                                            {
                                                error ? <Text style={[cs.fzXS, cs.fReg, cs.colorRed]}>{error}</Text> : null
                                            }
                                        </View>
                                    </View>
                                    <MainButton disabled={data.phone.length < 17} loading={loading} handlePress={handleRegister}>
                                        <Text style={[cs.txtCenter, cs.fzM, cs.colorWhite, cs.fSemi]}>Далее</Text>
                                    </MainButton>

                                </View>
                                <View style={[cs.dF, cs.fRow, cs.spaceXS, cs.jcCenter, cs.fAlCenter]}>
                                    <Text style={[cs.text]}>Уже зарегистрированы?</Text>
                                    <BlueLink title={"Войдите"} onPress={() => navigation.navigate("login")} />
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
