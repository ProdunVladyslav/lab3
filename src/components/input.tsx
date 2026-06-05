import { StyleSheet, Text, TextInput, TextStyle, View, ViewStyle } from "react-native";

type InputProps = {
  placeholder: string;
  type: "default" | "numeric" | "email-address" | "password";
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  style?: ViewStyle & TextStyle;
};

const Input = ({
  placeholder,
  type,
  label,
  value,
  onChangeText,
  style,
}: InputProps) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, style]}
        placeholder={placeholder}
        keyboardType={type === "password" ? "default" : type}
        secureTextEntry={type === "password"}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    marginBottom: 4,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
});

export default Input;
