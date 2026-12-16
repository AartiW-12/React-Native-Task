
import React, { useEffect, useState } from 'react';
import AuthNavigator from './AuthNavigator';
import StackNavigator from './StackNavigator';
import { useDispatch, useSelector } from 'react-redux';
import {restoreSessionFromStorage} from '../redux/auth/authSlice';
import SplashScreen from '../screens/SplashScreen';

function AppNavigator() {

    const [initializing, setInitializing] = useState(true);

    const dispatch = useDispatch();

    const { isLoggedIn } = useSelector(state => state.auth);

    useEffect(() => {

        const initializeApp = async () => {
            try {
                await dispatch(restoreSessionFromStorage()).unwrap();
            } catch (error) {
                console.log('Session restoration failed:', error);
            } finally {
                setInitializing(false);
            }
        };

        initializeApp();

    }, [dispatch]);

    if (initializing) {
        return <SplashScreen />;
    }

    return (
        <>
            {isLoggedIn ? (
                <StackNavigator />
            ) : (
                <AuthNavigator />
            )}
        </>
    );
}

export default AppNavigator;
