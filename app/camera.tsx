import { CameraView, CameraType, useCameraPermissions} from 'expo-camera';
import { useState, useRef} from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [image, setImage] = useState('');
  const cameraRef = useRef(null);

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  async function snapPhoto(){
    if(cameraRef.current){
      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
        base64: false,
      });
      setImage(photo.uri);
      console.log(photo.uri);
    }
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View style={styles.container}>
      {image ? 
      <>
      <Image style={{width: '100%', aspectRatio: 3/4}} source={{uri:image}}/>
      <Button onPress={()=>{setImage('')}} title={'Camera'}/>
      </>
      :
      <>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}/>
      <View style={styles.buttonContainer}>
        <Button onPress={snapPhoto} title={"Capture"}/>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
        </TouchableOpacity>
      </View>
      </>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});
