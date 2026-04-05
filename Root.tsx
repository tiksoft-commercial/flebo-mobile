import React, { useEffect } from 'react'
import { StatusBar } from "expo-status-bar";
import { View, Text } from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import useFonts from './hooks/useFonts';
import { cs } from './common/styles';
import { WithNetwork } from './containers/WithNetwork';
import { ModalShadow } from './components/ModalShadow';
import { ModalsContainer } from './containers/ModalsContainer';
import { useAppDispatch, useAppSelector } from './app/base/hooks';
import { getHasProfile } from './app/features/profile/profileSlice';
import { checkToken } from './app/features/auth/loginSlice';
import { deleteTokens, getTokens, storeTokens } from './utils/auth/storeTokens';
import { LoadingScreen } from './screens/LoadingScreen';
import { OrderSuccessfull } from './screens/OrderSuccessfull';
import { NavigationProp } from '@react-navigation/native';
import { RestorePasswordSuccessfull } from './screens/RestorePasswordSuccessfull';

export const Root = () => {
    const dispatch = useAppDispatch()
    const [fontsLoaded] = useFonts();
    const { token } = useAppSelector(state => state.login)
    const { success } = useAppSelector(state => state.order)
    const allAccessesAndPermissionsDefined = token.checking === false



    useEffect(() => {
        if (token.valid) {
            dispatch(getHasProfile(null))
        }
    }, [token.valid])

    useEffect(() => {
        dispatch(checkToken())
    }, [])

    if (fontsLoaded && allAccessesAndPermissionsDefined) {
        return (
            <>
                <WithNetwork>
                    <AppNavigator />
                    {/* <RestorePasswordSuccessfull navigation={{} as NavigationProp<any>} /> */}
                    <ModalsContainer />
                </WithNetwork>
                <StatusBar style={"auto"} />
            </>
        )
    }
    return <LoadingScreen />

}
