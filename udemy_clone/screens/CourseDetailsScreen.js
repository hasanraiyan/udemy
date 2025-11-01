import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Button } from 'react-native';

const CourseDetailsScreen = ({ route, navigation }) => {
  const { course } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        style={styles.image}
        source={{ uri: 'https://via.placeholder.com/400x200' }}
      />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.instructor}>Created by {course.instructor}</Text>
        <Text style={styles.description}>
          This is a detailed description of the course. It would cover the course content, what students will learn, and any prerequisites.
        </Text>
        <Button title="Start Learning" onPress={() => navigation.navigate('VideoPlayer')} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 200,
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  instructor: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
});

export default CourseDetailsScreen;
