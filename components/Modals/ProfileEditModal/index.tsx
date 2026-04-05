import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from "../../../app/base/hooks";
import { Modal, StyleSheet, Text, TouchableOpacity, View, } from "react-native";
import { cs } from "../../../common/styles";
import { InputField } from '../../InputField';
import { containerStyles } from '../../AppContainer';
import WhiteBordered from '../../WhiteBordered';
import MainButton from '../../MainButton';
import { handleProfileEditModal } from '../../../app/features/modals/modalsSlice';
import { editProfile, checkValidForm, handleEditProfileTextFields, setDefaultProfileForm } from '../../../app/features/profile/profileSlice';
import { ProfileEditReq } from '../../../types/api/user.api.types';
import { dateMask, EMAIL } from '../../../config/masks';
import { correctFormDate } from '../../../utils/forms/dates/correctFormDate';
import { normalizeDate } from '../../../utils/forms/dates/normalizeDate';

const ProfileEditModal = () => {
    const dispatch = useAppDispatch()
    const { profileEditModal } = useAppSelector(state => state.modals)
    const { errors, edit_form: { text_fields, select_fields, available_cities, available_genders, state, }, data } = useAppSelector(state => state.profile)

    const formTextFieldsAndDataEqual =
        data.first_name === text_fields.first_name &&
        data.last_name === text_fields.last_name &&
        normalizeDate(data.dob) === text_fields.dob &&
        data.subname === text_fields.subname &&
        data.email === text_fields.email

    const passwordsNotValid = text_fields.password !== text_fields.accept_password
    const passwordsFilled = text_fields.password && text_fields.accept_password
    const emailIsValid = EMAIL.test(text_fields.email)

    const handleSendEditProfile = () => {
        const preparedReq: ProfileEditReq = {
            first_name: text_fields.first_name,
            last_name: text_fields.last_name,
            subname: text_fields.subname,
            gender: select_fields.gender === 1 ? true : false,
            city: select_fields.city.toString(),
            dob: text_fields.dob,
            email: text_fields.email,
        }

        if (text_fields.password !== undefined && text_fields.password?.length > 0) {
            preparedReq.password = text_fields.password
        }
        dispatch(editProfile(preparedReq))
    }

    const handleModal = () => {
        dispatch(handleProfileEditModal())
    }

    useEffect(() => { dispatch(checkValidForm()) }, [text_fields, select_fields])

    useEffect(() => {
        console.log(`first_name - ${text_fields.first_name} | ${data.first_name}`);
        console.log(`last_name - ${text_fields.last_name} | ${data.last_name}`);
        console.log(`subname - ${text_fields.subname} | ${data.subname}`);
        console.log(`dob - ${text_fields.dob} | ${normalizeDate(data.dob)}`);
        console.log(`Text Data equals - ${formTextFieldsAndDataEqual}`);
        

    }, [text_fields])

    useEffect(() => {
        return () => {
            dispatch(setDefaultProfileForm())
        }
    }, [])

    return (
        <Modal style={{ position: "relative" }} animationType={"slide"} visible={profileEditModal} transparent={true}>
            <WhiteBordered onOutsideClick={handleModal} isModal style={{ paddingBottom: 20, position: "relative" }}>
                <View style={[cs.flexOne, styles.profileDataBlock, cs.fColumnBetw, cs.spaceXXL]}>
                    <View style={[cs.fRowBetw, cs.fAlCenter]}>
                        <TouchableOpacity onPress={handleModal}>
                            <Text
                                style={[cs.fzM, cs.fSemi, cs.blueLink]}>Закрыть</Text>
                        </TouchableOpacity>
                        <View style={[cs.fAlCenter]}>
                            <Text style={[cs.fzM, { fontFamily: cs.title.fontFamily, fontSize: 24 }]}>Личные данные</Text>
                        </View>
                        <View style={{ flex: 0.4 }}></View>
                    </View>
                    <View style={[styles.profileDataContent, cs.spaceM]}>
                        <View style={[cs.fColumn, cs.spaceM]}>
                            <Text style={[cs.fzS, cs.text]}>Измените личные данные</Text>
                            <InputField placeholder='Имя' val={text_fields.first_name} onChange={(val) => dispatch(handleEditProfileTextFields({ key: "first_name", val }))} />
                            <InputField placeholder='Фамилия' val={text_fields.last_name} onChange={(val) => dispatch(handleEditProfileTextFields({ key: "last_name", val }))} />
                            <InputField placeholder='Отчество' val={text_fields.subname} onChange={(val) => dispatch(handleEditProfileTextFields({ key: "subname", val }))} />
                            <InputField type={"number-pad"} mask={dateMask} placeholder='Дата рождения' val={text_fields.dob} onChange={(val) => dispatch(handleEditProfileTextFields({ key: "dob", val }))} />
                            <InputField hideValue placeholder='Придумайте пароль' val={text_fields.password || ""} onChange={(val) => dispatch(handleEditProfileTextFields({ key: "password", val }))} />
                            <InputField hideValue placeholder='Подтвердите пароль' val={text_fields.accept_password || ""} onChange={(val) => dispatch(handleEditProfileTextFields({ key: "accept_password", val }))} />
                            <View style={[cs.fColumn, cs.spaceS]}>
                                <InputField placeholder='E-mail' val={text_fields.email} onChange={(val) => dispatch(handleEditProfileTextFields({ key: "email", val }))} />
                                {
                                    errors.edit_profile ? <Text style={[cs.fzXS, cs.fReg, cs.colorRed]}>{errors.edit_profile}</Text> : null
                                }
                            </View>
                            <MainButton loading={state.sending} disabled={(passwordsFilled ? passwordsNotValid : (formTextFieldsAndDataEqual || passwordsNotValid)) || !emailIsValid} handlePress={handleSendEditProfile}>
                                <Text style={[cs.txtCenter, cs.fzM, cs.colorWhite, cs.fSemi]}>Сохранить</Text>
                            </MainButton>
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
export default ProfileEditModal;