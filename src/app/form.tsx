import Input from "@/components/input";
import { useState } from "react";
import {
    Alert,
    Button,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

const FormScreen = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { width } = useWindowDimensions();

  const handleSubmit = () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    Alert.alert("Success", `Welcome, ${name}!`);
    console.log({ name, email, password });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <Input
        placeholder="Name"
        type="default"
        label="Name"
        value={name}
        onChangeText={setName}
        style={{ width: width - 32 }}
      />
      <Input
        placeholder="Email"
        type="email-address"
        label="Email"
        value={email}
        onChangeText={setEmail}
        style={{ width: width - 32 }}
      />
      <Input
        placeholder="Password"
        type="password"
        label="Password"
        value={password}
        onChangeText={setPassword}
        style={{ width: width - 32 }}
      />
      <View style={{ width: width - 32, marginTop: 16 }}>
        <Button title="Register" onPress={handleSubmit} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
  },
});

export default FormScreen;
