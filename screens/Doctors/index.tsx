import React, { FC, useEffect } from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import AppContainer from '../../components/AppContainer';
import { cs } from '../../common/styles';
import { useAppDispatch, useAppSelector } from '../../app/base/hooks';
import { NavProps } from '../../types/common.types';
import { MainContainer } from '../../components/MainContainer';
import { DoctorItem } from '../../components/DoctorItem';
import { getAllDoctors, incrementDoctorsPart, resetListDoctors, resetPartDoctors } from '../../app/features/doctors/doctorsSlice';
import { SkeletonContainer } from 'react-native-skeleton-component';
import { SkeletonView } from '../../components/SkeletonView';
import { useRefresh } from '../../hooks/useRefresh';
import { RefreshContainer } from '../../components/RefreshContainer';
import OrderModal from '../../components/Modals/OrderModal';
import { usePagination } from '../../hooks/usePagination';

const DoctorImage = require('../../assets/images/doctor.jpg')

export const Doctors: FC<NavProps> = ({ navigation }) => {
    const dispatch = useAppDispatch()
    const { all } = useAppSelector(state => state.doctors)
    const { sendRefresh, refreshing } = useRefresh()
    const [loadDoctors, loadMore] = usePagination(
        () => {
            if (!all.loading) {
                dispatch(getAllDoctors({ part: all.part }))
            }
        },
        () => {
            dispatch(incrementDoctorsPart())
        },
        {
            part: all.part,
            can_more: all.can_next,
            items: all.items,
            loading: all.part_loading
        }
    )

    useEffect(() => {
        loadDoctors()
    }, [all.part])

    useEffect(() => {
        return () => {
            dispatch(resetListDoctors())
            dispatch(resetPartDoctors())
        }
    }, [])

    return (
        <RefreshContainer onRefresh={sendRefresh} refreshing={refreshing}>
            <MainContainer>
                <AppContainer style={[cs.fColumn, cs.spaceXL]}>
                    <Text style={[cs.title]}>Список врачей</Text>
                    <View style={[cs.fColumn, cs.spaceM]}>
                        <View style={[cs.fColumn, cs.spaceM]}>
                            {
                                all.loading ?
                                    <SkeletonContainer>
                                        <SkeletonView width={"100%"} height={189} />
                                        <SkeletonView width={"100%"} height={189} />
                                    </SkeletonContainer> :
                                    all.items.length ?
                                        all.items.map(item => (
                                            <DoctorItem navigation={navigation} {...item} />
                                        ))
                                        : <Text style={[cs.fReg]}>Здесь пока ничего нет.</Text>
                            }
                        </View>
                        {
                            !all.loading && !all.part_loading && all.can_next && all.items.length ? <View style={[cs.fAlCenter]}>
                                <TouchableOpacity onPress={loadMore} style={[{ width: 154, paddingVertical: 6 }]}>
                                    <Text style={[cs.blueLink, cs.fSemi]}>Загрузить еще врачей</Text>
                                </TouchableOpacity>
                            </View> : null

                        }
                        {
                            all.part_loading ?
                                <View style={[cs.fColumn, cs.spaceS]}>
                                    <SkeletonContainer>
                                        <SkeletonView width={"100%"} height={70} />
                                        <SkeletonView width={"100%"} height={70} />
                                    </SkeletonContainer>
                                </View> : null
                        }
                    </View>
                </AppContainer>
            </MainContainer >
            <OrderModal navigation={navigation} />
        </RefreshContainer >
    )
}

const styles = StyleSheet.create({
    search: {
        height: 60,
        paddingHorizontal: 20
    }
})