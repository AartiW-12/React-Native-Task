import React, { useMemo } from 'react';

import { View, Text, TouchableOpacity, SectionList, StyleSheet, } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../components/header/Header';

import Colors from '../components/style/Colors';
import Fonts from '../components/style/Fonts';
import FontSizes from '../components/style/FontSize';

// SVG
import CalenderIcon from '../assets/images/svg/CalenderIconWhite.svg';
import NotesIcon from '../assets/images/svg/NotesIcon';
import HistoryIcon from '../assets/images/svg/HistoryIcon';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import Spacing from '../components/style/Spacing';


// Data
const notificationData = [
  {
    id: '1',
    title: 'Scheduled Appointment',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    time: '2 M',
    icon: CalenderIcon,
    highlighted: false,
    date: '2026-08-10',
  },
  {
    id: '2',
    title: 'Scheduled Change',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    time: '2 H',
    icon: CalenderIcon,
    highlighted: true,
    date: '2026-08-10',
  },
  {
    id: '3',
    title: 'Medical Notes',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    time: '3 H',
    icon: NotesIcon,
    highlighted: false,
    date: '2026-08-09',
  },
  {
    id: '6',
    title: 'Prescription Reminder',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    time: '5 H',
    icon: NotesIcon,
    highlighted: false,
    date: '2026-08-09',
  },
  {
    id: '4',
    title: 'Scheduled Appointment',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '1 D',
    icon: CalenderIcon,
    highlighted: false,
    date: '2026-08-08',
  },
  {
    id: '7',
    title: 'Lab Report Available',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '1 D',
    icon: HistoryIcon,
    highlighted: true,
    date: '2026-08-08',
  },
  {
    id: '5',
    title: 'Medical History Update',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '5 D',
    icon: HistoryIcon,
    highlighted: false,
    date: '2026-04-15',
  },
  {
    id: '8',
    title: 'Follow-up Reminder',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    time: '5 D',
    icon: CalenderIcon,
    highlighted: false,
    date: '2026-04-18',
  },
];


const Notifications = () => {

  const getNotificationDateLabel = (dateString) => {
    const notificationDate = new Date(dateString);
    const today = new Date();

    // Remove time portion
    notificationDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const difference =
      (today - notificationDate) / (1000 * 60 * 60 * 24);

    if (difference === 0) {
      return 'Today';
    }

    if (difference === 1) {
      return 'Yesterday';
    }

    return notificationDate.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
    });
  };

  const notificationSections = useMemo(() => {
    const groupedNotifications = {};

    notificationData.forEach(item => {
      const sectionTitle = getNotificationDateLabel(item.date);

      if (!groupedNotifications[sectionTitle]) {
        groupedNotifications[sectionTitle] = [];
      }

      groupedNotifications[sectionTitle].push(item);
    });

    return Object.keys(groupedNotifications).map(title => ({
      title,
      data: groupedNotifications[title],
    }));
  }, []);

  const renderNotification = ({ item }) => {
    const Icon = item.icon;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.notificationCard,
          item.highlighted && styles.highlightedCard,
        ]}
      >
        <View style={styles.iconContainer}>
          <Icon width={20} height={20} />
        </View>
        <View style={styles.contentContainer}>
          <Text
            numberOfLines={1}
            style={styles.notificationTitle}
          >
            {item.title}
          </Text>
          <Text
            numberOfLines={2}
            style={styles.description}
          >
            {item.description}
          </Text>
        </View>
        <Text style={styles.time}>
          {item.time}
        </Text>
      </TouchableOpacity>
    );
  };
  const renderSectionHeader = ({ section }) => (
    <View style={styles.sectionTitleContainer}>
      <Text style={styles.sectionTitle}>
        {section.title}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header
        text="Notification"
        titleStyle={{ color: Colors.primary }}
        rightComponent={
          <View style={styles.newsContainer}>
            <Text style={styles.newsText}>News</Text>
            <View style={styles.dot} />
          </View>
        }
      />
      <View style={styles.markContainer}>
        <Text style={styles.markText}>
          Mark all
        </Text>
      </View>
      <SectionList
        sections={notificationSections}
        keyExtractor={item => item.id}
        renderItem={renderNotification}
        renderSectionHeader={renderSectionHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>

  );
};
export default Notifications;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(30),
    paddingVertical: moderateScale(12),
  },
  newsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 999,
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(6),
    gap: moderateScale(6),
  },
  newsText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.md,
    color: Colors.black,
  },
  dot: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: 999,
    backgroundColor: Colors.primary,
  },
  markContainer: {
    alignItems: 'flex-end',
    paddingHorizontal: moderateScale(20),
    paddingVertical: verticalScale(10)
  },
  markText: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.md,
    color: Colors.primary,
  },
  listContainer: {
    paddingHorizontal: moderateScale(20),
    paddingBottom: moderateScale(60),
  },
  sectionTitleContainer: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryLight,
    borderRadius: 999,
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(6),
    marginBottom: moderateScale(12),
    marginTop: moderateScale(10),
  },

  sectionTitle: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.xxl,
    color: Colors.primary,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundColor,
    borderRadius: moderateScale(12),
    padding: Spacing.mmd,
    marginBottom: moderateScale(10),
  },
  highlightedCard: {
    backgroundColor: Colors.primaryLight,
  },
  iconContainer: {
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: 999,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(12),
  },
  contentContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontFamily: Fonts.semiBold,
    fontSize: FontSizes.xl,
    color: Colors.black,
    marginBottom: moderateScale(4),
  },
  description: {
    fontFamily: Fonts.light,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    lineHeight: FontSizes.sm * 1.4,
  },
  time: {
    fontFamily: Fonts.light,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginLeft: moderateScale(8),
  },
});