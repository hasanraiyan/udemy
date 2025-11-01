import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CourseCard from '../components/CourseCard';

const DUMMY_COURSES = [
  { id: '1', title: 'React Native for Beginners', instructor: 'John Doe' },
  { id: '2', title: 'Advanced JavaScript', instructor: 'Jane Smith' },
  { id: '3', title: 'UI/UX Design Fundamentals', instructor: 'Peter Jones' },
];

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={DUMMY_COURSES}
        renderItem={({ item }) => (
          <CourseCard
            title={item.title}
            instructor={item.instructor}
            onPress={() => navigation.navigate('CourseDetails', { course: item })}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 16,
  },
});

export default HomeScreen;
