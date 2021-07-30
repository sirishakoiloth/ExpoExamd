import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button } from 'react-native';
import { Camera } from 'expo-camera';

export default function LicenseAuthScreen (props){
    const [hasPermission, setHasPermission] = useState(null);
    const [type, setType] = useState(Camera.Constants.Type.back);
  
    useEffect(() => {
      (async () => {
        const { status } = await Camera.requestPermissionsAsync();
        setHasPermission(status === 'granted');
      })();
    }, []);
  
    if (hasPermission === null) {
      return <View />;
    }
    if (hasPermission === false) {
      return <Text>No access to camera</Text>;
    }

    const goToAuth = () => {

    };

    return (
      <View style={styles.container}>
        <Camera style={styles.camera} type={type}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}>   
              <TouchableOpacity
                style={styles.takePictureButton}
                onPress={/*() => {
                    /*setType(
                      type === Camera.Constants.Type.back
                        ? Camera.Constants.Type.front
                        : Camera.Constants.Type.back
                    );*/
                  //} 
                  () => {
                      props.navigation.navigate('ExamAuthScreen', { idVerified: 'true'});
                  }
                }>

              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </Camera>
      </View>
    );
}
  
const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    camera: {
      flex: 1,
    },
    buttonContainer: {
      flex: 1,
      backgroundColor: 'transparent',
      flexDirection: 'row',
      margin: 20,
    },
    button: {
      flex: 1,
      marginBottom: 100,
      alignSelf: 'flex-end',
      alignItems: 'center',
    },
    takePictureButton: {
        backgroundColor: 'white',
        width: 50,
        height: 50,
        borderRadius: 100,
    },
    text: {
      fontSize: 18,
      color: 'white',
    },
});