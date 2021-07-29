import React, { useState, createRef } from 'react'
// import RecordScreen from 'react-native-record-screen'
import { StyleSheet, TextInput, Text, View, ScrollView, Image, Keyboard, TouchableOpacity, KeyboardAvoidingView, Alert } from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'

import Loader from './Components/Loader'

const ExamAuthScreen = (props) => {

    const [loading, setLoading] = useState(false);

    const handleSubmitPress = async () => {
        /*RecordScreen.clean();

        RecordScreen.startRecording({ mic: false}).catch((error) => console.error(error));
        const res = await RecordScreen.stopRecording().catch((error) =>
            console.warn(error)
        );
        if (res) {
            const url = res.result.outputURL;
            console.log(url);
        }*/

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
                        </View>
                        <TouchableOpacity
                            style={styles.buttonStyle}
                            activeOpacity={0.5}
                            onPress={handleSubmitPress}>
                            <Text style={styles.buttonTextStyle}>ACCEPT</Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </View>
            </ScrollView>
        </View>
    );
};

export default ExamAuthScreen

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
});