import React, { useState, createRef } from 'react'
import { StyleSheet, TextInput, Text, View, ScrollView, Image, Keyboard, TouchableOpacity, KeyboardAvoidingView, Alert } from 'react-native'
import { CheckBox } from 'react-native-elements'

import AsyncStorage from '@react-native-async-storage/async-storage'

import Loader from './Components/Loader'

const PrivacyPolicyScreen = (props) => {

    const [loading, setLoading] = useState(false);
    const [isSelected, setSelection] = useState(false);

    const handleSubmitPress = () => {
        if (!isSelected){
            alert("Must accept the privacy policy");
            return;
        }
        props.navigation.navigate('ExamRulesScreen');
    };

    return (
        <View style={styles.mainBody}>
            <Loader loading={loading}/>
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{
                    flex: 1,
                    justifyContent: 'center',
                    alignContent: 'center',
                }}> 
                <View>
                    <KeyboardAvoidingView enabled>
                        <View style={{alignItems: 'center'}}>
                            <Image
                                source={require('../Image/aboutreact.png')}
                                style={{
                                    width: '75%',
                                    height: 200,
                                    resizeMode: 'contain',
                                    margin: -30,
                                }}
                            />
                            <View style={styles.checkboxContainer}>
                                <CheckBox
                                    title='Accept Privacy Policy'
                                    checked={isSelected}
                                    onPress={() => setSelection(!isSelected)}
                                />
                            </View>
                        </View>
                        <TouchableOpacity
                            style={styles.buttonStyle}
                            activeOpacity={0.5}
                            onPress={handleSubmitPress}>
                            <Text style={styles.buttonTextStyle}>NEXT</Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </View>
            </ScrollView>
        </View>
    );
};

export default PrivacyPolicyScreen

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#307ecc',
        alignContent: 'center',
    },
    SectionStyle: {
        flexDirection: 'row',
        height: 40,
        marginTop: 20,
        marginLeft: 35,
        marginRight: 35,
        margin: 10,
    },
    buttonStyle: {
        backgroundColor: '#7DE24E',
        borderWidth: 0,
        color: '#FFFFFF',
        borderColor: '#7DE24E',
        height: 40,
        alignItems: 'center',
        borderRadius: 30,
        marginLeft: 35,
        marginRight: 35,
        marginTop: 20,
        marginBottom: 25,
    },
    buttonTextStyle: {
        color: '#FFFFFF',
        paddingVertical: 10,
        fontSize: 16,
    },
    headerTextStyle: {
        color: '#FFFFFF',
        paddingVertical: 10,
        fontSize: 24,
    },
    infoTextStyle: {
        color: '#FFFFFF',
        paddingVertical: 10,
        fontSize: 16,
    },
    inputStyle: {
        flex: 1,
        color: 'white',
        paddingLeft: 15,
        paddingRight: 15,
        borderWidth: 1,
        borderRadius: 30,
        borderColor: '#dadae8',
    },
    errorTextStyle: {
        color: 'red',
        textAlign: 'center',
        fontSize: 14,
    },
    checkboxContainer: {
        flexDirection: "row",
        marginBottom: 20,
    },
});