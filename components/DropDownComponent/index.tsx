import React, { FC, ReactNode, useEffect, useState } from 'react';
import { StyleSheet, View, Text, ViewStyle } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { CheckedMark, DropDownIcon } from '../../icons';
import { SelectFieldProps } from '../SelectField';
import { cs } from '../../common/styles';

type DropDownProps = Pick<SelectFieldProps, "current" | "fieldTextKey" | "placeholder" | "items"> & {
    style?: ViewStyle | ViewStyle[],
    disabled?: boolean,
    valueField?: string,
    renderItem?: (item: any) => any
    selectHandler: (item: any) => any

}



const DropdownComponent: FC<DropDownProps> = ({ current, disabled, renderItem, fieldTextKey, valueField = "id", selectHandler, placeholder, items, style }) => {
    const onRenderItem = renderItem ?
        renderItem :
        (item: any) => {
            return (
                <View style={dropDownStyles.item}>
                    <Text style={[dropDownStyles.textItem, cs.fMed]}>{item[String(fieldTextKey)]}</Text>
                    {item.id === current && (
                        <CheckedMark />
                    )}
                </View>
            );
        };

    return (
        <Dropdown
            style={[dropDownStyles.dropdown, (disabled ? { backgroundColor: "#EBEBEB" } : null)]}
            containerStyle={{ borderRadius: 10, overflow: "hidden" }}
            placeholderStyle={[dropDownStyles.placeholderStyle, cs.fMed, (disabled ? { color: "#CBCBCB" } : null)]}
            selectedTextStyle={[dropDownStyles.selectedTextStyle, cs.fMed]}
            inputSearchStyle={[dropDownStyles.inputSearchStyle,]}
            iconStyle={dropDownStyles.iconStyle}
            data={items}
            maxHeight={300}
            labelField={String(fieldTextKey)}
            valueField={valueField}
            disable={disabled}
            placeholder={placeholder}
            value={current}
            autoScroll={false}
            onChange={item => {
                selectHandler(item[valueField])
            }}
            renderItem={onRenderItem}
            renderRightIcon={() => (
                <DropDownIcon height={6} width={12} />
            )}
        />

    );
};

export default DropdownComponent;

export const dropDownStyles = StyleSheet.create({
    dropdown: {
        height: 60,
        paddingHorizontal: 28,
        borderStyle: "solid",
        borderRadius: 18,
        borderCurve: "continuous",
        borderWidth: 1,
        borderColor: "#A9A9A9",
    },
    icon: {
        marginRight: 5,
    },
    item: {
        paddingVertical: 17,
        paddingHorizontal: 28,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItem: {
        flex: 1,
        fontSize: 16,
    },
    placeholderStyle: {
        fontSize: 16,
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});