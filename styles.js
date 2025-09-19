import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    resizeMode: "cover"
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  label: {
    fontSize: 20,
    color: '#CD853F',
    fontWeight: 'bold',
    marginBottom: 10,
    textShadowColor: '#d6924dff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#dfac8fff',
    width: '100%',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#8B4513',
    fontSize: 16,
    color: '#dabeaeff',
    placeholderTextColor: "#dfac8fff"
  },
  textOutput: {
    fontSize: 18,
    color: '#CD853F',
    fontWeight: 'bold',
    marginVertical: 10,
    textShadowColor: '#d6924dff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  button: {
    marginVertical: 10,
    width: '100%',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#8B4513',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: '#dabeaeff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 12,
    marginVertical: 10,
  },
});
