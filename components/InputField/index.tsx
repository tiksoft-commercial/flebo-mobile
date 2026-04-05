import React, { FC, useState } from 'react'
import { View, StyleSheet, TextInput, KeyboardType, Text, TouchableOpacity, TouchableWithoutFeedback } from 'react-native'
import MaskInput, { Mask } from 'react-native-mask-input'
import { cs } from '../../common/styles'
import { EyeClosed, EyeOpened } from '../../icons'

type InputFieldProps = {
    mask?: string | RegExp | RegExp[] | (string | RegExp)[],
    idInput?: string,
    error?: string,
    placeholder?: string,
    readOnly?: boolean
    hideValue?: boolean
    type?: KeyboardType
    val: string,
    disabled?: boolean,
    onChange: (val: string, unmasked?: string) => void
    onPress?: () => void

}
export const InputField: FC<InputFieldProps> = ({ mask, placeholder, readOnly, disabled, val, onPress, type, onChange, idInput, error, hideValue }) => {
    const [focused, setFocused] = useState(false)
    const [hiddenVal, setHiddenVal] = useState(hideValue || false)


    if (mask) {
        return (
            <MaskInput
                mask={mask as Mask}
                value={val}
                secureTextEntry={hideValue}
                readOnly={readOnly}
                keyboardType={type}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                nativeID={idInput}
                onChangeText={onChange}
                accessibilityLabelledBy={idInput}
                placeholder={placeholder}
                style={[styles.inputField, cs.inputText, cs.fzM, (val.length > 0 ? cs.filledBorderColor : null), (focused ? cs.focusedInput : null), (error ? [cs.errBorderColor, cs.colorRed] : null)]} />
        )
    }

    return (
        <TouchableWithoutFeedback onPress={onPress}>
            <View style={[cs.pRel]}>
                {
                    hideValue !== undefined && val.length > 0 ?
                        <TouchableOpacity
                            onPress={() => setHiddenVal(!hiddenVal)}
                            style={[cs.pAbs, cs.fCenterCol, { height: 30, width: 30, zIndex: 3, right: "8%", top: "50%", transform: [{ translateY: -15 }] }]}>
                            {
                                !hiddenVal ?
                                    <EyeClosed /> : <EyeOpened />
                            }
                        </TouchableOpacity>
                        : null}
                <TextInput
                    onPress={!disabled ? onPress : undefined}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    value={val}
                    readOnly={readOnly}
                    keyboardType={type}
                    secureTextEntry={hiddenVal}
                    nativeID={idInput}
                    onChangeText={onChange}
                    accessibilityLabelledBy={idInput}
                    placeholder={placeholder}
                    style={[styles.inputField, cs.inputText, (disabled ? { backgroundColor: "#EBEBEB", color: "#CBCBCB" } : null), (val ? { color: "black" } : null), cs.fzM, (val.length > 0 ? cs.filledBorderColor : null), (focused ? cs.focusedInput : null), (error ? [cs.errBorderColor, cs.colorRed] : null)]} />
            </View>
        </TouchableWithoutFeedback>


    )
}
const styles = StyleSheet.create({
    inputField: {
        height: 60,
        paddingHorizontal: 28,
        borderStyle: "solid",
        borderRadius: 18,
        borderCurve: "continuous",
        borderWidth: 1,
        borderColor: "#A9A9A9"
    },
})