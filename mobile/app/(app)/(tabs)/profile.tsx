import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  FlatList,
} from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Link } from "expo-router";
import { UserType } from "@/constants/Types";
import { myInformation, updateMyInformation } from "@/services/userServices";
import PurchaseHistory from "@/components/PurchaseHistory";
import { useSession } from "@/app/context/AuthContext";
import { useFocusEffect } from '@react-navigation/native';

export default function ProfileScreen() {
  const [items, setItems] = useState<UserType[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [view, setView] = useState<"profile" | "history">("profile");
  const [editedItem, setEditedItem] = useState<UserType | null>(null);
  const colorScheme = useColorScheme();
  const { signOut } = useSession();

  useFocusEffect(
    React.useCallback(() => {
      fetchUserProfile();
    }, [])
  );
  const fetchUserProfile = async () => {
    try {
      const userInfo = await myInformation();
      if (userInfo) {
        setItems([userInfo]);
        setEditedItem(userInfo);
      }
    } catch (error) {
      console.error("Failed to fetch user information:", error);
    }
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSaveItem = async () => {
    try {
      if (editedItem) {
        const response = await updateMyInformation(editedItem);
        await fetchUserProfile();
      }
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update user information:", error);
    }
  };

  const handleCancelEdit = () => {
    setEditedItem(items[0]);
    setIsEditing(false);
  };

  const renderItem = ({ item }: { item: UserType }) =>
    isEditing ? (
      <>
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          FirstName
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={editedItem ? editedItem.firstName : ""}
          onChangeText={(text) =>
            setEditedItem(
              editedItem ? { ...editedItem, firstName: text } : null
            )
          }
          placeholderTextColor={colorScheme === "dark" ? "#888" : "#ccc"}
        />
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          LastName
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={editedItem ? editedItem.lastName : ""}
          onChangeText={(text) =>
            setEditedItem(editedItem ? { ...editedItem, lastName: text } : null)
          }
        />
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          Adress
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={editedItem ? editedItem.adress : ""}
          onChangeText={(text) =>
            setEditedItem(editedItem ? { ...editedItem, adress: text } : null)
          }
        />
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          City
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={editedItem ? editedItem.city : ""}
          onChangeText={(text) =>
            setEditedItem(editedItem ? { ...editedItem, city: text } : null)
          }
        />
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          Zipcode
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={editedItem ? editedItem.zipcode.toString() : ""}
          onChangeText={(text) =>
            setEditedItem(editedItem ? { ...editedItem, zipcode: text } : null)
          }
          keyboardType="number-pad"
        />
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          Country
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={editedItem ? editedItem.country : ""}
          onChangeText={(text) =>
            setEditedItem(editedItem ? { ...editedItem, country: text } : null)
          }
        />
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          Mail
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={editedItem ? editedItem.email : ""}
          onChangeText={(text) =>
            setEditedItem(editedItem ? { ...editedItem, email: text } : null)
          }
        />
        <Text
          style={[
            styles.textField,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
        >
          PhoneNumber
        </Text>
        <TextInput
          style={[
            styles.input,
            { color: colorScheme === "dark" ? "#fff" : "#000" },
          ]}
          value={
            editedItem && editedItem.phoneNumber !== null
              ? editedItem.phoneNumber.toString()
              : ""
          }
          onChangeText={(text) =>
            setEditedItem(
              editedItem ? { ...editedItem, phoneNumber: text } : null
            )
          }
          keyboardType="number-pad"
        />
      </>
    ) : (
      <View
        style={[
          styles.card,
          { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
        ]}
      >
        <ThemedText style={styles.itemName}>
          Firstname: {item.firstName}
        </ThemedText>
        <ThemedText style={styles.itemName}>
          Lastname: {item.lastName}
        </ThemedText>
        <ThemedText style={styles.itemName}>Adress: {item.adress}</ThemedText>
        <ThemedText style={styles.itemName}>City: {item.city}</ThemedText>
        <ThemedText style={styles.itemName}>Zipcode: {item.zipcode}</ThemedText>
        <ThemedText style={styles.itemName}>Country: {item.country}</ThemedText>
        <ThemedText style={styles.itemName}>Mail: {item.email}</ThemedText>
        <ThemedText style={styles.itemName}>
          PhoneNumber: {item.phoneNumber}
        </ThemedText>
      </View>
    );

  const displayItems: UserType[] = items.map((item) => ({
    ...item,
    lastNamename: item.lastName,
  }));

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      {view === "profile" ? (
        <FlatList
          style={{ backgroundColor: colorScheme === "dark" ? "#000" : "#fff" }}
          ListHeaderComponent={
            <View
              style={[
                styles.container,
                { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
              ]}
            >
              <View style={styles.header}>
                <ThemedText style={styles.title}>Profile</ThemedText>
                <View style={styles.iconsContainer}>
                  <TouchableOpacity
                    onPress={handleEditToggle}
                    style={styles.editIcon}
                  >
                    <Image
                      source={
                        colorScheme === "dark"
                          ? require("@/assets/images/crayonIconBlanc.png")
                          : require("@/assets/images/crayonIcon.png")
                      }
                      style={styles.SetingImage}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setView("history")}
                    style={styles.historyIcon}
                  >
                    <Image
                      source={
                        colorScheme === "dark"
                          ? require("@/assets/images/FlecheCercleBlanc.png")
                          : require("@/assets/images/FlecheCercleNoir.png")
                      }
                      style={styles.historyImage}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <Image
                source={require("@/assets/images/image1.png")}
                style={styles.profileImage}
              />
            </View>
          }
          data={displayItems}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          ListFooterComponent={
            isEditing ? (
              <View style={styles.containerSaveCancel}>
                <TouchableOpacity
                  style={[
                    styles.buttonSave,
                    {
                      backgroundColor:
                        colorScheme === "dark" ? "#ffffff" : "#000000",
                    },
                  ]}
                  onPress={handleSaveItem}
                >
                  <Text
                    style={[
                      styles.textStyle,
                      { color: colorScheme === "dark" ? "#000000" : "#ffffff" },
                    ]}
                  >
                    Save
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.buttonCancel,
                    {
                      backgroundColor:
                        colorScheme === "dark" ? "#000000" : "#ffffff",
                    },
                    {
                      borderColor:
                        colorScheme === "dark" ? "#ffffff" : "#000000",
                    },
                  ]}
                  onPress={handleCancelEdit}
                >
                  <Text
                    style={[
                      styles.textStyle,
                      { color: colorScheme === "dark" ? "#ffffff" : "#000000" },
                    ]}
                  >
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.containerLogout}>
                <TouchableOpacity
                  style={[
                    styles.buttonDisconnected,
                    {
                      backgroundColor:
                        colorScheme === "dark" ? "#ffffff" : "#000000",
                    },
                    {
                      borderColor:
                        colorScheme === "dark" ? "#ffffff" : "#000000",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.textStyle,
                      {
                        color: colorScheme === "dark" ? "#000000" : "#ffffff",
                      },
                    ]}
                    onPress={() => {
                      signOut();
                    }}
                  >
                    Logout
                  </Text>
                </TouchableOpacity>
              </View>
            )
          }
        />
      ) : (
        <PurchaseHistory setView={setView} />
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingBottom: Platform.OS === "ios" ? 100 : 16,
  },
  textField: {
    marginLeft: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    paddingTop: 10,
    paddingBottom: 10,
  },
  iconsContainer: {
    flexDirection: "column",
    alignItems: "flex-end",
  },
  SetingImage: {
    width: 20,
    height: 20,
  },
  historyIcon: {
    marginTop: 10,
  },
  historyImage: {
    width: 24,
    height: 24,
  },
  card: {
    borderRadius: 8,
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 8,
    marginBottom: 8,
    shadowColor: "#757d77",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  itemName: {
    fontSize: 16,
    margin: 8,
  },
  input: {
    borderColor: "#757d77",
    paddingLeft: 10,
    marginHorizontal: 20,
    height: 50,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 5,
  },
  editIcon: {
    marginBottom: 10,
  },
  containerLogout: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 25,
  },
  buttonDisconnected: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 30,
    marginTop: 50,
    alignItems: "center",
    elevation: 2,
    borderWidth: 1,
    margin: 5,
    width: 80,
  },
  textStyle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonText: {
    fontWeight: "bold",
  },
  buttonTextDisconnected: {
    fontWeight: "bold",
    fontSize: 20,
  },
  containerSaveCancel: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
    paddingTop: 25,
    paddingBottom: 150,
  },
  buttonSave: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
    width: 80,
  },
  buttonCancel: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    margin: 5,
    elevation: 2,
    width: 80,
  },
  profileImage: {
    width: 75,
    height: 75,
    borderRadius: 50,
    alignSelf: "center",
    marginTop: 30,
  },
});
