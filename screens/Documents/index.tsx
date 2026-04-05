import React, { FC, useEffect, useState } from 'react'
import { StyleSheet, View, Text, ScrollView, TextInput, TouchableOpacity, ImageBackground } from "react-native";
import AppContainer from '../../components/AppContainer';
import { cs } from '../../common/styles';
import { ArrowDownIcon, ArrowRight, BackIcon, DocsIcon, DoctorThingIcon, HistoryIcon, MenuIcon, PenDrawedIcon, PenDrawedUnderIcon, PlanIcon, ProfileIcon, SearchIcon } from '../../icons';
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
import { SkeletonContainer } from 'react-native-skeleton-component';
import { SkeletonView } from '../../components/SkeletonView';
import { DropDown } from '../../components/DropDown';
import { RefreshContainer } from '../../components/RefreshContainer';
import { useRefresh } from '../../hooks/useRefresh';
import { documentsTypes, getAllDocuments, incrementDocumentsPart, resetDocumentsPart, resetListDocuments, setCurrentTypeId } from '../../app/features/documents/documentsSlice';
import { DocumentType } from '../../types/entities/documents.types';
import { usePagination } from '../../hooks/usePagination';


const pagLoading = false

export const Documents: FC<NavProps> = ({ navigation }) => {
    const dispatch = useAppDispatch()
    const [filterOpened, setFilterOpened] = useState(false)
    const { documents } = useAppSelector(state => state)
    const { refreshing, sendRefresh } = useRefresh()
    const { all, current_type_id } = useAppSelector(state => state.documents)



    const [loadHistory, loadMore] = usePagination(
        () => {
            const documentName = String(documentsTypes.find(item => item.id === current_type_id)?.name)
            if (!all.loading) {
                dispatch(getAllDocuments({ part: documents.all.part, document_type: documentName as DocumentType }))
            }
        },
        () => {
            dispatch(incrementDocumentsPart())
        },
        {
            part: all.part,
            can_more: all.can_next,
            items: all.items,
            loading: all.part_loading
        }
    )

    useEffect(() => {
        loadHistory()
    }, [all.part])

    useEffect(() => {
        dispatch(resetListDocuments())
        dispatch(resetDocumentsPart())
    }, [current_type_id])

    useEffect(() => {
        console.log(all.loading);
    }, [all.items])
    useEffect(() => {
        return () => {
            dispatch(resetListDocuments())
            dispatch(resetDocumentsPart())
            dispatch(setCurrentTypeId(1))
        }
    }, [])

    return (
        <RefreshContainer refreshing={refreshing} onRefresh={sendRefresh} style={{ minHeight: "100%" }}>
            <MainContainer>
                <AppContainer style={[cs.fColumn, cs.spaceXL]}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <BackIcon />
                    </TouchableOpacity>
                    <Text style={[cs.title]}>Документы</Text>
                    <View style={[cs.fColumn, cs.spaceM]}>
                        {
                            !all.loading ?
                                <View style={[cs.fRow, cs.fAlCenter, cs.spaceXS, { position: "relative", zIndex: 1 }]}>
                                    <TouchableOpacity onPress={() => setFilterOpened(!filterOpened)} style={[cs.fRow, cs.fAlCenter, cs.spaceXS]}>
                                        <Text style={[cs.text]}>{documentsTypes.find(item => item.id === current_type_id)?.name}</Text>
                                        <ArrowDownIcon />
                                    </TouchableOpacity>

                                    {
                                        filterOpened ?
                                            <DropDown
                                                style={{ top: "150%", maxWidth: 200 }}
                                                fieldTextKey={"name"}
                                                current={current_type_id}
                                                placeholder={!current_type_id ? "Выберите тип док-ов" : documentsTypes.find(item => item.id === current_type_id)?.name}
                                                handleFocused={() => setFilterOpened(!filterOpened)}
                                                selectHandler={(id) => dispatch(setCurrentTypeId(id))}
                                                items={documentsTypes.filter(item => item.id !== current_type_id)}
                                            /> : null
                                    }

                                </View> : null}

                        <View style={[cs.fColumn, cs.spaceM]}>
                            <SkeletonContainer>
                                {
                                    all.loading ?
                                        <SkeletonContainer>
                                            <SkeletonView width={"100%"} height={152} />
                                            <SkeletonView width={"100%"} height={152} />
                                        </SkeletonContainer> :
                                        all.items.length ?
                                            all.items.map(item => (
                                                <ResultItem {...item} />
                                            )) : <Text style={[cs.fReg]}>Здесь пока ничего нет.</Text>
                                }
                            </SkeletonContainer>

                        </View>
                        {
                            !all.loading && !all.part_loading && all.can_next && all.items.length ? <View style={[cs.fAlCenter]}>
                                <TouchableOpacity onPress={loadMore} style={[{ width: 180, paddingVertical: 6 }]}>
                                    <Text style={[cs.blueLink, cs.fSemi]}>Загрузить еще документы</Text>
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
        </RefreshContainer >
    )
}

const styles = StyleSheet.create({
    search: {
        height: 60,
        paddingHorizontal: 20
    }
})