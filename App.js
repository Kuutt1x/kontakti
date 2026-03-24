import { useState } from "react";
import { StyleSheet, Text, View, Button, FlatList, Alert, } from "react-native";
import * as Contacts from "expo-contacts";

export default function App() {
  const [contacts, setContacts] = useState([]);

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Warning", "Permission to access contacts was denied.");
      return;
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers],
    });

    if (data.length > 0) {
      setContacts(data);
    } else {
      Alert.alert("Warning", "No contacts found.");
    }
  };

  const renderItem = ({ item }) => {
    const firstNumber =
      item.phoneNumbers && item.phoneNumbers.length > 0
        ? item.phoneNumbers[0].number
        : "No number";

    return (
      <View style={styles.item}>
        <Text style={styles.text}>{item.name}</Text>
        <Text style={styles.text}>{firstNumber}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={contacts}
        keyExtractor={(item, index) =>
          item.id ? item.id : index.toString()
        }
        renderItem={renderItem}
      />

      <Button title="Get Contacts" onPress={getContacts} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  list: {
    flex: 1,
    marginBottom: 10,
  },
  listContent: {
    alignItems: "center",
  },
  item: {
    marginBottom: 10,
    alignItems: "center",
  },
  text: {
    textAlign: "center",
  },
});