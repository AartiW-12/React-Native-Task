import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Image, FlatList, ActivityIndicator, RefreshControl } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigation } from '@react-navigation/native'
import { TouchableOpacity } from 'react-native'
import Colors from '../components/style/Colors'
import FontSizes from '../components/style/FontSize'
import Fonts from '../components/style/Fonts'
import Header from '../components/header/Header'

import ChatIcon from '../assets/images/svg/ChatIcon.svg'
import Spacing from '../components/style/Spacing'
import CommonStyles from '../components/constants/CommonStyles'
import Strings from '../components/constants/Strings'
import Button from '../components/button/Button'
import { getDoctors } from '../redux/doctors/doctorSlice'

const ChatList = () => {
    const {
        doctors,
        loading,
        error
    } = useSelector(state => state.doctors)

    const dispatch = useDispatch()

    useEffect(() => {
        getDoctors()
    }, [dispatch])

    const navigation = useNavigation()

    const [ refreshing, setRefreshing] = useState(false)

    const onRefresh = () => {
        setRefreshing(true)
        dispatch(getDoctors())
        setRefreshing(false)
    } 
    return (
        <SafeAreaView style={styles.container}>
            <Header text={'Chat'} backIconColor={Colors.primary} />
            <View style={styles.listContainer}>
                <FlatList
                    data={doctors}
                    keyExtractor={item => item.id}
                    refreshControl={
                        <RefreshControl 
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                    ListEmptyComponent={
                        loading ? (
                            <View style={CommonStyles.centerContainer}>
                                <ActivityIndicator
                                    size="large"
                                    color={Colors.primary}
                                />
                                <Text style={styles.loadingText}>{Strings.loadingDoctors}</Text>
                            </View>
                        ) 
                        : error ? (
                            <View style={CommonStyles.centerContainer}>
                                <Text style={CommonStyles.errorText}>
                                    {error}
                                </Text>
                                <View style={CommonStyles.retryBtnContainer}>
                                    <Button
                                        text={Strings.retry}
                                        varient="primary"
                                        onPress={() => dispatch(getDoctors())}
                                        style={{ marginTop: 20 }}
                                    />
                                </View>
                            </View>
                        ) : (
                            <Text style={CommonStyles.emptyList}>{Strings.noDoctorsFound}</Text>
                        )
                    }
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.card}
                            onPress={() =>
                                navigation.navigate("Chat", {
                                    doctor: item,
                                })
                            }
                        >
                            <Image
                                source={{ uri: item.avatar }}
                                style={styles.avatar}
                            />

                            <View style={styles.infoContainer}>
                                <Text numberOfLines={1} style={styles.name}>
                                    {item.name}
                                </Text>

                                <Text numberOfLines={1} style={styles.specialization}>
                                    {item.specialization}
                                </Text>
                            </View>
                            <View style={styles.chatContainer}>
                                <ChatIcon height={18} width={18} />
                            </View>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackground,
    },

    listContainer: {
        paddingVertical: Spacing.vmd,
        marginBottom: Spacing.h120,
        paddingHorizontal: Spacing.sm,
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.white,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        borderRadius: Spacing.mxl,
        borderWidth: Spacing.p2,
        borderColor: Colors.primary
    },

    avatar: {
        width: Spacing.w60,
        height: Spacing.h60,
        borderRadius: Spacing.mxxxl,
    },

    infoContainer: {
        flex: 1,
        marginLeft: Spacing.xxl,
        justifyContent: "center",
    },

    name: {
        fontSize: FontSizes.lg,
        fontFamily: Fonts.regular,
        color: Colors.primary,
    },

    specialization: {
        marginTop: Spacing.vxs,
        fontSize: FontSizes.md,
        fontFamily: Fonts.regular,
        color: Colors.black,
    },

    chatContainer: {
        width: Spacing.xxxl,
        height: Spacing.xxxl,
        borderRadius: Spacing.mlg,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    }
})
export default ChatList