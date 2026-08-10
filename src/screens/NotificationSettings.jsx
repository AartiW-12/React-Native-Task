import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../components/header/Header';
import Colors from '../components/style/Colors';
import Fonts from '../components/style/Fonts';
import Spacing from '../components/style/Spacing';
import FontSizes from '../components/style/FontSize';

const NotificationSettings = () => {
    const [generalNotification, setGeneralNotification] = useState(true);
    const [sound, setSound] = useState(true);
    const [soundCall, setSoundCall] = useState(true)
    const [Vibrate, setVibrate] = useState(false);
    const [SpecialOffers, setSpecialOffers] = useState(true);
    const [payments, setPayments] = useState(false)
    const [PromoDiscount, setPromoDiscount] = useState(false);
    const [cashback, setCashback] = useState(true)

    const CustomSwitch = ({ value, onChange }) => { 
        return ( 
        <TouchableOpacity
            onPress={() => onChange(!value)} 
            style={[ styles.switch, value && styles.switchActive, ]} 
        > 
            <View 
                style={[ styles.switchThumb, value && styles.switchThumbActive, ]} 
            /> 
        </TouchableOpacity> ); 
        };

    return (
        <SafeAreaView style={styles.container}>
            <Header text="Notification Settings" />

            <View style={styles.list}>

                <View style={styles.optionContainer}>
                    <Text style={styles.title}>General Notification</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={generalNotification} 
                            onChange={setGeneralNotification} 
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <Text style={styles.title}>Sound</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={sound} 
                            onChange={setSound} 
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <Text style={styles.title}>Sound Call</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={soundCall} 
                            onChange={setSoundCall} 
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <Text style={styles.title}>Vibrate</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={Vibrate} 
                            onChange={setVibrate} 
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <Text style={styles.title}>Special Offers</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={SpecialOffers} 
                            onChange={setSpecialOffers} 
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <Text style={styles.title}>Payments</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={payments} 
                            onChange={setPayments} 
                        />
                    </View>
                </View>
                <View style={styles.optionContainer}>
                    <Text style={styles.title}>Promo and Discount</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={PromoDiscount} 
                            onChange={setPromoDiscount} 
                        />
                    </View>
                </View>
                <View style={styles.optionContainer}>
                    <Text style={styles.title}>Cashback</Text>

                    <View style={styles.switchContainer}>
                        <CustomSwitch 
                            value={cashback} 
                            onChange={setCashback} 
                        />
                    </View>
                </View>

            </View>
        </SafeAreaView>
    );
};

export default NotificationSettings;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackground,
        paddingHorizontal: Spacing.xl,
    },

    list: {
        marginTop: Spacing.vxxxl,
    },

    optionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.vxxxl,
    },

    title: {
        fontSize: FontSizes.xxl,
        fontFamily: Fonts.regular,
        color: Colors.black,
    },

    switchContainer: {
        transform: [
            { scaleX: Spacing.onePthree },
            { scaleY: Spacing.onePthree },
        ],
    },
    switch: { 
        width: Spacing.w38, 
        height: Spacing.vxl, 
        borderRadius: Spacing.vxl, 
        backgroundColor: Colors.white, 
        justifyContent: 'center', 
        paddingHorizontal: Spacing.pdHz2, 
        borderWidth: Spacing.bw0p5, 
        borderColor: Colors.primary, 
    },
    switchActive: { 
        backgroundColor: Colors.primary, 
        borderColor: Colors.primary, 
    }, 

    switchThumb: { 
        width: Spacing.lg, 
        height: Spacing.lg, 
        borderRadius: Spacing.msm, 
        backgroundColor: Colors.primary, 
        alignSelf: 'flex-start', 
    }, 
    switchThumbActive: { 
        backgroundColor: Colors.white, 
        alignSelf: 'flex-end', 
    },
});