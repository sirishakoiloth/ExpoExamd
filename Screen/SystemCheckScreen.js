import React, { useState, createRef, useEffect } from 'react'
import { StyleSheet, TextInput, Text, View, ScrollView, Image, Keyboard, TouchableOpacity, KeyboardAvoidingView, Alert } from 'react-native'

import * as Location from 'expo-location'
import * as Camera from 'expo-camera'
import { Audio } from 'expo-av'

import AsyncStorage from '@react-native-async-storage/async-storage'

import Loader from './Components/Loader'

let lp = false;
let cp = false;
let vp = false;

/*async function checkLocationPermission(){
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted'){
        alert("loc denied");
        lp = true;
    } else {
        alert("loc granted");
        Location.requestForegroundPermissionsAsync();
        lp = false;
    }
}

async function checkCameraPermission(){
    let { status } = await Camera.requestPermissionsAsync();
    if (status !== 'granted'){
        alert("cam denied");
        cp = true;
    } else {
        alert("cam granted");
        Camera.requestPermissionsAsync();
        cp = false;
    }
}

async function checkVoicePermission(){
    let { status } = await Audio.requestPermissionsAsync();
    if (status !== 'granted'){
        alert("voice denied");
        vp = true;
    } else {
        alert("voice granted");
        Audio.requestPermissionsAsync();
        vp = false;
    }
}*/

const SystemCheckScreen = (props) => {

    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState(null);
    
    // Permission Constants
    const[locPerm, setLocPerm] = useState(false);
    const[camPerm, setCamPerm] = useState(false);
    const[voiPerm, setVoiPerm] = useState(false);
    
    const TIME_MS = 1000;

    // check for permissions
    useEffect(() => {
        (async() => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if ( status !== 'granted'){
                //alert("Location access was denied. Please allow access in settings");
                setLocPerm(false);
                return;
            } else {
                setLocPerm(true);
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })();
    }, []);

    useEffect(() => {
        (async() => {
            let { status } = await Camera.requestPermissionsAsync();
            if ( status !== 'granted'){
                //alert("Camera access was denied. Please allow access in settings");
                setCamPerm(false);
                return;
            } else{
                setCamPerm(true);
            }
        })();
    }, []);

    useEffect(() => {
        (async() => {
            let { status } = await Audio.requestPermissionsAsync();
            if ( status !== 'granted'){
                //alert("Audio access was denied. Please allow access in settings");
                setVoiPerm(false);
                return;
            } else {
                setVoiPerm(true);
            }
        })();
    }, []);

    const checkSystemPermissions = () => {

        let description = "";

        if (locPerm && camPerm && voiPerm){
            description = "You have allowed access to all of the required permissions. You may now click next to continue your exam.";
        } else {
            description = "You must allow access to ";
            if (!locPerm && camPerm && voiPerm) description += "location";
            if (locPerm && !camPerm && voiPerm) description += "camera";
            if (locPerm && camPerm && !voiPerm) description += "voice";
            if (!locPerm && !camPerm && voiPerm) description += "location and camera";
            if (locPerm && !camPerm && !voiPerm) description += "camera and voice";
            if (!locPerm && camPerm && !voiPerm) description += "location and voice";
            if (!locPerm && !camPerm && !voiPerm) description += "location, camera, and voice";

            description += " to continue. Please do so in settings.";
        }

        Alert.alert(
            "System Check",
            description
        );
    };


    // REMOVE THE EXCLAMATION POINT
    const toPrivacyPolicy = () => {
        if (locPerm && camPerm && voiPerm){
            props.navigation.navigate('PrivacyPolicyScreen');
        } else {
            Alert.alert(
                "Cannot Continue",
                "You have not allowed all permissions! Please continue the system check to continue."
            );
        }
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
                        <TouchableOpacity
                            style={styles.buttonStyle}
                            activeOpacity={0.5}
                            onPress={checkSystemPermissions}>
                            <Text style={styles.buttonTextStyle}>SYSTEM CHECK</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.buttonStyle}
                            activeOpacity={0.5}
                            onPress={toPrivacyPolicy}>
                            <Text style={styles.buttonTextStyle}>NEXT</Text>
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
    deniedText: {

    },
    acceptedText: {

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