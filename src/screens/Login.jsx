import React, { useState } from 'react'
import { Alert, Image, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native'
import Input from '../components/input/Input'
import Button from '../components/button/Button'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import Colors from '../components/style/Colors'
import FontSizes from '../components/style/FontSize'
import Fonts from '../components/style/Fonts'
import { useDispatch } from 'react-redux'
import { loginUser } from '../redux/auth/authSlice'

import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../components/header/Header'
import Strings from '../components/constants/Strings'
import { showSnackbar } from '../components/snackbar/ShowSnackbar'
import CommonStyles from '../components/constants/CommonStyles'
import Spacing from '../components/style/Spacing'

function Login({ navigation }) {
  //hoooks to store and update the state 
  const [inputValue, setInputValue] = useState("")
  const [password, setPassword] = useState("")

  const dispatch = useDispatch()


  // functions 
  const handleLogin = async () => {
    if(!inputValue || !password){
      showSnackbar({ msg:Strings.fillDetails})
    }
    const result = await dispatch(
      loginUser({
        inputValue,
        password,
      })
    );

    if (loginUser.fulfilled.match(result)) {
      showSnackbar({
        msg: "Login Successful",
      });
    } else {
      showSnackbar({
        msg: result.payload,
      });
    }
  };

  const handleForgetPassword = () => {
    navigation.navigate("SetPassword")
  }

  // array of icons
  const icons = [
    { id: 1, image: require('../assets/images/Ellipse35.png') },
    { id: 2, image: require('../assets/images/Group98.png') },
    { id: 3, image: require('../assets/images/Vector164.png') },
  ];

  return (
    <SafeAreaView style={ CommonStyles.flex1}>
      <KeyboardAvoidingView
        style={CommonStyles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps='handled'
        >
        
        <View style={styles.container}>
          <Header text={Strings.login} />
          <Text style={styles.header2}>{Strings.welcome}</Text>
          <Text style={styles.text}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </Text>
          <Text style={styles.label}>{Strings.loginCredentials}</Text>
          <Input
            placeholder={Strings.emailPlaceholder}
            value={inputValue}
            onChangeText={setInputValue}
            style={styles.input}

          />
          <Text style={styles.label}>{Strings.password}</Text>
          <Input
            placeholder={Strings.passwordPlaceholder}
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry={true}
          />
          <Text style={styles.link} onPress={handleForgetPassword}>{Strings.forgotPassword}</Text>
          <View style={styles.btnContainer}>
            <Button
              varient='primary'
              text={Strings.login}
              onPress={() => handleLogin()}
            />
          </View>
          <View style={styles.signUpOptionsContainer}>
            {icons.map((item) => (
              <Pressable
                key={item.id}
                style={styles.socialButton}
              >
                <Image
                  source={item.image}
                  style={styles.socialIcon}
                  resizeMode="contain"
                />
              </Pressable>
            ))}
          </View>
          <Text style={styles.footer}>{Strings.accountNotFound+' '}
            <Text
              style={styles.link}
              onPress={() => navigation.navigate("SignUp")}
            >
              {Strings.signUp}
            </Text>
          </Text>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
    paddingHorizontal: Spacing.xl,
  },
  scrollContainer: {
        flexGrow: 1,
        paddingBottom: Spacing.vspb30,
        backgroundColor: Colors.screenBackground,
    },
  header2: {
    fontFamily: Fonts.semiBold,
    fontSize: FontSizes.title,
    fontWeight: '600',
    color: Colors.primary,
    alignSelf: 'flex-start',
    marginTop: Spacing.v10,
  },

  text: {
    width: '100%',
    textAlign: 'center',
    color: Colors.black,
    fontSize: moderateScale(12),
    fontWeight: '300',
    fontFamily: Fonts.regular,
    marginTop: Spacing.v10,
    lineHeight:Spacing.mlg,
  },

  label: {
    fontSize: moderateScale(20),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    color: Colors.black,
    marginBottom: verticalScale(5),
    marginTop: verticalScale(20),
  },

  input: {
    paddingHorizontal: Spacing.lg,
    fontSize: moderateScale(16),
  },

  link: {
    color: Colors.primary,
    fontSize: moderateScale(12),
    fontWeight: '500',
    alignSelf: 'flex-end',
    marginTop: verticalScale(8),
  },

  btnContainer: {
    width: '70%',
    alignSelf: 'center',
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(5),
    marginTop: verticalScale(40)
  },

  signUpOptionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(20),
  },

  socialButton: {
    width: Spacing.w40,
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: Colors.socialButtonBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: scale(6),
  },

  socialIcon: {
    width: Spacing.xxl,
    height: scale(24),
  },

  footer: {
    marginTop: Spacing.vxxxl,
    textAlign: 'center',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
});
export default Login