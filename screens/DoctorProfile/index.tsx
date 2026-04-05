import React, { FC, useEffect, useRef, useState } from 'react'
import { StyleSheet, View, Text, ScrollView, TextInput, TouchableOpacity, ImageBackground, FlatList, FlatListComponent, FlatListProps } from "react-native";
import AppContainer, { containerStyles } from '../../components/AppContainer';
import { cs } from '../../common/styles';
import { ArrowBlockLeft, ArrowBlockRight, ArrowRight, BackIcon, DocsIcon, DoctorThingIcon, HistoryIcon, MenuIcon, PenDrawedIcon, PenDrawedUnderIcon, PlanIcon, ProfileIcon, SearchIcon } from '../../icons';
import { InputField } from '../../components/InputField';
import MainButton from '../../components/MainButton';
import { phoneMask } from '../../config/masks';
import { useAppDispatch, useAppSelector } from '../../app/base/hooks';
import { handleLoginForm } from '../../app/features/auth/loginSlice';
import { NavProps } from '../../types/common.types';
import { MainContainer } from '../../components/MainContainer';
import { ServiceItem } from '../../components/ServiceItem';
import { ResultItem } from '../../components/ResutItem';
import { DoctorItem } from '../../components/DoctorItem';
import { ServiceBigItem } from '../../components/ServiceBigItem';
import { HistoryItem } from '../../components/HistoryItem';
import { BlueLink } from '../../components/BlueLink';
import { RouteProp } from '@react-navigation/native';
import { getDoctorById } from '../../app/features/doctors/doctorSlice';
import { SkeletonContainer } from 'react-native-skeleton-component';
import { SkeletonView } from '../../components/SkeletonView';
import Carousel from 'react-native-reanimated-carousel';
import { DoctorsSlider } from '../../components/DoctorsSlider';
import OrderModal from '../../components/Modals/OrderModal';
const DoctorImage = require('../../assets/images/doctor.jpg')



export const DoctorProfile: FC<NavProps & { route: any }> = ({ navigation, route }) => {
    const dispatch = useAppDispatch()
    const { loading } = useAppSelector(state => state.doctor)
    const { all } = useAppSelector(state => state.doctors)
    const [currentSlide, setCurrentSlide] = useState(0)
    const sliderRef = useRef<any>(null)

    useEffect(() => {
        const doctorId = route.params?.id
        dispatch(getDoctorById(doctorId))
    }, [])

    return (
        <ScrollView>
            <MainContainer>
                <AppContainer style={[cs.fColumn, cs.spaceXL]}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <BackIcon />
                    </TouchableOpacity>
                    <Text style={[cs.title]}>Врач</Text>
                    <View style={[cs.fColumn, { gap: 64 }]}>
                        <View style={[cs.fColumn, cs.spaceXL]}>
                            <View style={[cs.fColumn, cs.spaceM]}>
                                <View style={[cs.fRowBetw, cs.spaceS]}>
                                    {
                                        loading ?
                                            <SkeletonContainer>
                                                <SkeletonView width={88} height={88} />
                                                <SkeletonView style={{ flex: 1 }} width={"100%"} height={88} />
                                            </SkeletonContainer> :
                                            <>
                                                <View style={[{ overflow: "hidden", borderRadius: 10 }]}>
                                                    <ImageBackground style={[{ width: 88, height: 88 }]} resizeMode={"cover"}
                                                        source={DoctorImage} />
                                                </View>
                                                <View style={[cs.fColumn, cs.jcCenter, { borderColor: "#0BA0B5", borderWidth: 1, borderRadius: 15, flex: 1, paddingHorizontal: 24 }]}>
                                                    <Text style={[cs.text]}>Профессиональный стаж</Text>
                                                    <Text style={[cs.subTitle, { color: cs.blueLink.color }]}>15 лет</Text>
                                                </View>
                                            </>
                                    }


                                </View>
                                {
                                    loading ?
                                        <SkeletonContainer style={[cs.fColumn, cs.spaceXS]} >
                                            <SkeletonView width={"100%"} height={53} />
                                        </SkeletonContainer> :
                                        <View style={[cs.fColumn]}>
                                            <Text style={[cs.fSemi, cs.fzM]}>Чатинян Гарик Артурович</Text>
                                            <Text style={[cs.fReg, cs.fzS]}>Стаж 6 лет</Text>
                                            <View style={[cs.spaceXS, cs.fAlCenter, cs.fRow]}>
                                                <DoctorThingIcon />
                                                <Text style={[cs.fReg, cs.fzS]}>Врач-флеболог</Text>
                                            </View>
                                        </View>

                                }


                            </View>
                            {


                                <View style={[cs.fColumn, cs.spaceM]}>
                                    {
                                        loading ?
                                            <SkeletonContainer style={[cs.fColumn]} >
                                                <SkeletonView width={"100%"} height={150} />
                                                <SkeletonView width={"100%"} height={60} />
                                            </SkeletonContainer> :
                                            <>
                                                <View style={[cs.fColumn, cs.spaceM, cs.bgGray, { padding: 24, borderRadius: 30 }]}>
                                                    <View style={[cs.fRowBetw, cs.spaceS, cs.fAlCenter]}>
                                                        <Text style={[cs.fMed, cs.fzXL]}>Стоимость услуг</Text>
                                                        <Text style={[cs.fMed, cs.fzXS, cs.colorGray]}>Цена, Р</Text>
                                                    </View>
                                                    <View style={[cs.fRowBetw, cs.spaceS, cs.fAlCenter]}>
                                                        <Text style={[cs.fReg, cs.fzS]}>Первичный приём</Text>
                                                        <Text style={[cs.fReg, cs.fzS]}>2 400</Text>
                                                    </View>
                                                    <Text style={[cs.colorGray, cs.fzXS, cs.fReg]}>Актуальную информацию можно уточнить по телефону: 8 800 555 3 555 (звонок бесплатный).</Text>
                                                </View>
                                                <MainButton handlePress={() => { }}><Text style={[cs.colorWhite, cs.fSemi, cs.fzM]}>Записаться</Text></MainButton>
                                            </>

                                    }
                                </View>
                            }

                        </View>
                        {
                            loading ?
                                <View style={[cs.fColumn, cs.spaceS]}>
                                    <SkeletonContainer>
                                        <SkeletonView width={"100%"} height={80} />
                                        <SkeletonView width={"100%"} height={80} />
                                    </SkeletonContainer>
                                </View>
                                :
                                <>
                                    <View style={[cs.fColumn, cs.spaceL]}>
                                        <Text style={[cs.colorDark, cs.fzXL, cs.fBold]}>Образование</Text>
                                        <Text style={[cs.text]}>Ординатура по специальности нейрохирургия под руководством проф. Ш.М. Сафина на кафедре нейрохирургии БГМУ.</Text>
                                    </View>
                                    <View style={[cs.fColumn, cs.spaceL]}>
                                        <Text style={[cs.colorDark, cs.fzXL, cs.fBold]}>Дополнительное образование:</Text>
                                        <Text style={[cs.text]}>2020 г. Профессиональная программа "Нейрохирургия", Сертификационный курс по специальности «нейрохирургия», Российская Медицинская Академия Последипломного образования</Text>
                                    </View>
                                    <View style={[cs.fColumn, cs.spaceL]}>
                                        <Text style={[cs.colorDark, cs.fzXL, cs.fBold]}>Специализация:</Text>
                                        <Text style={[cs.text]}>Лечение геморроя метолом латексного лигирования геморроидальных узлов
                                            Удаление хронической анальной трещины
                                            Современные методы консервативной терапии трещин</Text>
                                    </View>
                                    <View style={[cs.fColumn, cs.spaceXL]}>
                                        <View style={[cs.fColumn, cs.fAlCenter, cs.spaceM]}>
                                            <Text style={[cs.subTitle, cs.colorDark, cs.txtCenter, { maxWidth: 218 }]}>Другие специалисты нашей клиники</Text>
                                            <Text style={[cs.text, cs.txtCenter]}>Приём пациентов ведут высококвалифицированные врачи, за плечами которых длительная практика и широкие знания в своей сфере.</Text>
                                        </View>
                                        <View style={[cs.fColumn, cs.spaceXL]}>
                                            <DoctorsSlider navigation={navigation} />
                                            <View style={[cs.fAlCenter]}>
                                                <BlueLink onPress={() => navigation.navigate("doctors")} title={"Смотреть всех врачей"} />
                                            </View>
                                        </View>
                                    </View>
                                </>
                        }
                    </View>
                </AppContainer>
            </MainContainer >
            <OrderModal navigation={navigation} />
        </ScrollView >
    )
}

