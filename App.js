import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const App = () => {
  // CHAT DATA
  const chats = [
    {
      id: '1',
      name: 'Kavya',
      message: 'Hello, how are you?',
      time: '10:30 AM',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    {
      id: '2',
      name: 'Ravi',
      message: 'Meeting at 5 PM',
      time: '09:15 AM',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    {
      id: '3',
      name: 'Anu',
      message: 'Send the files ASAP',
      time: 'Yesterday',
      avatar: 'https://i.pravatar.cc/150?img=3',
    },
    {
      id: '4',
      name: 'John',
      message: 'Thanks bro!',
      time: 'Monday',
      avatar: 'https://i.pravatar.cc/150?img=4',
    },
    {
      id: '5',
      name: 'Sara',
      message: 'Let’s catch up tomorrow',
      time: 'Sunday',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
  ];

  // RENDER EACH CHAT ITEM
  const renderItem = ({ item }) => {
    return (
      <View style={styles.chatItem}>

        {/* Avatar */}
        <Image source={{ uri: item.avatar }} style={styles.avatar} />

        {/* Name + Message */}
        <View style={styles.middleSection}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.message} numberOfLines={1}>
            {item.message}
          </Text>
        </View>

        {/* Time */}
        <Text style={styles.time}>{item.time}</Text>

      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <Text style={styles.header}>Chats</Text>

      {/* FLATLIST */}
      <FlatList
        data={chats}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}

        showsVerticalScrollIndicator={false}

        // PERFORMANCE BASICS
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
      />

    </SafeAreaView>
  );
};

export default App;

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 15,
  },

  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27,
  },

  middleSection: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },

  message: {
    fontSize: 14,
    color: 'gray',
    marginTop: 3,
  },

  time: {
    fontSize: 12,
    color: 'gray',
  },
});