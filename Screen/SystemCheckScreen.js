import React, { useState, createRef } from 'react'
import { StyleSheet, TextInput, Text, View, ScrollView, Image, Keyboard, TouchableOpacity, KeyboardAvoidingView, Alert } from 'react-native'

import * as Location from 'expo-location'
import * as Camera from 'expo-camera'
import { Audio } from 'expo-av'

import AsyncStorage from '@react-native-async-storage/async-storage'

import Loader from './Components/Loader'

async function checkSystemPermissions(){
    checkLocationPermission();
    checkCameraPermission();
    checkVoicePermission();
}

async function checkLocationPermission(){
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted'){
        alert('Permission to access location was denied')
    } else {
        alert('Permission to access location was granted')
    }
}

async function checkCameraPermission(){
    let { status } = await Camera.requestPermissionsAsync();
    if (status !== 'granted'){
        alert('Permission to access camera was denied')
    } else {
        alert('Permission to access camera was granted')
    }
}

async function checkVoicePermission(){
    let { status } = await Audio.requestPermissionsAsync();
    if (status !== 'granted'){
        alert('Permission to access voice was denied')
    } else {
        alert('Permission to access voice was granted')
    }
}

const SystemCheckScreen = (props) => {

    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState(null);
    
    // Permission Constants
    const[locPerm, setLocPerm] = useState(false);
    const[camPerm, setCamPerm] = useState(false);
    const[voiPerm, setVoiPerm] = useState(false);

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
                        <TouchableOpacity
                            style={styles.buttonStyle}
                            activeOpacity={0.5}
                            onPress={checkSystemPermissions}>
                            <Text style={styles.buttonTextStyle}>SYSTEM CHECK</Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </View>
            </ScrollView>
        </View>
    );
}

export default SystemCheckScreen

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